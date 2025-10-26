document.addEventListener("DOMContentLoaded", () => {
  const role = localStorage.getItem("role") || "consumer"; // or set during login
  document.getElementById("user-role").textContent = role.charAt(0).toUpperCase() + role.slice(1);

  // Role-specific options
  if (role === "farmer") {
    document.getElementById("manageProducts").style.display = "block";
  } else {
    document.getElementById("manageProducts").style.display = "none";
  }

  if (role === "vendor") {
    document.getElementById("biddingOption").style.display = "block";
  } else {
    document.getElementById("biddingOption").style.display = "none";
  }

  // Load sample products
  const sampleProducts = [
    { name: "Green Pumpkin", price: 117, image: "images/farmer.jpg" },
    { name: "Bitter Gourd", price: 176, image: "images/background.jpg" },
  ];

  const productContainer = document.getElementById("popularProducts");
  sampleProducts.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Rs ${p.price}</p>
      <button>Add to Cart</button>
    `;
    productContainer.appendChild(card);
  });

  // Farmer can add products
  const addBtn = document.getElementById("manageProducts");
  const modal = document.getElementById("productModal");

  addBtn.addEventListener("click", () => {
    modal.style.display = "block";
  });
});
