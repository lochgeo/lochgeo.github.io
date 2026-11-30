---
layout: post
title:  "Build as If the Lock Will Break"
date:   2026-11-30 22:15:00 +0530
comments: True
categories: [Software, Security]
excerpt_separator: "<!--more-->"
---

Every few months a rumor loops through the timeline claiming that some frontier AI lab has cracked RSA-2048 behind closed doors. Today it picked up steam again after Germany's cybersecurity agency, the BSI, had to look into amplified claims online, while cryptographers like Scott Aaronson pointed out that rumors of theoretical progress are a long way from an actual break.

To be clear: as of today, nobody has publicly demonstrated a practical factorization of an arbitrary RSA-2048 key, and no verifiable proof exists. If you read past the headlines, what actually happened this week is two separate, narrower stories getting mashed together in a game of internet telephone. First, Google Research's Cogentic project published an AI-generated paper on November 25 claiming a theoretical integer-factorization bound of `L_N[1/3, 105]` — interesting math that still requires independent scrutiny, shares the same asymptotic exponent as the General Number Field Sieve with a massive constant, and comes nowhere near factoring real keys in practice. Second, Reuters reported that Anthropic is preparing research around post-quantum cryptography, which cryptographer Nadim Kobeissi explicitly noted is not about RSA at all.

Still, the rumor sent me down a rabbit hole over coffee. Even if RSA-2048 hasn't fallen today, we have spent decades quietly assuming that the math holding up digital trust changes on a thirty-year clock. Once AI agents start accelerating mathematical and cryptanalytic research, our architectural problem isn't finding one "AI-proof" lock that lasts forever — it is building systems that can survive when the algorithms underneath them fail on much shorter notice.

<!--more-->

### If RSA-2048 actually fell tomorrow

Let's run the thought experiment properly. Suppose next month a research lab publishes a verified classical algorithm that factors arbitrary RSA-2048 moduli on commodity hardware in a day or two.

Why is that an all-hands emergency? Because an RSA public key is basically `(N, e)`, where `N` is the product of two secret primes `p` and `q`. If you can factor `N`, you don't need to phish an admin, exploit a server, or steal secrets out of an HSM. You can reconstruct the private key directly from the public key that is already sitting out in the open.

The blast radius would hit two very different things:

- **Recorded traffic vs. live identity:** A common panic is that every HTTPS connection on earth instantly becomes readable. Thanks to TLS 1.3, that part is mostly false. TLS 1.3 dropped static RSA key transport in favor of ephemeral key exchange with forward secrecy. Cracking a server's RSA certificate key today won't decrypt last week's captured TLS 1.3 traffic (though older legacy systems still doing static RSA key exchange or RSA-encrypted files and emails would be exposed).
- **The real disaster is forgery:** RSA isn't just for encrypting secrets; it is how we prove identity. If an attacker can derive the private key of an RSA server certificate — or worse, an RSA intermediate or root Certificate Authority — they can mint valid certificates for domains they don't own. They can forge `RS256`-signed JWTs and OAuth assertions. They can sign malicious binaries so they pass OS and supply-chain verification as if they came from a trusted vendor.

Even historical trust gets weird. Think about a software package or an archived audit record signed with an RSA key three years ago. Once that key can be factored by anyone with a GPU cluster, how do you prove the signature was actually made three years ago by the real publisher and not forged yesterday?

### Not all locks share the same math

The next natural fear is: if an AI breaks RSA, does elliptic-curve cryptography (ECC) or post-quantum cryptography (PQC) fall the week after?

Not automatically. These algorithms aren't just bigger padlocks of the same brand; they rely on completely different mathematical problems.

| Cryptographic family | Underlying hard problem | If classical integer factoring is solved |
| :--- | :--- | :--- |
| RSA-2048 / RSA-4096 | Integer factorization | Directly broken |
| ECDSA / ECDH / Ed25519 | Elliptic-curve discrete logarithm | Not automatically threatened |
| ML-KEM / ML-DSA (FIPS 203/204) | Module-lattice problems (MLWE) | Not automatically threatened |
| SLH-DSA (FIPS 205) | Hash-function properties | Not automatically threatened |
| AES-256 | Symmetric key search | Not threatened |

A classical shortcut for factoring integers does not automatically hand you a shortcut for discrete logarithms on an elliptic curve. The reason people lump RSA and ECC together is quantum computing: Shor's algorithm happens to break both factorization and discrete logarithms on a sufficiently powerful quantum machine. A classical mathematical breakthrough doesn't have to hit both.

And NIST's standardized post-quantum algorithms (FIPS 203, 204, and 205) intentionally spread the bet further. `ML-KEM` and `ML-DSA` rely on module lattices, while `SLH-DSA` is built on hash functions specifically so that even if a clever new attack weakens lattice math, we still have a signature scheme standing on a completely separate foundation.

### What the timeline would look like

If a practical RSA-2048 break ever dropped out of the blue, the fallout wouldn't look like the internet turning off at midnight. It would look like a brutal, uneven migration race.

