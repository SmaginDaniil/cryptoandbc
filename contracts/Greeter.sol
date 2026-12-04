// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

contract Greeter {
  string private greeting;

  constructor(string memory name) {
    greeting = string.concat("Hello, ", name, "!");
  }

  function greet() external view returns (string memory) {
    return greeting;
  }
}
