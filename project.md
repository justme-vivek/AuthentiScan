# AuthentiScan Project Overview

AuthentiScan is a web application for registering products and recording supply-chain custody updates with Ethereum smart contracts. A QR code connects a physical product to its on-chain record, which users can inspect through the web app.

## Problem and intended use

Paper records and centralized databases can be difficult for participants to independently audit. AuthentiScan provides a shared, tamper-evident product history so manufacturers, suppliers, retailers, and consumers can check the information recorded for a product.

The blockchain verifies the integrity of the submitted record, not the physical item or the truth of information entered by a participant. QR labels can also be copied. Product authentication therefore depends on secure product labeling and trustworthy registration and custody processes in addition to this software.

## Product flow

1. A manufacturer registers a product through the frontend and records it on the smart contract.
2. The frontend creates a QR code containing the contract address and product serial number.
3. Authorized supply-chain participants scan the code and submit custody updates through their connected wallet.
4. A consumer scans the code to look up the product record and review its history.

## Components

- **Frontend — [`frontend/`](./frontend/):** React and Vite application for account workflows, product management, QR scanning, and blockchain interaction. Ethers.js, Wagmi, and WalletConnect-related libraries provide wallet and network integration.
- **Backend — [`backend/`](./backend/):** Express API with MongoDB/Mongoose models for authentication, profiles, and product metadata. The API also handles image uploads and uses JWT-based sign-in.
- **Smart contracts — [`smart-contracts/`](./smart-contracts/):** Solidity contracts with Hardhat configuration and scripts for compilation, testing, and deployment.

The frontend reads the backend URL, contract address, Sepolia RPC, and wallet connection project ID from Vite environment variables. The backend stores account/profile data in MongoDB; blockchain transactions are signed by users' connected wallets.

## Technology

- React, Vite, JavaScript, and TypeScript
- Node.js, Express, MongoDB, and Mongoose
- Solidity, Hardhat, and Ethereum (Sepolia test network)
- Ethers.js, Wagmi, and MetaMask-compatible wallets

## Security and privacy considerations

- Use a local test database and non-production credentials for development.
- Do not commit `.env` files, API tokens, JWT secrets, or wallet private keys.
- Treat blockchain records as public and permanent; do not write personal or confidential data to them.
- Use a separate test wallet with no valuable assets when deploying or testing contracts.
- A QR code or an on-chain record alone cannot establish that a physical item is genuine.

For installation and a local test run, see [setup.md](./setup.md).
