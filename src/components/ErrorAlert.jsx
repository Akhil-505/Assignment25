// src/components/ErrorAlert.jsx
import React from "react";
import "../erroralert.css";

function ErrorAlert({ message }) {
  return (
    <div className="error-alert">
      <strong>Error:</strong> {message}
    </div>
  );
}

export default ErrorAlert;
