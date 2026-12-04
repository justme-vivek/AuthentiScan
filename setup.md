# AuthentiScan Local Setup and Testing

This guide starts the frontend and API locally and connects the app to the Sepolia test network. You need Node.js with npm, MongoDB, and a browser with MetaMask installed.

## 1. Start MongoDB

Run a local MongoDB server. The backend keeps its existing default database at `mongodb://localhost:27017/identeefi` for compatibility with local data. To use a separate test database, set `MONGO_URI=mongodb://localhost:27017/authentiscan` in `backend/.env`.

## 2. Configure and start the backend

In PowerShell, from the repository root:

```powershell
Set-Location backend
Copy-Item .env.example .env
```

Edit `backend/.env` and set `JWT_SECRET` to a random value of at least 32 characters. For local development, set `CORS_ORIGINS=http://localhost:3000`. `MONGO_URI` can be left blank to use the existing default database.

Then install and start the API:

```powershell
npm install
npm start
```

The API listens on `http://localhost:5000`.

### Optional sample data

For an empty development database, you can seed sample accounts and products in a separate terminal:

```powershell
Set-Location backend
node seed.js
```

**Warning:** `seed.js` deletes existing authentication, profile, and product records in the configured database before inserting the samples. Do not run it against data you need to keep. The seeded accounts use weak demo passwords (`admin/admin`, `manu/manu`, `supp/supp`, and `retailer/retailer`); use them only on a local test instance.

## 3. Configure and start the frontend

In another PowerShell terminal, from the repository root:

```powershell
Set-Location frontend
Copy-Item .env.example .env
```

In `frontend/.env`, set:

- `VITE_API_URL=http://localhost:5000`
- `VITE_CONTRACT_ADDRESS` to the AuthentiScan contract address on Sepolia
- `VITE_WALLETCONNECT_PROJECT_ID` to a project ID from the WalletConnect/Reown dashboard if using WalletConnect

`VITE_SEPOLIA_RPC` is optional and defaults to a public Sepolia RPC. Vite variables are included in browser code; never put private keys or other secrets in this file.

Install dependencies and run the development server:

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 4. Test the application

1. Keep MongoDB, the backend, and the frontend running.
2. Install MetaMask, switch it to Sepolia, and connect it to AuthentiScan.
3. If you seeded a fresh local database, sign in with one of the local-only sample accounts above.
4. Test product registration and custody updates using a Sepolia test wallet funded only with test ETH. Scan a product QR code to inspect its record.

Blockchain actions require a compatible wallet and test ETH. Never use a wallet containing valuable assets for development.

## 5. Optional smart-contract tests

The app can use the configured Sepolia contract without deploying it locally. To work on the contracts, open a separate terminal:

```powershell
Set-Location smart-contracts
npm install
```

Hardhat loads `smart-contracts/.env` and requires `PRIVATE_KEY` to be set even for local compile/test commands. Use a throwaway test wallet only; the Sepolia RPC can be overridden with `SEPOLIA_RPC`. Hardhat currently warns when run with Node.js 24; use a Node.js release supported by the installed Hardhat version if you encounter runtime issues.

The existing Hardhat test suite currently fails before its first assertion because it requests a `GnosisSafe` artifact that is not present in the project. Compilation is available independently; the test fixture needs updating before `npm test` can pass.

```powershell
Copy-Item .env.example .env
# Edit .env and set PRIVATE_KEY to the throwaway test wallet's private key.
npm run compile
npm test
```

Do not commit `.env` files or share wallet private keys.
