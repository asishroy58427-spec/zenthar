import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CORE_API = '';
const WALLET_URL = '/wallet/';
const POOL_URL = '/pool/';

function Logo() {
  return (
    <div className="logo">
      <div className="logo-mark">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <span>Zenthar</span>
    </div>
  );
}

export default function App() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    const fetch = async () => {
      try { const r = await axios.get(`${CORE_API}/api/status`); setStats(r.data); } catch(e){}
    };
    fetch();
    const i = setInterval(fetch, 10000);
    return () => clearInterval(i);
  }, []);

  return (
    <div>
      <div className="bg-grid" />
      <nav className="nav">
        <div className="nav-inner">
          <Logo />
          <div className="nav-links">
            <a href="#overview">Overview</a>
            <a href="#tokenomics">Tokenomics</a>
            <a href="#mine">Mine</a>
            <a href="#download">Download</a>
            <a href={WALLET_URL} target="_blank" rel="noreferrer" className="btn ghost" style={{padding:'8px 16px',fontSize:13}}>Wallet</a>
            <a href={POOL_URL} target="_blank" rel="noreferrer" className="btn" style={{padding:'8px 16px',fontSize:13}}>Mining Pool</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="section" style={{paddingTop:140, position:'relative'}}>
        <div className="hero-bg"><div className="orb orb1"/><div className="orb orb2"/><div className="orb orb3"/></div>
        <div className="container">
          <div className="badge" style={{marginBottom:20}}>Proof-of-Work · UTXO · Open Source</div>
          <h1 className="hero">The future of <span className="grad">decentralized value</span> is here.</h1>
          <p className="muted" style={{fontSize:18, maxWidth:640, marginTop:20, lineHeight:1.6}}>
            Zenthar (ZTH) is a Bitcoin-architected, proof-of-work cryptocurrency built for fairness, decentralization, and real-world mining on everyday hardware.
          </p>
          <div style={{display:'flex', gap:12, marginTop:32, flexWrap:'wrap'}}>
            <a href={WALLET_URL} target="_blank" rel="noreferrer" className="btn">Launch Web Wallet</a>
            <a href={POOL_URL} target="_blank" rel="noreferrer" className="btn secondary">Mining Pool</a>
            <a href="#download" className="btn ghost">Download Miner</a>
          </div>
          <div className="grid grid-4" style={{marginTop:60}}>
            <div className="stat glass card"><div className="val grad">{stats ? stats.height : '—'}</div><div className="lbl">Block Height</div></div>
            <div className="stat glass card"><div className="val">{stats ? stats.difficulty : '—'}</div><div className="lbl">Difficulty</div></div>
            <div className="stat glass card"><div className="val">50</div><div className="lbl">Block Reward (ZTH)</div></div>
            <div className="stat glass card"><div className="val">60s</div><div className="lbl">Block Time</div></div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className="section">
        <div className="container">
          <h2 className="sec">Built like Bitcoin. <span className="grad">Mined by everyone.</span></h2>
          <p className="muted" style={{maxWidth:720, marginBottom:40, lineHeight:1.7}}>
            Zenthar replicates Bitcoin's battle-tested architecture: UTXO transaction model, Merkle trees, SHA-256 proof-of-work, dynamic difficulty retargeting, and a 21-million-era supply schedule. No premine. No ICO. Fair launch.
          </p>
          <div className="grid grid-3">
            {[
              {t:'Proof of Work', d:'SHA-256 PoW consensus. Anyone with a CPU can mine ZTH and earn rewards.'},
              {t:'UTXO Model', d:'Unspent transaction output architecture ensures transparent, verifiable balances.'},
              {t:'Merkle Trees', d:'Efficient transaction validation and inclusion proofs for every block.'},
              {t:'Dynamic Difficulty', d:'Medium/balanced retargeting keeps block times ~60s across all hashrates.'},
              {t:'Decentralized', d:'No central authority. Run a node, mine, and verify the chain yourself.'},
              {t:'Open Source', d:'Fully open-source codebase. Audit, fork, and contribute freely.'},
            ].map((f,i)=>(
              <div key={i} className="glass card">
                <div className="icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                </div>
                <h3 style={{marginBottom:8}}>{f.t}</h3>
                <p className="muted" style={{fontSize:14, lineHeight:1.6}}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tokenomics */}
      <section id="tokenomics" className="section" style={{background:'rgba(255,255,255,0.02)'}}>
        <div className="container">
          <h2 className="sec">Tokenomics</h2>
          <div className="grid grid-4">
            {[
              {l:'Ticker', v:'ZTH'},
              {l:'Consensus', v:'PoW (SHA-256)'},
              {l:'Block Time', v:'~60 seconds'},
              {l:'Block Reward', v:'50 ZTH'},
              {l:'Total Supply', v:'21,000,000 ZTH'},
              {l:'Halving', v:'Every 210,000 blocks'},
              {l:'Difficulty', v:'Medium / Balanced'},
              {l:'Premine', v:'None (Fair Launch)'},
            ].map((t,i)=>(
              <div key={i} className="glass card stat">
                <div className="val" style={{fontSize:22}}>{t.v}</div>
                <div className="lbl">{t.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mine */}
      <section id="mine" className="section">
        <div className="container">
          <h2 className="sec">How to mine Zenthar</h2>
          <div className="grid grid-3">
            <div className="glass card">
              <div className="badge" style={{marginBottom:12}}>Step 1</div>
              <h3>Create a wallet</h3>
              <p className="muted" style={{marginTop:8,fontSize:14,lineHeight:1.6}}>Open the Zenthar Web Wallet, register with email + OTP, and create a wallet to get your ZTH address.</p>
              <a href={WALLET_URL} target="_blank" rel="noreferrer" className="btn small" style={{marginTop:16}}>Open Wallet</a>
            </div>
            <div className="glass card">
              <div className="badge" style={{marginBottom:12}}>Step 2</div>
              <h3>Download the miner</h3>
              <p className="muted" style={{marginTop:8,fontSize:14,lineHeight:1.6}}>Download zenthar-miner for Linux, Windows, or Android (Termux). Configure config.json with pool + wallet address.</p>
              <a href="#download" className="btn small" style={{marginTop:16}}>Download</a>
            </div>
            <div className="glass card">
              <div className="badge" style={{marginBottom:12}}>Step 3</div>
              <h3>Start mining</h3>
              <p className="muted" style={{marginTop:8,fontSize:14,lineHeight:1.6}}>Run the miner. Monitor live hashrate, shares, and payouts on the Mining Pool website from any device.</p>
              <a href={POOL_URL} target="_blank" rel="noreferrer" className="btn small" style={{marginTop:16}}>Mining Pool</a>
            </div>
          </div>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="section" style={{background:'rgba(255,255,255,0.02)'}}>
        <div className="container">
          <h2 className="sec">Download zenthar-miner</h2>
          <p className="muted" style={{marginBottom:32}}>XMRig-style CPU miner for Linux, Windows, and Android (Termux).</p>
          <div className="grid grid-3">
            {[
              {name:'Linux', file:'zenthar-miner-linux.zip'},
              {name:'Windows', file:'zenthar-miner-windows.zip'},
              {name:'Android (Termux)', file:'zenthar-miner-android.zip'},
            ].map((d,i)=>(
              <div key={i} className="glass card" style={{textAlign:'center'}}>
                <div className="icon" style={{margin:'0 auto 16px'}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                </div>
                <h3>{d.name}</h3>
                <p className="muted" style={{fontSize:13,marginTop:6}}>{d.file}</p>
                <a className="btn small" style={{marginTop:16,display:'inline-block'}} href={window.location.origin + '/downloads/' + d.file}>Download</a>
                <p className="muted" style={{fontSize:11,marginTop:8}}>Mine: node src/index.js --url {window.location.origin} --wallet &lt;ZTH&gt;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="container" style={{display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:16}}>
          <div>© 2026 Zenthar (ZTH). Open source. Fair launch.</div>
          <div style={{display:'flex', gap:16}}>
            <a href={WALLET_URL} target="_blank" rel="noreferrer" style={{color:'var(--muted)',textDecoration:'none'}}>Wallet</a>
            <a href={POOL_URL} target="_blank" rel="noreferrer" style={{color:'var(--muted)',textDecoration:'none'}}>Pool</a>
          </div>
        </div>
      </footer>
    </div>
  );
}