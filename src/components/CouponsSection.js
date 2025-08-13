// src/components/CouponsSection.js
import React, { useState } from "react";


const coupons = [
  { id: "c1", text: "Flat Rs.75 OFF", subtext: "Orders Above ₹499" },
  { id: "c2", text: "Flat Rs.50 OFF", subtext: "Orders Above ₹349" },
  { id: "c3", text: "10% OFF", subtext: "For New Users" },
  { id: "c2", text: "Flat Rs.50 OFF", subtext: "Orders Above ₹349" },
    { id: "c1", text: "Flat Rs.75 OFF", subtext: "Orders Above ₹499" },
];

export default function CouponsSection() {
  const [selectedCoupon, setSelectedCoupon] = useState(null);

  const handleCouponClick = (coupon) => {
    setSelectedCoupon(coupon);
  };

  const closeModal = () => {
    setSelectedCoupon(null);
  };

  return (
    <div className="coupon-section">
      {/* <h2 className="coupon-title">🎟️ Coupons For You</h2> */}
      <div className="coupon-list">
        {coupons.map((coupon) => (
          <div
            key={coupon.id}
            className="coupon-card"
            onClick={() => handleCouponClick(coupon)}
          >
            <div className="coupon-main">{coupon.text}</div>
            <div className="coupon-sub">{coupon.subtext}</div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedCoupon && (
        <div className="coupon-modal-overlay" onClick={closeModal}>
          <div className="coupon-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">{selectedCoupon.text}</h3>
            <p className="modal-subtext">{selectedCoupon.subtext}</p>
            <button className="modal-close-btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
