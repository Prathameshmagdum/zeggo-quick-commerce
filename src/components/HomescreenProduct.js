

// // import React from "react";
// // export default function HomescreenProduct() {
// //   return <div>Products</div>;
// // }

// import React from "react";
// import "./HomescreenProduct.css"; // ✅ Import CSS
// import ProductCard from "./ProductCard";

// // 🟢 Flash Deal Products
// const flashDeals = [
//   { id: "f1", name: "Watermelon", price: "19", size: "1 Piece", image: "https://www.bbassets.com/media/uploads/p/l/40023482_9-fresho-watermelon-organically-grown.jpg" },
//   { id: "f2", name: "Cabbage", price: "5", size: "1 Piece", image: "https://www.bbassets.com/media/uploads/p/l/40023473_6-fresho-cabbage-organically-grown.jpg" },
//   { id: "f3", name: "Strawberry", price: "50", size: "1 Box", image: "https://www.bbassets.com/media/uploads/p/l/10000263_14-fresho-strawberry.jpg" },
//   { id: "f4", name: "Mango-safeda", price: "20", size: "1 Piece", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw_odsFRPEshnLTV01ajQjRUddUhflAph8Iw&s" },
//   { id: "f5", name: "cucumber", price: "15", size: "50 gm", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6H0XJG1Ba365BZbSpqnZEMblCpMzOqQBPdA&s" },
//   { id: "f6", name: "Watermelon", price: "19", size: "1 Piece", image: "https://www.bbassets.com/media/uploads/p/l/40023482_9-fresho-watermelon-organically-grown.jpg" },
//   { id: "f7", name: "Cabbage", price: "5", size: "1 Piece", image: "https://www.bbassets.com/media/uploads/p/l/40023473_6-fresho-cabbage-organically-grown.jpg" },
//   { id: "f8", name: "Strawberry", price: "50", size: "1 Box", image: "https://www.bbassets.com/media/uploads/p/l/10000263_14-fresho-strawberry.jpg" },
//   { id: "f9", name: "Mango-safeda", price: "20", size: "1 Piece", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw_odsFRPEshnLTV01ajQjRUddUhflAph8Iw&s" },
  
// ];

// // 🟢 Regular Product List
// const products = [
//   { id: "r1", name: "Beans French", size: "250 g", price: 24, mrp: 39, image: "https://cdn.zeptonow.com/production/ik-seo/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/af995afe-f423-4f9c-978c-2bc33ceae7df/Beans-French.jpeg" },
//   { id: "r2", name: "Curry Leaves", size: "50 g", price: 18, mrp: 26, image: "https://cdn.zeptonow.com/production/ik-seo/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/810cac37-ac79-4fb5-a295-1c2190795143/Curry-Leaves-Cleaned-without-roots.jpeg" },
//   { id: "r3", name: "Banana Robusta", size: "4 piece", price: 42, mrp: 54, image: "https://www.bigbasket.com/media/uploads/p/l/10000025_32-fresho-banana-robusta.jpg" },
//   { id: "r4", name: "Onion", size: "1 kg", price: 79, mrp: 103, image: "https://www.bigbasket.com/media/uploads/p/l/40050956_4-fresho-onion-organically-grown.jpg" },
//   { id: "r5", name: "Tomato", size: "1 kg", price: 18, mrp: 24, image: "https://www.bigbasket.com/media/uploads/p/m/40312601_2-fresho-tomato-local.jpg?tr=w-154,q-80" },
//   { id: "r6", name: "New Potato", size: "1 Piece", price: 18, mrp: 40, discount: 45, image: "https://www.bbassets.com/media/uploads/p/l/40048457_18-fresho-potato-new-crop.jpg" },
//   { id: "r7", name: "Cabbage", size: "1 Piece", price: 5, mrp: 39, discount: 87, image: "https://www.bbassets.com/media/uploads/p/l/40023473_6-fresho-cabbage-organically-grown.jpg" },
//   { id: "r8", name: "Arbi-Colocasia", size: "500 Gm", price: 19, mrp: 60, discount: 37, image: "https://www.bbassets.com/media/uploads/p/m/10000094_16-fresho-colocasia.jpg?tr=w-154,q-80" },
//   { id: "see_all", type: "see_all" },
// ];

