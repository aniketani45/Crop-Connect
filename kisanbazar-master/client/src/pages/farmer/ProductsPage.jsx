"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../../redux/slices/productSlice";
import Loader from "../../components/Loader";
import { FaSearch, FaBox, FaEye } from "react-icons/fa";

const ProductsPage = () => {
  const dispatch = useDispatch();

  // ✅ also extract error so we can handle it
  const { products = [], loading, error } = useSelector((state) => state.products);

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  useEffect(() => {
    if (products && Array.isArray(products)) {
      setFilteredProducts(
        products.filter((product) =>
          product?.name?.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [products, searchTerm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // ✅ show loader ONLY while first load
  if (loading && products.length === 0) {
    return <Loader />;
  }

  // ✅ show error if fetch fails
  if (error) {
    return (
      <div className="text-center py-12 glass rounded-xl">
        <h3 className="text-xl font-semibold mb-2 text-red-600">
          Failed to load products
        </h3>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Products</h1>
          <p className="text-gray-600">
            Browse fresh produce from local farmers
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search products..."
            className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaSearch className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <div
              key={product._id}
              className="glass rounded-xl p-4 hover:shadow-lg transition"
            >
              {/* Product Image */}
              <div className="w-full h-48 bg-gray-100 rounded-lg overflow-hidden mb-4">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0] || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FaBox className="text-green-500 text-5xl" />
                  </div>
                )}
              </div>

              {/* Product Info */}
              <h2 className="text-lg font-bold">{product?.name || "Unnamed"}</h2>
              <p className="text-gray-600 text-sm mb-2">
                {product?.description
                  ? product.description.substring(0, 60) +
                    (product.description.length > 60 ? "..." : "")
                  : "No description available"}
              </p>
              <p className="font-semibold text-green-600 mb-3">
                ₨
                {typeof product?.price === "number"
                  ? product.price.toFixed(2)
                  : "N/A"}{" "}
                / {product?.unit || ""}
              </p>

              {/* Details Link */}
              <Link
                to={`/products/${product._id}`}
                className="btn btn-primary flex items-center justify-center space-x-2"
              >
                <FaEye />
                <span>View Details</span>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 glass rounded-xl">
          <FaBox className="text-green-500 text-5xl mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Products Found</h3>
          <p className="text-gray-600">
            {searchTerm
              ? "No products match your search criteria."
              : "Currently, there are no products available."}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
