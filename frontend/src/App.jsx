import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ConnectWallet from './components/ConnectWallet';
import MintForm from './components/MintForm';
import ListingCard from './components/ListingCard';

export default function App() {
  const [listings, setListings] = useState([]);

  // Fetch active listings from backend
  useEffect(() => {
    async function fetchListings() {
      try {
        const res = await axios.get(import.meta.env.VITE_BACKEND_URL + '/api/listings?active=true');
        setListings(res.data);
      } catch (err) {
        console.error('Error fetching listings:', err);
      }
    }
    fetchListings();
  }, []);

  return (
    <div style={{ maxWidth: '900px', margin: 'auto', padding: '20px' }}>
      <h1>NFT Marketplace</h1>
      
      {/* Wallet Connection */}
      <ConnectWallet />

      {/* Mint NFT */}
      <h2>Mint Your NFT</h2>
      <MintForm nftAddress={import.meta.env.VITE_NFT_CONTRACT} />

      {/* Marketplace Listings */}
      <h2>Active Listings</h2>
      {listings.length === 0 && <p>No NFTs listed yet.</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {listings.map(listing => (
          <ListingCard key={listing.listingId} listing={listing} />
        ))}
      </div>
    </div>
  );
}