- **Months 0 to 6 (Emergency triage):** Browser vendors, cloud providers, and CAs go into crisis mode. If RSA root or intermediate CA keys are factorable, simple cert renewal isn't enough — trust stores have to revoke and rotate whole chains. Traffic shifts rapidly to ECDSA/Ed25519 as the immediate lifeboat and hybrid PQC key exchanges where supported. Meanwhile, attackers race to exploit the lag: VPN concentrators, enterprise identity providers, code-signing keys, and B2B gateways.
- **Year 1 (The split internet):** Major clouds, CDNs, and modern browsers have moved on — running hybrid or post-quantum key establishment (`ML-KEM`), non-RSA signatures, and `AES-256` or `ChaCha20` for symmetric transport. The internet splits into the patched core and a long, vulnerable tail of enterprise appliances, older mobile clients, and third-party integrations that break when you turn RSA off.
- **Year 5 (Forced cryptographic agility):** NIST's October 2026 transition report already aims to move sensitive US federal systems to post-quantum key establishment by 2030 and signatures by 2031, deprecating quantum-vulnerable public-key crypto after 2030 and disallowing it after 2035. An actual RSA break would compress a ten-year compliance roadmap into a fire drill, leaving only isolated legacy hardware — old payment terminals, medical devices, industrial controllers — behind compensating controls.

### Why banks would feel the worst of it

Working around banking software makes you appreciate just how deeply cryptography disappears into the plumbing. From the outside, people think migrating off RSA means updating OpenSSL and swapping a certificate on an ingress controller.

In a real financial institution, cryptography is baked into every seam of the stack:

- **Customer and partner channels:** Mobile apps with pinned certs, corporate banking portals, host-to-host file transfers with partners who move at glacial speeds.
- **Identity and APIs:** OIDC providers, OAuth flows, mTLS between microservices, and thousands of internal and external services validating `RS256` JWTs.
- **Core and hardware foundations:** HSMs, internal PKI hierarchies, ATM networks, payment terminals, signed transaction payloads, and vendor libraries nobody has source code for.

Take something as mundane as an identity platform issuing `RS256` JWTs. You can't just flip a dropdown in the auth server to a new algorithm on Friday afternoon. Every downstream service that verifies those tokens has to support the new algorithm, have upgraded crypto libraries, and trust the new keys — across hundreds of internal apps and external partners.

We already have hard numbers on how ready the sector is for a sudden cryptographic shift. The European Banking Authority's Autumn 2026 Risk Assessment Report (published this month) looked at post-quantum readiness across EU/EEA banks:

- Only **8%** of banks have an operational PQC migration roadmap.
- **34%** maintain a comprehensive, regularly updated inventory of their cryptographic assets.
- **73%** have no documented knowledge of their third-party vendors' post-quantum readiness roadmaps.

Now imagine compressing a decade-long migration into six months when two-thirds of institutions don't even have a full map of where RSA sits in their estate, and three-quarters don't know what their vendors are doing. Every CISO would face an ugly choice: sever vulnerable RSA integrations and halt payments, or keep them running behind emergency compensating controls while praying the attackers are busy elsewhere.

### Why "AI-proof encryption" is the wrong mental model

Whenever this topic comes up, someone asks why we don't just invent "AI-safe" encryption algorithms, the way we designed quantum-safe ones.

That misunderstands what a cryptographic algorithm actually is. Math does not care whether the attacker is a human with a chalkboard, a GPU cluster, a quantum computer, or an autonomous AI reasoning agent. An algorithm is only as strong as the computational hardness of the problem underneath it. For most public-key cryptography, we have security reductions — proofs that breaking the scheme is at least as hard as solving a specific mathematical problem — but we do not have a mathematical proof that nobody will ever find a fast algorithm for that problem.

And what happens in the extreme edge case where *all* known public-key math (RSA, ECC, and lattices) is eventually broken? We still wouldn't lose encryption itself. Symmetric cryptography like `AES-256` doesn't rely on number-theoretic trapdoors, and hash-based signatures (`SLH-DSA`) rely only on the collision resistance of hash functions. Two parties who already share a secret key could still talk securely.

What we would lose is the open internet's trust model: the ability for two complete strangers — your browser and a website you have never visited before — to agree on a shared secret over a public wire without meeting in person first. Without public-key key establishment, digital trust shrinks back toward closed networks, pre-shared keys burned into hardware, out-of-band provisioning, and heavy central gatekeepers.

### What actually helps

I don't think all of public-key cryptography is about to collapse. Even if RSA fell, ECC and PQC give us real ground to stand on. What *has* changed is the speed of the offense. When AI systems can read decades of papers, propose conjectures, write formal proofs in Lean, and test cryptanalytic attacks around the clock, we can no longer treat a cryptographic standard as a thirty-year "set it and forget it" decision.

Whether you work in a bank or on a small SaaS product, a few habits are worth building before any rumor turns real:

- **Build a cryptographic inventory now.** You cannot rotate what you cannot find. Know where RSA, ECC, specific key sizes, signing algorithms (`RS256` vs `ES256`), CAs, and HSM dependencies live across your services and vendor integrations.
- **Stop hardcoding algorithm assumptions.** Treat cryptographic agility like database migrations. If swapping a JWT signing algorithm or a TLS cipher suite requires touching application business logic in forty repos, the architecture is the vulnerability.
- **Default away from RSA on new work.** There is very little reason for greenfield internal services or token issuers in 2026 to start on `RS256` when `ES256`/`EdDSA` is mature everywhere and hybrid PQC (`ML-KEM`) is already landing in TLS stacks.
- **Rehearse rotation like an outage drill.** As I wrote a few months back about cert expiry, if your rotation process takes a six-week change board when everything is calm, it will completely fail you during a six-week global vulnerability window.

The real lesson from this week's RSA rumor isn't that the sky is falling today. It is that cryptographic longevity is shrinking. We used to design systems assuming the algorithms were permanent and only the keys needed rotating. Going forward, we have to build systems assuming the algorithms themselves have an expiry date.
