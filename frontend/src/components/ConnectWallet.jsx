import React, {useState} from 'react';

export default function ConnectWallet(){
  const [addr, setAddr] = useState(null);
  async function connect(){
    const [a] = await window.ethereum.request({method:'eth_requestAccounts'});
    setAddr(a);
  }
  return (<div>
    {addr ? <span>Connected: {addr}</span> : <button onClick={connect}>Connect MetaMask</button>}
  </div>);
}
