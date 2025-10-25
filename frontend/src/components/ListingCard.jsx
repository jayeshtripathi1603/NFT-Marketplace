import React from 'react';
import BuyButton from './BuyButton';

export default function ListingCard({listing}) {
  return (
    <div style={{border:'1px solid #ccc', padding:'10px', margin:'10px'}}>
      <img src={listing.metadataURI.replace('ipfs://','https://ipfs.io/ipfs/')} alt={listing.tokenId} width={200}/>
      <h3>Token ID: {listing.tokenId}</h3>
      <p>Price: {listing.price} ETH</p>
      <p>Seller: {listing.seller}</p>
      {listing.active && <BuyButton listing={listing} />}
      {!listing.active && <p>Sold</p>}
    </div>
  );
}
