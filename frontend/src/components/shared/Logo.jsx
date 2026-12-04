import React from 'react';
import { Link } from 'react-router-dom';
import logoFull from '../../assets/authentiscan-logo.png';
import logoMark from '../../assets/authentiscan-mark.png';

export const Mark = ({ size = 34 }) => (
  <img
    src={logoMark}
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    style={{ width: size, height: size, display: 'block', objectFit: 'contain', flex: 'none' }}
  />
);

// props: to (default '/'), size, hideText
const Logo = ({ to = '/', size = 34, hideText = false }) => (
  <Link
    to={to}
    aria-label="AuthentiScan home"
    style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', lineHeight: 0 }}
  >
    {hideText ? (
      <Mark size={size} />
    ) : (
      <img
        src={logoFull}
        alt="AuthentiScan"
        style={{ height: size, width: 'auto', display: 'block', objectFit: 'contain' }}
      />
    )}
  </Link>
);
export default Logo;
