# AuthentiScan

AuthentiScan is a blockchain-backed product identification and supply-chain tracking application. Manufacturers register products and generate QR codes; authorized suppliers and retailers record custody updates; consumers can scan a code to view the product record and its on-chain history.

The project has three components:

- [`frontend/`](./frontend/) — React application built with Vite.
- [`backend/`](./backend/) — Express API and MongoDB models for accounts, profiles, and product metadata.
- [`smart-contracts/`](./smart-contracts/) — Solidity contracts and Hardhat configuration for Ethereum.

## Documentation

- [Local setup and testing](./setup.md)
- [Project overview and architecture](./project.md)

## Important

The blockchain makes recorded data tamper-evident; it does not prove that a physical item is genuine by itself. A QR code can be copied, so use this project as a verification aid rather than a guarantee of physical authenticity. Never put secrets, private keys, or sensitive personal information in public blockchain records.

