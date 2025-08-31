import React, { useState } from "react";
// import "./SideMenu.css"; // custom styles

const menuData = {
  Breakfast: [
    { name: "Pancakes with Maple Syrup", price: "$12" },
    { name: "Omelette with Veggies", price: "$10" },
    { name: "French Toast", price: "$9" },
  ],
  Lunch: [
    { name: "Grilled Chicken Sandwich", price: "$15" },
    { name: "Caesar Salad", price: "$11" },
    { name: "Spaghetti Bolognese", price: "$18" },
  ],
  Dinner: [
    { name: "Roasted Lamb Rump", price: "$25" },
    { name: "Citrus Cured Salmon", price: "$22" },
    { name: "Pan Seared Sea Bass", price: "$28" },
  ],
  Beverages: [
    { name: "Fresh Lime Soda", price: "$5" },
    { name: "Cold Coffee", price: "$7" },
    { name: "Green Tea", price: "$6" },
  ],
  Desserts: [
    { name: "Stuffed Strawberry Cake", price: "$12" },
    { name: "Chocolate Lava Cake", price: "$14" },
    { name: "Cheesecake", price: "$13" },
  ],
  "For Any Special Occasions": [
    { name: "Chef’s Tasting Platter", price: "$40" },
    { name: "Wine Pairing Set", price: "$50" },
  ],
  Brunch: [
    { name: "Avocado Toast", price: "$12" },
    { name: "Eggs Benedict", price: "$14" },
    { name: "Smoothie Bowl", price: "$11" },
  ],
};

const SideMenu = ({ isOpen, onClose }) => {
  const [activeCategory, setActiveCategory] = useState("Breakfast");

  return (
    <>
      {/* Overlay background */}
      <div className={`overlay ${isOpen ? "show" : ""}`} onClick={onClose}></div>

      <div className={`side-menu ${isOpen ? "open" : ""}`}>
        <div className="side-header">
          <h2>Our Menu</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        {/* Category Tabs */}
        <div className="menu-categories">
          {Object.keys(menuData).map((category) => (
            <button
              key={category}
              className={`menu-tab ${activeCategory === category ? "active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Items */}
        <div className="menu-items">
          {menuData[activeCategory].map((item, index) => (
            <div className="menu-item" key={index}>
              <span className="dish-name">{item.name}</span>
              <span className="dish-price">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SideMenu;
