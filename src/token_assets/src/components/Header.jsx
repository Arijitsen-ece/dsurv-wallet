import React from "react";

function Header() {
  return (
    <header>
      <div className="blue window" id="logo">
        <h1>
          <span role="img" aria-label="logo">💎</span>
          DSurv Wallet
        </h1>

        <p style={{ color: "#ccc", marginTop: "-10px" }}>
          Secure Digital Token Wallet for India 🇮🇳
        </p>
      </div>
    </header>
  );
}

export default Header;