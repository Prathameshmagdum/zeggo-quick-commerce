// // ✅ LocationModal.js (search with suggestions)
// import React, { useState } from "react";
// import "./LocationModal.css";

// const dummySuggestions = [
//   "Mumbai", "Delhi", "Pune", "Hyderabad", "Chennai", "Bangalore", "Kolkata",
//   "Ahmedabad", "Indore", "Nagpur"
// ];

// const LocationModal = ({ isOpen, onClose, onConfirm }) => {
//   const [search, setSearch] = useState("");

//   const filteredSuggestions = dummySuggestions.filter((city) =>
//     city.toLowerCase().includes(search.toLowerCase())
//   );

//   if (!isOpen) return null;

//   return (
//     <div className="location-modal-overlay">
//       <div className="location-modal">
//         <h3>Select Your Location</h3>
//         <input
//           type="text"
//           className="location-search-input"
//           placeholder="Search location"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <div className="location-suggestions">
//           {filteredSuggestions.map((loc, index) => (
//             <div
//               key={index}
//               className="location-suggestion"
//               onClick={() => onConfirm(loc)}
//             >
//               {loc}
//             </div>
//           ))}
//         </div>
//         <button onClick={onClose} className="close-btn">Close</button>
//       </div>
//     </div>
//   );
// };

// export default LocationModal;

// LocationModal.js
// import React, { useState } from "react";
// import "./LocationModal.css";

// const addressSuggestions = [
//   "Mumbai Central, Mumbai, Maharashtra",
//   "Bandra West, Mumbai, Maharashtra",
//   "Viman Nagar, Pune, Maharashtra",
//   "MG Road, Bangalore, Karnataka",
//   "Salt Lake, Kolkata, West Bengal",
//   "Connaught Place, Delhi",
//   "Charminar, Hyderabad, Telangana",
//   "Anna Nagar, Chennai, Tamil Nadu",
//   "Sector 18, Noida, Uttar Pradesh",
//   "Ambawadi, Ahmedabad, Gujarat",
//   "Indrapuri, Bhopal, Madhya Pradesh",
//   "Civil Lines, Nagpur, Maharashtra",
//   "Laxmi Nagar, Delhi",
//   "BTM Layout, Bangalore",
//   "Koregaon Park, Pune",
//   "Park Street, Kolkata"
// ];

// const LocationModal = ({ isOpen, onClose, onConfirm }) => {
//   const [search, setSearch] = useState("");

//   const filteredSuggestions = addressSuggestions.filter((addr) =>
//     addr.toLowerCase().includes(search.toLowerCase())
//   );

//   if (!isOpen) return null;

//   return (
//     <div className="location-modal-overlay">
//       <div className="location-modal">
//         <h3>Select Your Location</h3>
//         <input
//           type="text"
//           className="location-search-input"
//           placeholder="Search your address"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <div className="location-suggestions">
//           {filteredSuggestions.length > 0 ? (
//             filteredSuggestions.map((loc, index) => (
//               <div
//                 key={index}
//                 className="location-suggestion"
//                 onClick={() => onConfirm(loc)}
//               >
//                 {loc}
//               </div>
//             ))
//           ) : (
//             <p style={{ color: "#999", fontSize: "14px", marginTop: "10px" }}>
//               No matching address found
//             </p>
//           )}
//         </div>

//         <button onClick={onClose} className="close-btn">
//           Close
//         </button>
//       </div>
//     </div>
//   );
// };

// export default LocationModal;

import React, { useState, useEffect } from "react";
import axios from "axios";

const LocationModal = ({ isOpen, onClose, onConfirm }) => {
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (search.trim().length > 2) {
        fetchLocationSuggestions(search);
      } else {
        setSuggestions([]);
      }
    }, 500); // debounce

    return () => clearTimeout(delayDebounce);
  }, [search]);

  const fetchLocationSuggestions = async (query) => {
    try {
      const res = await axios.get(
        `https://nominatim.openstreetmap.org/search?q=${query}&format=json&addressdetails=1&limit=5`
      );
      setSuggestions(res.data);
    } catch (error) {
      console.error("Error fetching location suggestions:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="location-modal-overlay">
      <div className="location-modal">
        <h3>Select Your Location</h3>
        <input
          type="text"
          className="location-search-input"
          placeholder="Search your location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="location-suggestions">
          {suggestions.length > 0 ? (
            suggestions.map((loc, index) => (
              <div
                key={index}
                className="location-suggestion"
                onClick={() =>
                  onConfirm(`${loc.display_name}`, loc.lat, loc.lon)
                }
              >
                {loc.display_name}
              </div>
            ))
          ) : (
            <p style={{ color: "#aaa", fontSize: "14px", marginTop: "10px" }}>
              {search.length > 2 ? "Searching..." : "Type at least 3 characters"}
            </p>
          )}
        </div>

        <button onClick={onClose} className="close-btn">
          Close
        </button>
      </div>
    </div>
  );
};

export default LocationModal;
