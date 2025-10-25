import "dotenv/config";
import "@nomicfoundation/hardhat-ethers";

const INFURA_API_KEY = process.env.INFURA_API_KEY;
const PRIVATE_KEY = process.env.PRIVATE_KEY;

const config = {
  solidity: "0.8.17",
  networks: {
    hardhat: {}, // local Hardhat network
    mumbai: {
      type: "http",
      url: `https://polygon-mumbai.infura.io/v3/${INFURA_API_KEY}`,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    },
  },
};

export default config;

