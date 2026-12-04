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

### Deployed contracts

- Counter address: [`0x00ca76002310161F4719244a37c858C44F994bF1`](https://sepolia.etherscan.io/address/0x00ca76002310161F4719244a37c858C44F994bF1)
- Counter deployment transaction: [`0x5ddede562a8ebf8e9aac8d3d2ddcafc28ea804e0a5ce9806944c3481545a1715`](https://sepolia.etherscan.io/tx/0x5ddede562a8ebf8e9aac8d3d2ddcafc28ea804e0a5ce9806944c3481545a1715)
- Greeter address: [`0x5514175635497e258bcAf2E85a98B5F5B1A055Ab`](https://sepolia.etherscan.io/address/0x5514175635497e258bcAf2E85a98B5F5B1A055Ab)
- Greeter deployment transaction: [`0xcc6b91981946bb8fb39f58a05f6af833ad6acf003ef5239e062983289cea13ae`](https://sepolia.etherscan.io/tx/0xcc6b91981946bb8fb39f58a05f6af833ad6acf003ef5239e062983289cea13ae)

The Greeter was deployed with the name `Ada`. An on-chain call to `greet()`
returned `Hello, Ada!`.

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
