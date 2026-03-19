import React, { useState } from "react";
import Toast from "./Toast";

function Faucet() {

  const [showToast, setShowToast] = useState(false);

  function handleClick() {
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 2000);
  }

  return (
    <div className="blue window">
      <h2>🚰 Faucet</h2>

      <label>
        Instantly claim demo tokens to explore wallet features.
      </label>

      <p className="trade-buttons">
        <button onClick={handleClick}>
          Claim Demo Tokens
        </button>
      </p>

      <Toast 
        message="🎉 ₹10,000 credited successfully!" 
        type="success" 
        show={showToast} 
      />

      <p style={{ fontSize: "12px", color: "#888" }}>
        Demo Version • No real transactions
      </p>
    </div>
  );
}

export default Faucet;