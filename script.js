var hamburger = document.querySelector(".hamburger");
var mobileMenu = document.querySelector("#mobileMenu");
var cart = document.querySelector("#cart");
var cartBtn = document.querySelector("#cartBtn");
var closeCart = document.querySelector("#closeCart");
var cartItems = document.querySelector("#cartItems");
var total = document.querySelector("#total");
var cartCount = document.querySelector("#cartCount");
var signBtn = document.querySelector("#signBtn");
var signInBox = document.querySelector("#signInBox");
var closeSignIn = document.querySelector("#closeSignIn");
var signInForm = document.querySelector("#signInForm");

var items = JSON.parse(localStorage.getItem("ecoCart")) || [];

var products = [
  { name: "Essential Tee", price: 24.99, cat: "tshirts", colours: ["Black", "White", "Grey"], image: "images/Essential Tee.jpg" },
  { name: "Oversized Signature Tee", price: 29.99, cat: "tshirts", colours: ["Black", "Sand", "Forest Green"], image: "images/Oversized Signature Tee.jpg" },
  { name: "Classic Pullover Hoodie", price: 54.99, cat: "hoodies", colours: ["Black", "Grey", "Navy"], image: "images/Classic Pullover Hoodie.jpg" },
  { name: "Heritage Polo Shirt", price: 34.99, cat: "other", colours: ["White", "Navy", "Sage"], image: "images/Heritage Polo Shirt.jpg" },
  { name: "Urban Cargo Trousers", price: 59.99, cat: "trousers", colours: ["Black", "Khaki", "Olive"], image: "images/Urban Cargo Trousers.jpg" },
  { name: "Core Jeans", price: 64.99, cat: "trousers", colours: ["Blue", "Black", "Grey"], image: "images/Core Jeans.jpg" },
  { name: "Everyday Joggers", price: 44.99, cat: "trousers", colours: ["Black", "Grey", "Cream"], image: "images/Everyday Joggers.jpg" },
  { name: "Summer Chino Shorts", price: 39.99, cat: "other", colours: ["Beige", "Black", "Khaki"], image: "images/Summer Chino Shorts.jpg" }
];

var activeCat = "all";

function getColour(colour) {
  if (colour === "Black") return "#111111";
  if (colour === "White") return "#ffffff";
  if (colour === "Grey") return "#999999";
  if (colour === "Sand") return "#d6c2a1";
  if (colour === "Forest Green") return "#1f5c3b";
  if (colour === "Navy") return "#1b2f5b";
  if (colour === "Sage") return "#9caf88";
  if (colour === "Khaki") return "#b6a46f";
  if (colour === "Olive") return "#6b7b3e";
  if (colour === "Blue") return "#3d6fb6";
  if (colour === "Cream") return "#f4ead2";
  if (colour === "Beige") return "#d8c7a3";
  return "#42d79f";
}

hamburger.onclick = function () {
  mobileMenu.classList.toggle("open");
};

cartBtn.onclick = function () {
  cart.classList.add("open");
};

closeCart.onclick = function () {
  cart.classList.remove("open");
};

signBtn.onclick = function () {
  signInBox.classList.add("open");
};

closeSignIn.onclick = function () {
  signInBox.classList.remove("open");
};

signInForm.onsubmit = function (event) {
  event.preventDefault();
  document.querySelector("#signInMsg").textContent = "You have signed in successfully.";
  signInForm.reset();
};

function updateCart() {
  var sum = 0;
  var output = "";

  for (var i = 0; i < items.length; i++) {
    sum = sum + items[i].price;

    output += "<div class='cart-row'>";
    output += "<span>" + items[i].name + "</span><br>";
    output += "<b>&pound;" + items[i].price.toFixed(2) + "</b><br>";
    output += "<button onclick='removeItem(" + i + ")'>Remove</button>";
    output += "</div>";
  }

  if (items.length === 0) {
    output = "<p>Your cart is empty.</p>";
  }

  cartItems.innerHTML = output;
  total.innerHTML = "Total: &pound;" + sum.toFixed(2);
  cartCount.textContent = items.length;
  localStorage.setItem("ecoCart", JSON.stringify(items));
}

function removeItem(number) {
  items.splice(number, 1);
  updateCart();
}

function addCartButtons() {
  var buttons = document.querySelectorAll(".add");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].onclick = function () {
      var name = this.getAttribute("data-name");
      var price = Number(this.getAttribute("data-price"));

      items.push({ name: name, price: price });
      updateCart();
      cart.classList.add("open");
    };
  }
}

function renderProducts() {
  var grid = document.querySelector("#productGrid");

  if (!grid) {
    return;
  }

  var search = document.querySelector("#searchInput").value.toLowerCase();
  var sort = document.querySelector("#sortProducts").value;
  var list = [];

  for (var i = 0; i < products.length; i++) {
    list.push(products[i]);
  }

  if (activeCat !== "all") {
    list = list.filter(function (product) {
      return product.cat === activeCat;
    });
  }

  if (search !== "") {
    list = list.filter(function (product) {
      return product.name.toLowerCase().includes(search);
    });
  }

  if (sort === "low") {
    list.sort(function (a, b) {
      return a.price - b.price;
    });
  }

  if (sort === "high") {
    list.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  if (sort === "az") {
    list.sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  }

  var output = "";

  for (var j = 0; j < list.length; j++) {
    output += "<article class='shop-card'>";
    output += "<div class='image-box'>";
    output += "<img class='product-img' src='" + list[j].image + "' alt='" + list[j].name + "'>";
    output += "</div>";
    output += "<div class='shop-info'>";
    output += "<h2>" + list[j].name + "</h2>";
    output += "<p>&pound;" + list[j].price.toFixed(2) + "</p>";
    output += "<p><strong>Colours:</strong></p>";
    output += "<div class='colour-row'>";

    for (var k = 0; k < list[j].colours.length; k++) {
      output += "<span class='colour-dot' title='" + list[j].colours[k] + "' style='background:" + getColour(list[j].colours[k]) + "'></span>";
    }

    output += "</div>";
    output += "<p><strong>Sizes:</strong> XS, S, M, L, XL, XXL</p>";
    output += "<button class='add' data-name='" + list[j].name + "' data-price='" + list[j].price + "'>Add to Cart</button>";
    output += "</div>";
    output += "</article>";
  }

  grid.innerHTML = output;
  addCartButtons();
}

var categoryButtons = document.querySelectorAll(".category");

for (var i = 0; i < categoryButtons.length; i++) {
  categoryButtons[i].onclick = function () {
    for (var j = 0; j < categoryButtons.length; j++) {
      categoryButtons[j].classList.remove("active");
    }

    this.classList.add("active");
    activeCat = this.getAttribute("data-category");
    renderProducts();
  };
}

var sortBox = document.querySelector("#sortProducts");

if (sortBox) {
  sortBox.onchange = renderProducts;
}

var searchBox = document.querySelector("#searchInput");

if (searchBox) {
  searchBox.oninput = renderProducts;
}

var filterBtn = document.querySelector("#filterBtn");

if (filterBtn) {
  filterBtn.onclick = function () {
    document.querySelector("#filterPanel").classList.toggle("open");
  };
}

var contactForm = document.querySelector("#contactForm");

if (contactForm) {
  contactForm.onsubmit = function (event) {
    event.preventDefault();
    document.querySelector("#formMsg").textContent = "Thank you, your message has been sent.";
    contactForm.reset();
  };
}

updateCart();
addCartButtons();
renderProducts();