// const dealsOfTheDay = [
//   { id: "d1", name: "Kinnaur Apple", size: "500 Gm", price: 85, mrp: 120, discount: "29%", image: "https://www.bbassets.com/media/uploads/p/l/40033821_12-fresho-apple-kinnaur.jpg" },
//   { id: "d2", name: "Ginger", size: "250 Gm", price: 18, mrp: 50, discount: "64%", image: "https://www.bbassets.com/media/uploads/p/m/10000119_19-fresho-ginger.jpg?tr=w-154,q-80" },
//   { id: "d3", name: "French Beans", size: "500 Gm", price: 35, mrp: 45, discount: "22%", image: "https://cdn.zeptonow.com/production/ik-seo/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/af995afe-f423-4f9c-978c-2bc33ceae7df/Beans-French.jpeg" },
// ];


// const everydayEssentials = [
//   { id: "e1", name: "Sprouts Moong", size: "1 Piece", price: 18, mrp: 40, discount: 55, image: "https://www.bigbasket.com/media/uploads/p/l/40292145_4-fresho-organic-sprouts-moong-green.jpg" },
//   { id: "e2", name: "French Beans", size: "500 Gm", price: 35, mrp: 45, discount: 22, image: "https://cdn.zeptonow.com/production/ik-seo/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/af995afe-f423-4f9c-978c-2bc33ceae7df/Beans-French.jpeg" },
//   { id: "e3", name: "Baby Potato", size: "1 Kg", price: 19, mrp: 60, discount: 68, image: "https://www.bbassets.com/media/uploads/p/l/10000316_17-fresho-baby-potato.jpg" },
// ];

// // const crispyCrunchyDeals = [
// //   { id: "i1", name: "New Potato", size: "1 Piece", price: 18, mrp: 40, discount: 45, image: "https://www.bbassets.com/media/uploads/p/l/40048457_18-fresho-potato-new-crop.jpg" },
// //   { id: "i2", name: "Cabbage", size: "1 Piece", price: 5, mrp: 39, discount: 87, image: "https://www.bbassets.com/media/uploads/p/l/40023473_6-fresho-cabbage-organically-grown.jpg" },
// //   { id: "i3", name: "Arbi-Colocasia", size: "500 Gm", price: 19, mrp: 60, discount: 37, image: "https://www.bbassets.com/media/uploads/p/m/10000094_16-fresho-colocasia.jpg?tr=w-154,q-80" },
// // ];

// const citrusProducts = [
//   { id: "t1", name: "Fresh Mosambi",size: "500 Gm",price: 30,mrp: 65,discount: 53,image: "https://m.media-amazon.com/images/I/71wmA-Mq5TL.jpg",},
//   {id: "t2",name: "Mandarin Orange",size: "500 Gm",price: 100,mrp: 228,discount: 56,image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7NxpEnBm61A-WMqbnYjei_B7gq5R0SYTSXw&s",},
//   {id: "t3",name: "Pomegranate",size: "500 Gm",price: 75,mrp: 110,discount: 31,image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2y9lJOkIvGjG_pY8F9YOxfPrO_j89MZ4hWw&s",},
// ];

// const purelyPickedProducts = [
//   {id: "p4", name: "Spinach",size: "250 Gm",price: 20, mrp: 74,discount: 73,image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzsM5LoBs4eVSLlqn8qldfJIQ_20r6wUVscQ&s",},
//   { id: "p5", name: "Mint Leaves",size: "100 Gm", price: 15,   mrp: 38, discount: 60, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQACaRKSpQvuXlpIA04dqRbWXB6CxxBtwy0lA&s",},
//   {  id: "p6", name: "Sarso Saag",size: "500 Gm", price: 40,mrp: 72,discount: 44,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg0XGk8WIg04nKOB4Ss-slhcdmTbOs4SyAsg&s",},
// ];

// export default function HomescreenProduct() {
//   return (
//     <div className="home-container">
//       {/* Flash Deal */}
//       <h2 className="section-title">Flash Deal: Lowest Price Guaranteed</h2>
//       <div className="horizontal-scroll">
//         {flashDeals.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       {/* Banner */}
//       <img
//         src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyfHvXtbzlKR6wF_CTOYjIThP7JdSz5PHX3Q&s"
//         alt="banner"
//         className="full-banner"
//       />

