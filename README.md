# Setia Stellar Agent Pay
AI-agent invoice payments on Stellar testnet for small creative businesses.
## Problem
Freelancers and small agencies need fast, transparent payment splitting between the business and collaborators, with an invoice reference judges and customers can verify.
## What it does
- Creates disposable Stellar testnet merchant, customer, and creator accounts via Friendbot.
- Pays a 10 XLM testnet invoice as a transparent 90/10 split: 9 XLM to merchant, 1 XLM to creator.
- Attaches the invoice ID as the transaction memo.
- Writes `proof.json` with public keys, transaction hashes, ledgers, and explorer link. No secret keys are stored.
## Run
```bash
npm install
npm test
npm run demo
```
One command after install: `npm run demo`.
## Network
Stellar testnet only. No real funds. Mainnet would require customer wallet signing, KYC/tax handling, and production key management.
## Built by
Indra Setiawan, Setia Digital, Banyuwangi, Indonesia. AI disclosure: built with AI assistance, reviewed by the entrant.
