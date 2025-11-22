import React, { useState, useEffect } from "react";

const sampleProducts = [
  { id: 1, name: "Laptop Pro", category: "Electronics", price: 1299, inStock: true, image: "/laptop.jpg" },
  { id: 2, name: "Cotton T-Shirt", category: "Clothing", price: 29, inStock: false, image: "/tshirt.jpg" },
  { id: 3, name: "React Handbook", category: "Books", price: 39, inStock: true, image: "/book.jpg" },
  { id: 4, name: "Bluetooth Speaker", category: "Electronics", price: 79, inStock: true, image: "/speaker.jpg" },
  { id: 5, name: "Jeans", category: "Clothing", price: 45, inStock: true, image: "/jeans.jpg" },
];

function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // API Loading
  useEffect(() => {
    setTimeout(() => {
      setProducts(sampleProducts);
      setLoading(false);
    }, 1500);
  }, []);

  // Filter Logic
  const filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="product-catalog" style={{ padding: "20px" }}>
      <h1>Product Catalog</h1>

      {/* Category Filter */}
      <div>
        {["All", "Electronics", "Clothing", "Books"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              margin: "5px",
              padding: "8px 12px",
              background: selectedCategory === cat ? "black" : "lightgray",
              color: selectedCategory === cat ? "white" : "black",
              borderRadius: "5px",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginTop: "10px", padding: "8px", width: "250px" }}
      />

      {/* Loading State */}
      {loading && <h2>⏳ Loading products...</h2>}

      {/* Empty State */}
      {!loading && filteredProducts.length === 0 && (
        <h2>No products match your search/filter.</h2>
      )}

      {/* Product Grid */}
      <div
        style={{
          display: "grid",
          marginTop: "20px",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {!loading &&
          filteredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                borderRadius: "10px",
                background: product.inStock ? "white" : "#ffe6e6",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />s
              <h3>{product.name}</h3>
              <p>Category: {product.category}</p>
              <p>Price: {product.price}</p>

              {product.inStock ? (
                <p style={{ color: "green", fontWeight: "bold" }}>In Stock</p>
              ) : (
                <p style={{ color: "red", fontWeight: "bold" }}>
                  Out of Stock
                </p>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}

export default ProductCatalog;