//       {/* Product Grid */}
//       <div className="product-grid">
//         {products.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       {/* Secondary Banner */}
//       <div className="promo-banner">
//         <div className="text">
//           <p className="discount">SAVE UPTO 65%</p>
//           <h3>FRESH AND FIT</h3>
//           <button className="order-btn">ORDER NOW</button>
//         </div>
//         <img
//           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkYXi3k5BEsmAHg2t4IOU0CnPPm7HpobQTQQ&s"
//           alt="promo"
//         />
//       </div>

//       {/* Deal of the Day */}
//       <h2 className="section-title">Deal Of The Day</h2>
//       <div className="horizontal-scroll">
//         {dealsOfTheDay.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       {/* Everyday Essentials */}
//       <h2 className="section-title">Everyday Essentials 🛒✨</h2>
//       <div className="horizontal-scroll">
//         {everydayEssentials.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       {/* Save More Banner */}
//       <div className="promo-banner reverse">
//         <div className="text">
//           <p className="discount">SAVE UPTO 65%</p>
//           <h3>ENDLESS DEALS WITH BEST QUALITY OVER HERE</h3>
//           <button className="order-btn">ORDER NOW</button>
//         </div>
//         <img
//           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRozjE6Nj7nlk90LJPMo6Bv4faObAashTYipoOICGxNr8RQ6q0HT-ADTGHJvKgG7Zupz6k&usqp=CAU"
//           alt="deal banner"
//         />
//       </div>

//       {/* Citrus Section */}
//       <div className="section-header">
//         <h2>Zesty Citrus Burst! 🍊</h2>
//         {/* Optional See All */}
//       </div>
//       <div className="horizontal-scroll">
//         {citrusProducts.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       {/* Coupon Banner */}
//       <div className="coupon-banner">
//         <p>Save Upto ₹75</p>
//       </div>

//       {/* Purely Picked */}
//       <div className="section-header">
//         <h2>Purely Picked</h2>
//         <button className="see-all-btn">See All →</button>
//       </div>
//       <div className="horizontal-scroll">
//         {purelyPickedProducts.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>
//     </div>
//   );
// }





//this code without api 
// import React from "react";
// import "./HomescreenProduct.css"; // ✅ Import CSS
// import ProductCard from "./ProductCard";
//  import CategoryPage from "../pages/CategoryScreen";
//  import CouponsSection from "./CouponsSection";

// const flashDeals = [
//   { id: "f1", name: "Watermelon", price: "19", size: "1 Piece", image: "/images/13479.jpg" },
//   { id: "f2", name: "Cabbage", price: "5", size: "1 Piece", image: "/images/organic-background-green-vegetarian-nutrition.jpg" },
//   { id: "f3", name: "Strawberry", price: "50", size: "1 Box", image: "/images/strawberry-berry-levitating-white-background.jpg" },
//   { id: "f4", name: "Mango-safeda", price: "20", size: "1 Piece", image: "/images/18965829.jpg" },
//   { id: "f5", name: "cucumber", price: "15", size: "50 gm", image: "/images/e2156051-01bd-4522-a1b2-8cb9c089a63d.jpg" },
//   { id: "f1", name: "Watermelon", price: "19", size: "1 Piece", image: "/images/13479.jpg" },
//   { id: "f2", name: "Cabbage", price: "5", size: "1 Piece", image: "/images/organic-background-green-vegetarian-nutrition.jpg" },
//   { id: "f3", name: "Strawberry", price: "50", size: "1 Box", image: "/images/strawberry-berry-levitating-white-background.jpg" },
//   { id: "f4", name: "Mango-safeda", price: "20", size: "1 Piece", image: "/images/18965829.jpg" },
//   { id: "f5", name: "cucumber", price: "15", size: "50 gm", image: "/images/e2156051-01bd-4522-a1b2-8cb9c089a63d.jpg" },
// ];

