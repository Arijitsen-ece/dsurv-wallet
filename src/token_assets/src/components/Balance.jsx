import React, { useState } from "react";
import Toast from "./Toast";

function Balance() {

  const [balance, setBalance] = useState(0);
  const [showToast, setShowToast] = useState(false);

  function handleClick() {
    setBalance(10000);
    setShowToast(true);

    setTimeout(() => setShowToast(false), 2000);
  }

  return (
    <div className="window white">
      <label>Check Your Wallet Balance</label>

      <p>
        <input type="text" placeholder="Enter Wallet ID" />
      </p>

      <p className="trade-buttons">
        <button onClick={handleClick}>
          Check Balance
        </button>
      </p>

      <p>
        💰 Available Balance: <strong>{balance} DANG</strong>
      </p>

      <Toast 
        message="✅ Balance fetched successfully!" 
        type="success" 
        show={showToast} 
      />

      <p style={{ fontSize: "12px", color: "#888" }}>
        Demo Version • No real transactions
      </p>
    </div>
  );
}

export default Balance;