import React from "react";

function Toast({ message, show, type }) {
  return (
    <div className={`toast ${show ? "show" : ""} ${type}`}>
      {message}
    </div>
  );
}

export default Toast;