// // // 🟢 Regular Product List
// const products = [
//   { id: "r1", name: "Beans French", size: "250 g", price: 24, mrp: 39, image: "/images/mike-kenneally-8eJPcAuqIhY-unsplash.jpg" },
//   { id: "r2", name: "Curry Leaves", size: "50 g", price: 18, mrp: 26, image: "/images/flying-fresh-green-leaves-plum-tree-tea-isolated-white-background-leafage-levitation-concept-botanical-pattern-collage-close-up-copy-space.jpg" },
//   { id: "r3", name: "Banana Robusta", size: "4 piece", price: 42, mrp: 54, image: "/images/18965820.jpg" },
//   { id: "r4", name: "Onion", size: "1 kg", price: 79, mrp: 103, image: "/images/red-onion-whole-isolated-white.jpg" },
//   { id: "r5", name: "Tomato", size: "1 kg", price: 18, mrp: 24, image: "/images/fresh-red-tomatoes.jpg" },
//   { id: "r6", name: "New Potato", size: "1 Piece", price: 18, mrp: 40, discount: 45, image: "/images/cea9746f-90a6-4574-8e54-b5da1f088e2c.jpg" },
//   { id: "r7", name: "Cabbage", size: "1 Piece", price: 5, mrp: 39, discount: 87, image: "/images/organic-background-green-vegetarian-nutrition.jpg" },
//   { id: "r8", name: "Sweet Potato", size: "500 Gm", price: 19, mrp: 60, discount: 37, image: "/images/sweet-potatoes-with-growing-plants.jpg" },
//    { id: "r1", name: "Beans French", size: "250 g", price: 24, mrp: 39, image: "/images/mike-kenneally-8eJPcAuqIhY-unsplash.jpg" },
//   { id: "r2", name: "Curry Leaves", size: "50 g", price: 18, mrp: 26, image: "/images/flying-fresh-green-leaves-plum-tree-tea-isolated-white-background-leafage-levitation-concept-botanical-pattern-collage-close-up-copy-space.jpg" },
//   { id: "r3", name: "Banana Robusta", size: "4 piece", price: 42, mrp: 54, image: "/images/18965820.jpg" },
//   { id: "r4", name: "Onion", size: "1 kg", price: 79, mrp: 103, image: "/images/red-onion-whole-isolated-white.jpg" },
//   { id: "r5", name: "Tomato", size: "1 kg", price: 18, mrp: 24, image: "/images/fresh-red-tomatoes.jpg" },
//   { id: "see_all", type: "see_all" },
// ];

// const dealsOfTheDay = [
//   { id: "d1", name: "Kinnaur Apple", size: "500 Gm", price: 85, mrp: 120, discount: "29%", image: "/images/fresh-apples-leaves-board-dark-surface.jpg" },
//   { id: "d2", name: "Ginger", size: "250 Gm", price: 18, mrp: 50, discount: "64%", image: "/images/j-m-trGaaSlz6d0-unsplash.jpg" },
//   { id: "d3", name: "French Beans", size: "500 Gm", price: 35, mrp: 45, discount: "22%", image: "/images/mike-kenneally-8eJPcAuqIhY-unsplash.jpg" },
//    { id: "d1", name: "Kinnaur Apple", size: "500 Gm", price: 85, mrp: 120, discount: "29%", image: "/images/fresh-apples-leaves-board-dark-surface.jpg" },
//   { id: "d2", name: "Ginger", size: "250 Gm", price: 18, mrp: 50, discount: "64%", image: "/images/j-m-trGaaSlz6d0-unsplash.jpg" },
//   { id: "d3", name: "French Beans", size: "500 Gm", price: 35, mrp: 45, discount: "22%", image: "/images/mike-kenneally-8eJPcAuqIhY-unsplash.jpg" },
//    { id: "d1", name: "Kinnaur Apple", size: "500 Gm", price: 85, mrp: 120, discount: "29%", image: "/images/fresh-apples-leaves-board-dark-surface.jpg" },
//   { id: "d2", name: "Ginger", size: "250 Gm", price: 18, mrp: 50, discount: "64%", image: "/images/j-m-trGaaSlz6d0-unsplash.jpg" },
//   { id: "d3", name: "French Beans", size: "500 Gm", price: 35, mrp: 45, discount: "22%", image: "/images/mike-kenneally-8eJPcAuqIhY-unsplash.jpg" },
// ];


