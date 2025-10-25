import React, {useState} from 'react';
import { getSigner } from '../utils/ethersHelpers';
import MarketplaceABI from '../abis/Marketplace.json';
import { ethers } from 'ethers';

export default function BuyButton({listing}) {
  const [loading,setLoading] = useState(false);

  async function buyNFT() {
    try {
      setLoading(true);
      const signer = getSigner();
      const market = new ethers.Contract(import.meta.env.VITE_MARKETPLACE_CONTRACT, MarketplaceABI, signer);
      const tx = await market.buy(listing.listingId, { value: ethers.utils.parseEther(listing.price) });
      await tx.wait();
      alert('NFT Purchased!');
    } catch(err) {
      console.error(err);
      alert('Transaction failed');
    } finally {
      setLoading(false);
    }
  }

  return <button onClick={buyNFT} disabled={loading}>{loading ? 'Processing...' : 'Buy NFT'}</button>;
}
