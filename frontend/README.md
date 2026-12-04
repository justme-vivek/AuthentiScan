# AuthentiScan Frontend

The frontend is a React application built with Vite.

## Local development

From the repository root, run:

```powershell
Set-Location frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Set `VITE_API_URL`, `VITE_CONTRACT_ADDRESS`, and (when using WalletConnect) `VITE_WALLETCONNECT_PROJECT_ID` in `.env`. Vite serves the app at [http://localhost:3000](http://localhost:3000).

## Build

```powershell
npm run build
```

Vite writes the production build to `build/`.