// const everydayEssentials = [
//   { id: "e1", name: "Sprouts Moong", size: "1 Piece", price: 18, mrp: 40, discount: 55, image: "" },
//   { id: "e2", name: "French Beans", size: "500 Gm", price: 35, mrp: 45, discount: 22, image: "/images/mike-kenneally-8eJPcAuqIhY-unsplash.jpg" },
//   { id: "e3", name: "Baby Potato", size: "1 Kg", price: 19, mrp: 60, discount: 68, image: "/images/cea9746f-90a6-4574-8e54-b5da1f088e2c.jpg" },
//    { id: "e1", name: "Sprouts Moong", size: "1 Piece", price: 18, mrp: 40, discount: 55, image: "" },
//   { id: "e2", name: "French Beans", size: "500 Gm", price: 35, mrp: 45, discount: 22, image: "/images/mike-kenneally-8eJPcAuqIhY-unsplash.jpg" },
//   { id: "e3", name: "Baby Potato", size: "1 Kg", price: 19, mrp: 60, discount: 68, image: "/images/cea9746f-90a6-4574-8e54-b5da1f088e2c.jpg" },
//    { id: "e1", name: "Sprouts Moong", size: "1 Piece", price: 18, mrp: 40, discount: 55, image: "" },
//   { id: "e2", name: "French Beans", size: "500 Gm", price: 35, mrp: 45, discount: 22, image: "/images/mike-kenneally-8eJPcAuqIhY-unsplash.jpg" },
//   { id: "e3", name: "Baby Potato", size: "1 Kg", price: 19, mrp: 60, discount: 68, image: "/images/cea9746f-90a6-4574-8e54-b5da1f088e2c.jpg" },
  
// ];

// const citrusProducts = [
//   { id: "t1", name: "Fresh Mosambi",size: "500 Gm",price: 30,mrp: 65,discount: 53,image: "/images/istockphoto-2180682203-2048x2048.jpg",},
//   {id: "t2",name: "Mandarin Orange",size: "500 Gm",price: 100,mrp: 228,discount: 56,image: "/images/eugene-golovesov-VEQu7a2yN6E-unsplash.jpg",},
//   {id: "t3",name: "Pomegranate",size: "500 Gm",price: 75,mrp: 110,discount: 31,image: "/images/arjun-kapoor-oqLnHkvny3U-unsplash.jpg",},
//    { id: "t1", name: "Fresh Mosambi",size: "500 Gm",price: 30,mrp: 65,discount: 53,image: "/images/istockphoto-2180682203-2048x2048.jpg",},
//   {id: "t2",name: "Mandarin Orange",size: "500 Gm",price: 100,mrp: 228,discount: 56,image: "/images/eugene-golovesov-VEQu7a2yN6E-unsplash.jpg",},
//   {id: "t3",name: "Pomegranate",size: "500 Gm",price: 75,mrp: 110,discount: 31,image: "/images/arjun-kapoor-oqLnHkvny3U-unsplash.jpg",},
//    { id: "t1", name: "Fresh Mosambi",size: "500 Gm",price: 30,mrp: 65,discount: 53,image: "/images/istockphoto-2180682203-2048x2048.jpg",},
//   {id: "t2",name: "Mandarin Orange",size: "500 Gm",price: 100,mrp: 228,discount: 56,image: "/images/eugene-golovesov-VEQu7a2yN6E-unsplash.jpg",},
//   {id: "t3",name: "Pomegranate",size: "500 Gm",price: 75,mrp: 110,discount: 31,image: "/images/arjun-kapoor-oqLnHkvny3U-unsplash.jpg",},

// ];

// const purelyPickedProducts = [
//   {id: "p4", name: "Spinach",size: "250 Gm",price: 20, mrp: 74,discount: 73,image: "/images/elianna-friedman-4jpNPu7IW8k-unsplash.jpg",},
//   { id: "p5", name: "Mint Leaves",size: "100 Gm", price: 15,   mrp: 38, discount: 60, image: "/images/gagan-varma-SVGw0YkqN4o-unsplash.jpg",},
//   {  id: "p6", name: "Sarso Saag",size: "500 Gm", price: 40,mrp: 72,discount: 44,  image: "/images/syed-muazzam-ali-taqi-zH6q33ncJ9U-unsplash.jpg",},
//   {id: "p4", name: "Spinach",size: "250 Gm",price: 20, mrp: 74,discount: 73,image: "/images/elianna-friedman-4jpNPu7IW8k-unsplash.jpg",},
//   { id: "p5", name: "Mint Leaves",size: "100 Gm", price: 15,   mrp: 38, discount: 60, image: "/images/gagan-varma-SVGw0YkqN4o-unsplash.jpg",},
//   {  id: "p6", name: "Sarso Saag",size: "500 Gm", price: 40,mrp: 72,discount: 44,  image: "/images/syed-muazzam-ali-taqi-zH6q33ncJ9U-unsplash.jpg",},
//   {id: "p4", name: "Spinach",size: "250 Gm",price: 20, mrp: 74,discount: 73,image: "/images/elianna-friedman-4jpNPu7IW8k-unsplash.jpg",},
//   { id: "p5", name: "Mint Leaves",size: "100 Gm", price: 15,   mrp: 38, discount: 60, image: "/images/gagan-varma-SVGw0YkqN4o-unsplash.jpg",},
//   {  id: "p6", name: "Sarso Saag",size: "500 Gm", price: 40,mrp: 72,discount: 44,  image: "/images/syed-muazzam-ali-taqi-zH6q33ncJ9U-unsplash.jpg",},
// ];

