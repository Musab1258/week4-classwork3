import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
require("dotenv").config();

const {CELO_URL, PRIVATE_KEY, ETHERSCAN_KEY} = process.env

const config: HardhatUserConfig = {
  solidity: "0.8.30",
  networks: {
    celoSepolia: {
      url: `${CELO_URL}`,
      accounts: [`0x${PRIVATE_KEY}`],
    },
  },
  etherscan: {
    apiKey: `${ETHERSCAN_KEY}`,  // Single string instead of object for V2
  },
  sourcify: {
    enabled: false,
  },
};

export default config;