let cart=JSON.parse(localStorage.getItem("cart"))||[];
let activeCategory = "all";
let searchQuery = "";
const products = [
    {
        id: 1,
        name: "wireless headphones",
        price: 199.99,
        image: "./assets/wireless headphons.jpg",
        category: "electronics",
        description: "noise-cancelling wireless headphones"
    },
    {
        id: 2,
        name: "wireless headphone2",
        price: 205.34,
        image: "./assets/wireless headphone2.jpg",
        category: "electronics",
        description: "noise-cancelling wireless headphones"
    },
    {
        id: 3,
        name: "car",
        price: 500.99,
        image: "./assets/car.jpg",
        category: "electronics",
        description: "this smart electronics car in used  avery human"
    },
    {
          id: 4,
        name: "car",
        price: 500.99,
        image: "./assets/car2.jpg",
        category: "electronics",
        description: "this smart  home electronics car in used avery human"
    },
    {
        id: 5,
        name: "camera2",
        price: 300.,
        image: "./assets/camera.jpg",
        category: "electronics",
        description: "professional video camera"
    },
    {
          id: 6,
        name: "smart watch2",
        price: 299.99,
        image: "./assets/smart watch2.jpg",
        category: "electronics",
        description: "fitness tracking smart watch2"
    },
    {
        id: 7,
        name: "4k camera",
        price: 799.99,
        image: "./assets/4k camera.jpg",
        category: "electronics",
        description: "professional 4k video camera"
    },
    {
        id: 8,
        name: "leather jacket2",
        price: 189.99,
        image: "./assets/leather jacket2.jpg",
        category: "fashion",
        description: "premium genuine leather jacket"
    },
    {
           id: 9,
        name: "leather jacket2",
        price: 300.99,
        image: "./assets/jacket.jpg",
        category: "fashion",
        description: "the body  leather jacket "
    },
    {
        id: 10,
        name: "sunglasses",
        price: 149.99,
        image: "./assets/sunglasses.jpg",
        category: "fashion",
        description: "UV protection polarized lenses"
    },
    {
        id: 11,
        name: "blender",
        price: 79.99,
        image: "./assets/blender.jpg",
        category: "home",
        description: "1500w professional blender" 
    },
    {
         id: 12,
        name: "blender2",
        price: 90.00,
        image: "./assets/blender2.jpg",
        category: "home",
        description: " smart 1500w professional blender"  
    },
    {
          id: 13,
        name: "blender3",
        price: 105.50,
        image: "./assets/blender3.jpg",
        category: "home",
        description: "  very smart 1500w professional blender"  
    },
    {
          id: 14,
        name: "sport shoes",
        price: 200.50,
        image: "./assets/sport shoes,jpg.jpg",
        category: "sport",
        description: "high- performance running shoes"
    },
    {
          id: 15,
        name: "sport shoes",
        price: 250.50,
        image: "./assets/sport shoes.jpg",
        category: "sport",
        description: " very high- performance running shoes"
    }
];
function initProducts(){
const container=document.getElementById("products-container");
products.forEach((product)=>{
 const productCard=document.createElement("div");
 productCard.className="product-card"
 productCard.innerHTML = `
 <img src="${product.image}" alt="${product.name}" class="product-image">
 <h2 class="product-title">${product.name}</h2>
 <p class="product-description">${product.description}</p>
 <p class="product-price">${product.price}</p>
 <button class="add-to-cart" onclick=addToCart(${product.id})>add to cart</button>
 `;
 container.appendChild(productCard)
})
}
function toggleCart(){
    document.getElementById("cart-sidebar").classList.toggle("active");
}
function saveCartToLocalstorage(){
    localStorage.setItem("cart",JSON.stringify(cart))
}
function addToCart(productId){
  const product=products.find((p)=>p.id===productId)
  const existingItem=cart.find((item)=>item.id===productId)

  if( existingItem){
    existingItem.quantity++;
  }else{
    cart.push({...product,quantity:1})
  }
  updateCartDisplay();
  saveCartToLocalstorage();
}

function updateCartDisplay(){
    const cartItems=document.getElementById("cart-items")
    const cartCount=document.getElementById("cart-count")
    const cartTotal=document.getElementById("cart-total")
    cartItems.innerHTML=""
    let total=0;
    cart.forEach((item)=>{
        total += item.price * item.quantity;
        const cartItem=document.createElement("div");
        cartItem.className="cart-item"
        cartItem.innerHTML=`
        <div style="display: flex; align-items: center;">
        <img src="${item.image}" alt="${item.name}">
        <div>
           <h3>${item.name}</h3>
           <p>${item.price} x ${item.quantity}</p>
        </div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})">x</button>
        `;
        cartItems.appendChild(cartItem);
    })
    cartCount.textContent=cart.reduce((sum,item)=> sum+item.quantity,0)
    cartTotal.textContent=total.toFixed(2)
}
function removeFromCart(productId){
    cart=cart.filter((item)=> item.id!== productId)
    updateCartDisplay()
    saveCartToLocalstorage()
}
document.addEventListener("DOMContentLoaded",()=>{
    initStore()
})
function showPaymentModal() {

    if (cart.length === 0) {
        return alert("Your cart is empty");
    }
    document.getElementById("payment-total").textContent = cart.reduce((sum, item) => sum + item.price * item.quantity,0) .toFixed(2);

    document.getElementById("payment-modal").style.display = "block";
}
function closePaymentModal(){
    document.getElementById("payment-modal").style. display="none";
    restPaymentUI()
}

function restPaymentUI() {
    document.getElementById("payment-form").style.display = "block";
    document.getElementById("payment-processing").style.display = "none";
    document.getElementById("payment-success").style.display = "none";
}

function processPayment(event) {
    event.preventDefault();

    document.getElementById("payment-form").style.display = "none";
    document.getElementById("payment-processing").style.display = "block";
    document.getElementById("payment-success").style.display = "none";

    setTimeout(() => {
        document.getElementById("payment-processing").style.display = "none";
        document.getElementById("payment-success").style.display = "block";

        setTimeout(() => {
            cart = [];
            localStorage.removeItem("cart");
            updateCartDisplay();
            closePaymentModal();
        }, 2000);

    }, 2000);
}
//filter and display product

function displayProducts() {
    const container = document.getElementById("products-container");
    container.innerHTML = "";

    const filterProducts = products.filter((product) => {
        const matchCategory =
            activeCategory === "all" ||
            product.category.toLowerCase() === activeCategory.toLowerCase();

        const matchSearch =
            product.name.toLowerCase().includes(searchQuery) ||
            (product.description || "").toLowerCase().includes(searchQuery);

        return matchCategory && matchSearch;
    });

    filterProducts.forEach((product) => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h2 class="product-title">${product.name}</h2>
            <p class="product-description">${product.description}</p>
            <p class="product-price">$${product.price}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        container.appendChild(productCard);
    });
}
function setupEventListener() {

    document.getElementById("search-input").addEventListener("input", (e) => {

        searchQuery = e.target.value.toLowerCase();

        displayProducts();
    });

    document.querySelectorAll(".category-btn").forEach((btn) => {

        btn.addEventListener("click", () => {

            document.querySelectorAll(".category-btn").forEach((b) => {
                b.classList.remove("active");
            });

            btn.classList.add("active");

            activeCategory = btn.dataset.category.toLowerCase();

            displayProducts();
        });
    });
}
   function filterProducts(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        const filteredProducts = products.filter(
            product => product.category === category
        );

        displayProducts(filteredProducts);
    }
}


function initStore() {
    displayProducts();
    setupEventListener();
    updateCartDisplay();
}
