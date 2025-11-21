// src/components/BookList.jsx
import React from "react";
import "../booklist.css";

function BookList({ products }) {
  return (
    <div className="grid-container">
      {products.map((item) => (
        <div className="card" key={item.id}>
          <h3>{item.name}</h3>

          <p className="desc">{item.description}</p>

          <p><strong>Price:</strong> ₹{item.price}</p>

          <p><strong>Quantity:</strong> {item.quantity}</p>
        </div>
      ))}
    </div>
  );
}

export default BookList;
