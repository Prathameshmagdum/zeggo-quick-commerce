// // // CategoryProductsPage.js
// // import React from "react";
// // import { useLocation, useNavigate } from "react-router-dom";
// // import { FaArrowLeft, FaSearch } from "react-icons/fa";
// // import "./CategoryProductsPage.css"; // We'll define styles here

// // const CategoryProductsPage = () => {
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const { title, products } = location.state;

// //   return (
// //     <div className="category-products-page">
// //       {/* Header */}
// //       <div className="header">
// //         <button className="back-button" onClick={() => navigate(-1)}>
// //           <FaArrowLeft />
// //         </button>
// //         <h2 className="title">{title}</h2>
// //         <button className="search-button">
// //           <FaSearch />
// //         </button>
// //       </div>

// //       {/* Product List */}
// //       <div className="product-list">
// //         {products.map((item, index) => (
// //           <div key={index} className="product-card">
// //             <img src={item.image} alt={item.name} className="product-image" />
// //             <div className="product-details">
// //               <h4 className="product-name">{item.name}</h4>
// //               <p className="product-price">₹{item.price}</p>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default CategoryProductsPage;

// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { FaArrowLeft, FaSearch } from "react-icons/fa";
// import "./CategoryProductsPage.css"; // Use the updated CSS below

// const CategoryProductsPage = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { title, products } = location.state || { title: "", products: [] };

//   return (
//     <div className="category-products-page">
//       {/* Header */}
//       <div className="header">
//         <button className="back-button" onClick={() => navigate(-1)}>
//           <FaArrowLeft />
//         </button>
//         <h2 className="title">{title}</h2>
//         <button className="search-button">
//           <FaSearch />
//         </button>
//       </div>

//       {/* Grid Product List */}
//       <div className="product-grid">
//         {products.map((item, index) => (
//           <div key={index} className="product-card">
//             <img src={item.image} alt={item.name} className="product-image" />
//             <div className="product-details">
//               <h4 className="product-name">{item.name}</h4>
//               <p className="product-price">₹{item.price}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryProductsPage;

// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { FaArrowLeft, FaSearch } from "react-icons/fa";
// import "./CategoryProductsPage.css"; // Make sure to update this CSS

// const CategoryProductsPage = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { title, products } = location.state || { title: "", products: [] };

//   return (
//     <div className="cat-products-page">
//       {/* Header */}
//       <div className="cat-products-header">
//         <button className="cat-products-back-btn" onClick={() => navigate(-1)}>
//           <FaArrowLeft />
//         </button>
//         <h2 className="cat-products-title">{title}</h2>
//         <button className="cat-products-search-btn">
//           <FaSearch />
//         </button>
//       </div> 
    
//       {/* Product Grid */}
//       <div className="cat-products-grid">
//         {products.map((item, index) => (
//           <div key={index} className="cat-product-card">
//             <img src={item.image} alt={item.name} className="cat-product-img" />
//             <div className="cat-product-details">
//               <h4 className="cat-product-name">{item.name}</h4>
//               <p className="cat-product-price">₹{item.price}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryProductsPage;

// CategoryProductsPage.js with out api
// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { FaArrowLeft, FaSearch } from "react-icons/fa";
// import ProductCard from "../components/ProductCard"; // ✅ import your existing component
// import "./CategoryProductsPage.css";

// const CategoryProductsPage = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { title, products } = location.state || { title: "", products: [] };

//   return (
//     <div className="cat-products-page">
//       {/* Header */}
//       <div className="cat-products-header">
//         <button className="cat-products-back-btn" onClick={() => navigate(-1)}>
//           <FaArrowLeft />
//         </button>
//         <h2 className="cat-products-title">{title}</h2>
//         <button className="cat-products-search-btn">
//           <FaSearch />
//         </button>
//       </div>

//       {/* Product Grid using ProductCard */}
//       <div className="cat-products-grid">
//         {products.map((product, index) => (
//           <ProductCard key={index} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryProductsPage;

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaSearch } from "react-icons/fa";
import ProductCard from "./ProductCard";
import BASE_URL from "../config"; // ✅ import base URL

const CategoryProductsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { title } = location.state || { title: "" };

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${BASE_URL}/api/products?category=${encodeURIComponent(title)}` // ✅ using base URL
        );
        if (!res.ok) throw new Error("Failed to fetch category products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (title) fetchCategoryProducts();
  }, [title]);

  return (
    <div className="cat-products-page">
      <div className="cat-products-header">
        <button className="cat-products-back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft />
        </button>
        <h2 className="cat-products-title">{title}</h2>
        <button className="cat-products-search-btn">
          <FaSearch />
        </button>
      </div>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="cat-products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default CategoryProductsPage;
