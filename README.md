# Blockchain Practicalities & Ethereum Basics

Hardhat 3 project for Assignment 4. It contains a Counter contract and a
constructor-configured Greeter contract, with local tests and Sepolia Ignition
deployment modules.

## Requirements

- Node.js 22.13 or newer
- npm
- A Sepolia RPC endpoint and a funded Sepolia account for deployment

## Install and test

```powershell
npm install
npm run build
npm test
```

## Configure Sepolia securely

Keep the RPC endpoint and private key in the Hardhat keystore. Do not put either
value in source files or commit them.

```powershell
npx hardhat keystore set SEPOLIA_RPC_URL
npx hardhat keystore set SEPOLIA_PRIVATE_KEY
```

Enter the Sepolia RPC URL and private key when prompted. The key must belong to
an account funded with Sepolia ETH.

## Deploy the assignment contracts

Deploy the Counter example from the first part of the assignment:

```powershell
npm run deploy:counter
```

Deploy Greeter with the constructor name `Ada`:

```powershell
npm run deploy:greeter
```

Ignition prints the deployment address and transaction hash. The transaction
links for submission are:

- Counter: `https://sepolia.etherscan.io/tx/<COUNTER_DEPLOYMENT_TRANSACTION_HASH>`
- Greeter: `https://sepolia.etherscan.io/tx/<GREETER_DEPLOYMENT_TRANSACTION_HASH>`

Replace the placeholders with the actual hashes printed by Ignition.

## Verify the Greeter on Sepolia

Copy the Greeter deployment address from the Ignition output and set it in the
current PowerShell session:

```powershell
$env:GREETER_ADDRESS = "0x..."
npm run verify:greeter
```

The script calls `greet()` on Sepolia and prints the returned greeting.

## Project layout

- `contracts/` — Solidity contracts
- `test/` — Node.js test-runner tests using viem
- `ignition/modules/` — reproducible Ignition deployment modules
- `scripts/` — post-deployment interaction scripts
