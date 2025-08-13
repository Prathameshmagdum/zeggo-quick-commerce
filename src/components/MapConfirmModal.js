// ✅ MapConfirmModal.js
import React from "react";


const MapConfirmModal = ({ isOpen, onClose, location, onConfirm }) => {
  if (!isOpen) return null;

//   const mapUrl = `https://maps.google.com/maps?q=${location}&z=15&output=embed`;

  return (
    <div className="map-modal-overlay">
      <div className="map-modal">
        <h3>Confirm Location</h3>
        {/* <iframe
          src={mapUrl}
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Map Location"
        /> */}
        <iframe
  title="map"
  width="100%"
  height="300"
  style={{ borderRadius: "8px" }}
  src={`https://www.openstreetmap.org/export/embed.html?bbox=${location.lon},${location.lat},${location.lon},${location.lat}&layer=mapnik&marker=${location.lat},${location.lon}`}
/>
        <button className="confirm-btn" onClick={() => onConfirm(location)}>
          Confirm Location
        </button>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default MapConfirmModal;
