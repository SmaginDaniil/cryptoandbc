import { isAddress } from "viem";

import { network } from "hardhat";

const address = process.env.GREETER_ADDRESS;

if (address === undefined || !isAddress(address)) {
  throw new Error("Set GREETER_ADDRESS to the deployed Greeter contract address.");
}

const { viem } = await network.create();
const greeter = await viem.getContractAt("Greeter", address);
const greeting = await greeter.read.greet();

console.log(`Greeter says: ${greeting}`);
