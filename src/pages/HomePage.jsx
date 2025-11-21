// src/pages/HomePage.jsx
import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api/bookApi";
import Spinner from "../components/Spinner";
import ErrorAlert from "../components/ErrorAlert";
import BookList from "../components/BookList";

function HomePage() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetchProducts();
        setProducts(response.data);
      } catch (err) {
        setError("Failed to load data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Product List</h1>

      {loading && <Spinner />}
      {error && <ErrorAlert message={error} />}
      {!loading && !error && <BookList products={products} />}
    </div>
  );
}

export default HomePage;
