import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../shared/Logo';
import { CONTRACT_ADDRESS, EXPLORER_URL } from '../../config';
import './public.css';

const shortAddr = (addr) =>
  addr && addr.length > 10 ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : addr;

export const Footer = () => {
  const explorerHref = CONTRACT_ADDRESS
    ? `${EXPLORER_URL}/address/${CONTRACT_ADDRESS}`
    : EXPLORER_URL;

  return (
    <footer className="foot">
      <div className="foot-line" aria-hidden="true" />
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Logo />
            <p className="foot-tagline">
              Know What&apos;s Real — tamper-proof product verification anchored on Ethereum Sepolia.
            </p>
          </div>

          <div className="foot-right">
            <nav className="foot-nav" aria-label="Footer">
              <Link to="/scanner">Scan product</Link>
              <a href="/#verify">How it works</a>
              <a href="/#roles">Roles</a>
              <Link to="/login">Staff login</Link>
            </nav>

            <a
              className="live"
              href={explorerHref}
              target="_blank"
              rel="noopener noreferrer"
              title={CONTRACT_ADDRESS ? `Contract ${CONTRACT_ADDRESS} on Sepolia Etherscan` : 'View Sepolia Etherscan'}
            >
              <s aria-hidden="true" />
              <span>Sepolia Network</span>
              {CONTRACT_ADDRESS && <code>{shortAddr(CONTRACT_ADDRESS)}</code>}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© 2026 AuthentiScan. All rights reserved.</span>
          <span className="foot-meta">
            <Link to="/terms">Terms</Link>
            <span aria-hidden="true">·</span>
            <Link to="/privacy">Privacy</Link>
            <span aria-hidden="true">·</span>
            <a href={EXPLORER_URL} target="_blank" rel="noopener noreferrer">
              Etherscan ↗
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
