import React, { useState } from "react";
import Toast from "./Toast";

function Transfer() {

  const [toAccount, setToAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState("success");

  function handleClick() {

    if (!toAccount || !amount) {
      setToastType("error");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
      return;
    }

    setToastType("success");
    setShowToast(true);

    setTimeout(() => setShowToast(false), 2000);

    setToAccount("");
    setAmount("");
  }

  return (
    <div className="window white">

      <fieldset>
        <legend>Recipient Wallet ID</legend>
        <input
          value={toAccount}
          onChange={(e) => setToAccount(e.target.value)}
          placeholder="Enter receiver wallet ID"
        />
      </fieldset>

      <fieldset>
        <legend>Amount</legend>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
        />
      </fieldset>

      <p className="trade-buttons">
        <button onClick={handleClick}>
          Transfer Tokens
        </button>
      </p>

      <Toast 
        message={toastType === "error" ? "⚠️ Fill all fields" : "✅ Transfer successful!"}
        type={toastType}
        show={showToast}
      />

      <p style={{ fontSize: "12px", color: "#888" }}>
        Demo Version • No real transactions
      </p>
    </div>
  );
}

export default Transfer;