// export default function HomescreenProduct() {
//   return (
//     <div className="home-container">
//       <h2 className="section-title">Flash Deal: Lowest Price Guaranteed</h2>
//       <div className="horizontal-scroll">
//         {flashDeals.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>
// {/* 
//       <img
//         src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyfHvXtbzlKR6wF_CTOYjIThP7JdSz5PHX3Q&s"
//         alt="banner"
//         className="full-banner"
//       /> */}

//      {/* CategoryPage */}
//          <CategoryPage /> 

//       <div className="product-grid">
//         {products.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       <div className="promo-banner">
//         <div className="text">
//           <p className="discount">SAVE UPTO 65%</p>
//           <h3>FRESH AND FIT</h3>
//           <button className="order-btn">ORDER NOW</button>
//         </div>
//         <img
//           src="/images/18965829.jpg"
//           alt="promo"
//         />
//       </div>

//       <h2 className="section-title">Deal Of The Day</h2>
//       <div className="horizontal-scroll">
//         {dealsOfTheDay.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       <h2 className="section-title">Everyday Essentials 🛒✨</h2>
//       <div className="horizontal-scroll">
//         {everydayEssentials.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       <div className="promo-banner reverse">
//         <div className="text">
//           <p className="discount">SAVE UPTO 65%</p>
//           <h3>ENDLESS DEALS WITH BEST QUALITY OVER HERE</h3>
//           <button className="order-btn">ORDER NOW</button>
//         </div>
//         <img
//           src="/images/arjun-kapoor-oqLnHkvny3U-unsplash.jpg"
//           alt="deal banner"
//         />
//       </div>

//       <div className="section-header">
//         <h2>Zesty Citrus Burst! 🍊</h2>
//       </div>
//       <div className="horizontal-scroll">
//         {citrusProducts.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       {/* <div className="coupon-banner">
//         <p>Save Upto ₹75</p>
//       </div> */}
//            {/* CouponsSection */}
//          <CouponsSection /> 

//       <div className="section-header">
//         <h2>Purely Picked</h2>
//         <button className="see-all-btn">See All →</button>
//       </div>
//       <div className="horizontal-scroll">
//         {purelyPickedProducts.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import "./HomescreenProduct.css";
// import ProductCard from "./ProductCard";
// import CategoryPage from "../pages/CategoryScreen";
// import CouponsSection from "./CouponsSection";

// export default function HomescreenProduct() {
//   const [flashDeals, setFlashDeals] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [dealsOfTheDay, setDealsOfTheDay] = useState([]);
//   const [everydayEssentials, setEverydayEssentials] = useState([]);
//   const [citrusProducts, setCitrusProducts] = useState([]);
//   const [purelyPickedProducts, setPurelyPickedProducts] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         const res = await fetch("/api/products");
//         if (!res.ok) throw new Error("Failed to fetch products");
//         const data = await res.json();

//         // Example filtering logic – adjust according to your API data
//         setFlashDeals(data.filter(p => p.tag === "flash-deal"));
//         setProducts(data.slice(0, 10)); // first 10 products
//         setDealsOfTheDay(data.filter(p => p.tag === "deal-of-the-day"));
//         setEverydayEssentials(data.filter(p => p.category === "essentials"));
//         setCitrusProducts(data.filter(p => p.category === "citrus"));
//         setPurelyPickedProducts(data.filter(p => p.category === "purely-picked"));
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   if (loading) return <p className="loading">Loading products...</p>;
//   if (error) return <p className="error">Error: {error}</p>;

//   return (
//     <div className="home-container">
//       <h2 className="section-title">Flash Deal: Lowest Price Guaranteed</h2>
//       <div className="horizontal-scroll">
//         {flashDeals.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       <CategoryPage />

