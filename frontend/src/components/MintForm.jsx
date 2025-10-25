import React, {useState} from 'react';
import { NFTStorage } from 'nft.storage';
import { getSigner } from '../utils/ethersHelpers';
import MyNFTABI from '../abis/MyNFT.json';
import { ethers } from 'ethers';

export default function MintForm({nftAddress}) {
  const [name,setName] = useState('');
  const [desc,setDesc] = useState('');
  const [file,setFile] = useState(null);

  async function uploadToNftStorage() {
    const client = new NFTStorage({ token: import.meta.env.VITE_NFT_STORAGE_KEY });
    const metadata = await client.store({
      name,
      description: desc,
      image: file
    });
    return metadata.url; // ipfs://...
  }

  async function mint() {
    const tokenURI = await uploadToNftStorage();
    const signer = getSigner();
    const nft = new ethers.Contract(nftAddress, MyNFTABI, signer);
    const tx = await nft.mint(tokenURI);
    await tx.wait();
    alert('NFT Minted!');
  }

  return (<div>
    <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
    <input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" />
    <input type="file" onChange={e=>setFile(e.target.files[0])} />
    <button onClick={mint}>Mint NFT</button>
  </div>);
}
