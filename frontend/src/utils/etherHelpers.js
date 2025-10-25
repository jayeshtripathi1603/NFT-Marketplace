import { ethers } from 'ethers';
import MyNFTABI from '../abis/MyNFT.json';
import MarketplaceABI from '../abis/Marketplace.json';

export function getProvider() {
  return new ethers.providers.Web3Provider(window.ethereum);
}

export function getSigner() {
  return getProvider().getSigner();
}

export function getContracts(nftAddress, marketAddress) {
  const signer = getSigner();
  const nft = new ethers.Contract(nftAddress, MyNFTABI, signer);
  const market = new ethers.Contract(marketAddress, MarketplaceABI, signer);
  return { nft, market };
}
