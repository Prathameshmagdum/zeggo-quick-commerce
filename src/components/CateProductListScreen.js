// // CateProductListScreen.js
// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { FaChevronLeft } from "react-icons/fa";
// import ProductCard from "../components/ProductCard"; // Ensure you have this component
// import "./CateProductListScreen.css";

// const CateProductListScreen = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { title, products } = location.state || { title: "", products: [] };

//   return (
//     <div className="cate-container">
//       {/* Header */}
//       <div className="cate-header">
//         <button onClick={() => navigate(-1)} className="back-btn">
//           <FaChevronLeft size={18} />
//         </button>
//         <h2 className="cate-title">{title}</h2>
//       </div>

//       {/* Grid Product List */}
//       <div className="cate-grid">
//         {products.map((product, index) => (
//           <ProductCard key={index} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CateProductListScreen;


import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa";
import ProductCard from "../components/ProductCard";

const CateProductListScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { title, products } = location.state || { title: "", products: [] };

  return (
    <div className="cate-product-page">
      {/* Header */}
      <div className="cate-product-header">
        <button onClick={() => navigate(-1)} className="cate-product-back-btn">
          <FaChevronLeft size={18} />
        </button>
        <h2 className="cate-product-title">{title}</h2>
      </div>
 
      {/* Grid Product List */}
      <div className="cate-product-grid">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default CateProductListScreen;
