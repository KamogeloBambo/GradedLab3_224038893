import React, { useState, useEffect } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setProducts(data);
        setFilteredProducts(data);
        console.log("Fetched Products:", data);
      } catch (e) {
        console.error("Failed to fetch products:", e);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();
    const filtered = products.filter((product) =>
      product.title.toLowerCase().includes(lowerCaseQuery)
    );
    setFilteredProducts(filtered);
  }, [searchQuery, products]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const styles = {
    container: {
      padding: "20px",
      fontFamily: "Inter, sans-serif",
      backgroundColor: "#f8f9fa",
      minHeight: "100vh",
      borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      maxWidth: "1200px",
      margin: "20px auto",
    },
    header: {
      textAlign: "center",
      color: "#343a40",
      marginBottom: "30px",
      fontSize: "2.5em",
      fontWeight: "700",
    },
    searchInput: {
      width: "100%",
      maxWidth: "600px",
      padding: "12px 15px",
      border: "1px solid #ced4da",
      borderRadius: "8px",
      fontSize: "1em",
      marginBottom: "25px",
      boxSizing: "border-box",
      display: "block",
      margin: "0 auto",
      boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    },
    message: {
      textAlign: "center",
      fontSize: "1.2em",
      color: "#6c757d",
      padding: "20px",
      backgroundColor: "#e9ecef",
      borderRadius: "8px",
      marginBottom: "20px",
    },
    errorMessage: {
      backgroundColor: "#f8d7da",
      color: "#721c24",
      borderColor: "#f5c6cb",
      padding: "15px",
      borderRadius: "8px",
      marginBottom: "20px",
      textAlign: "center",
    },
    productList: {
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
      justifyContent: "center",
    },
    productCard: {
      border: "1px solid #dee2e6",
      borderRadius: "10px",
      padding: "15px",
      width: "calc(25% - 15px)",
      minWidth: "220px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      backgroundColor: "#ffffff",
      transition: "transform 0.2s ease-in-out",
      overflow: "hidden",
    },
    productCardHover: {
      transform: "translateY(-5px)",
    },
    productImage: {
      width: "100%",
      height: "180px",
      objectFit: "contain",
      marginBottom: "10px",
      borderRadius: "5px",
      border: "1px solid #f0f0f0",
      padding: "5px",
      backgroundColor: "#fff",
    },
    productTitle: {
      fontSize: "1.15em",
      fontWeight: "600",
      color: "#343a40",
      height: "3.4em",
      overflow: "hidden",
      textOverflow: "ellipsis",
      display: "-webkit-box",
      WebkitLineClamp: "3",
      WebkitBoxOrient: "vertical",
      marginBottom: "8px",
      lineHeight: "1.15",
    },
    productPrice: {
      fontSize: "1.4em",
      fontWeight: "700",
      color: "#007bff",
      marginTop: "auto",
      marginBottom: "5px",
    },
    productCategory: {
      fontSize: "0.85em",
      color: "#6c757d",
      marginBottom: "5px",
    },
    "@media (max-width: 992px)": {
      productCard: {
        width: "calc(33.33% - 14px)",
      },
    },
    "@media (max-width: 768px)": {
      productCard: {
        width: "calc(50% - 10px)",
      },
    },
    "@media (max-width: 576px)": {
      productCard: {
        width: "calc(100% - 10px)",
        margin: "0 auto",
      },
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Product Catalogue</h1>

      <input
        type="text"
        placeholder="Search products by name..."
        value={searchQuery}
        onChange={handleSearchChange}
        style={styles.searchInput}
      />

      {loading && <p style={styles.message}>Loading products...</p>}

      {error && <p style={styles.errorMessage}>Error: {error} </p>}

      {!loading && !error && filteredProducts.length === 0 ? (
        <p style={styles.message}>No products found matching "{searchQuery}"</p>
      ) : (
        !loading &&
        !error && (
          <div style={styles.productList}>
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                style={styles.productCard}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform =
                    styles.productCardHover.transform)
                }
                onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  style={styles.productImage}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/180x180/e0e0e0/555555?text=No+Image`;
                  }}
                />
                <h2 style={styles.productTitle}>{product.title}</h2>
                <p style={styles.productPrice}>${product.price.toFixed(2)}</p>
                {product.category && (
                  <p style={styles.productCategory}>
                    Category: {product.category}
                  </p>
                )}
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}

export default App;