//       <div className="product-grid">
//         {products.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       <div className="promo-banner">
//         <div className="text">
//           <p className="discount">SAVE UPTO 65%</p>
//           <h3>FRESH AND FIT</h3>
//           <button className="order-btn">ORDER NOW</button>
//         </div>
//         <img src="/images/18965829.jpg" alt="promo" />
//       </div>

//       <h2 className="section-title">Deal Of The Day</h2>
//       <div className="horizontal-scroll">
//         {dealsOfTheDay.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       <h2 className="section-title">Everyday Essentials 🛒✨</h2>
//       <div className="horizontal-scroll">
//         {everydayEssentials.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       <div className="promo-banner reverse">
//         <div className="text">
//           <p className="discount">SAVE UPTO 65%</p>
//           <h3>ENDLESS DEALS WITH BEST QUALITY OVER HERE</h3>
//           <button className="order-btn">ORDER NOW</button>
//         </div>
//         <img src="/images/arjun-kapoor-oqLnHkvny3U-unsplash.jpg" alt="deal banner" />
//       </div>

//       <div className="section-header">
//         <h2>Zesty Citrus Burst! 🍊</h2>
//       </div>
//       <div className="horizontal-scroll">
//         {citrusProducts.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>

//       <CouponsSection />

//       <div className="section-header">
//         <h2>Purely Picked</h2>
//         <button className="see-all-btn">See All →</button>
//       </div>
//       <div className="horizontal-scroll">
//         {purelyPickedProducts.map((item) => (
//           <ProductCard key={item.id} product={item} />
//         ))}
//       </div>
//     </div>
//   );
// }
 

import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import CategoryPage from "../pages/CategoryScreen";
import CouponsSection from "./CouponsSection";
import BASE_URL from "../config";

export default function HomescreenProduct() {
  const [flashDeals, setFlashDeals] = useState([]);
  const [products, setProducts] = useState([]);
  const [dealsOfTheDay, setDealsOfTheDay] = useState([]);
  const [everydayEssentials, setEverydayEssentials] = useState([]);
  const [citrusProducts, setCitrusProducts] = useState([]);
  const [purelyPickedProducts, setPurelyPickedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${BASE_URL}/api/products`); // ✅ now using base URL
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();

        setFlashDeals(data.filter(p => p.tag === "flash-deal"));
        setProducts(data.slice(0, 10));
        setDealsOfTheDay(data.filter(p => p.tag === "deal-of-the-day"));
        setEverydayEssentials(data.filter(p => p.category === "essentials"));
        setCitrusProducts(data.filter(p => p.category === "citrus"));
        setPurelyPickedProducts(data.filter(p => p.category === "purely-picked"));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="loading">Loading products...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div className="home-container">
      <h2 className="section-title">Flash Deal: Lowest Price Guaranteed</h2>
      <div className="horizontal-scroll">
        {flashDeals.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

      <CategoryPage />

      <div className="product-grid">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

      <div className="promo-banner">
        <div className="text">
          <p className="discount">SAVE UPTO 65%</p>
          <h3>FRESH AND FIT</h3>
          <button className="order-btn">ORDER NOW</button>
        </div>
        <img src="/images/18965829.jpg" alt="promo" />
      </div>

      <h2 className="section-title">Deal Of The Day</h2>
      <div className="horizontal-scroll">
        {dealsOfTheDay.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

      <h2 className="section-title">Everyday Essentials 🛒✨</h2>
      <div className="horizontal-scroll">
        {everydayEssentials.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

      <div className="promo-banner reverse">
        <div className="text">
          <p className="discount">SAVE UPTO 65%</p>
          <h3>ENDLESS DEALS WITH BEST QUALITY OVER HERE</h3>
          <button className="order-btn">ORDER NOW</button>
        </div>
        <img src="/images/arjun-kapoor-oqLnHkvny3U-unsplash.jpg" alt="deal banner" />
      </div>

      <div className="section-header">
        <h2>Zesty Citrus Burst! 🍊</h2>
      </div>
      <div className="horizontal-scroll">
        {citrusProducts.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

      <CouponsSection />

      <div className="section-header">
        <h2>Purely Picked</h2>
        <button className="see-all-btn">See All →</button>
      </div>
      <div className="horizontal-scroll">
        {purelyPickedProducts.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}
