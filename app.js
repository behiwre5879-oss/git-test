const Shoppingcardcount = document.getElementById("Shoppingcardcount");
const menuButton = document.getElementById("menuButton");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartCount = document.getElementById("cartCount");
const product = document.getElementById("product");
const categories = document.getElementById("categories");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
let ShoppingCart = [];
let allProducts = [];
let currentUser = null;
cartTotal.className =
  "text-xl text-center font-bold text-blue-700 bg-purple-50 rounded-xl p-4 mt-4 border border-purple-100";

const logindiv = document.createElement("div");
const Logindiv = document.getElementById("logindiv");

const title = document.createElement("h2");
title.textContent = "Welcome Back ✨";
title.className = "text-2xl font-bold text-gray-800 text-center mb-2";

const username = document.createElement("input");
username.type = "text";
username.id = "text";
username.placeholder = "username";
username.className =
  "border border-gray-300 rounded-lg p-3 outline-none focus:border-purple-500";

const password = document.createElement("input");
password.type = "password";
password.id = "password";
password.placeholder = "password";
password.className =
  "border border-gray-300 rounded-lg p-3 outline-none focus:border-purple-500";

const button = document.createElement("button");
button.textContent = "Sign In ";
button.className =
  "bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-500 cursor-pointer";
logindiv.className =
  "flex flex-col gap-4 bg-white p-10 rounded-2xl shadow-lg w-[450px] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2";
logindiv.append(title, username, password, button);
document.body.append(logindiv);

menuButton.addEventListener("click", () => {
  categories.classList.toggle("hidden");

  if (!categories.classList.contains("hidden")) {
    categories.classList.add("flex");
  }
});

closeCart.addEventListener("click", () => {
  cartPanel.classList.add("translate-x-full");
});

Shoppingcardcount.addEventListener("click", () => {
  cartPanel.classList.remove("translate-x-full");
});

button.addEventListener("click", async () => {
  if (password.value != "" && username.value != "") {
const usersResponse = await fetch(
  "https://fake.jsonmockapi.com/users?length=10"
);
const users = await usersResponse.json();
console.log(users)

const user = users.find((item) => {
  return (
    item.username === username.value &&
    item.password === password.value
       

  );
});

   console.log(user);
    if (user){
    logindiv.classList.add("hidden");
    currentUser = user
    
    let getCartData = localStorage.getItem(
        `ShoppingCart_${currentUser.id}`
    )
    ShoppingCart = JSON.parse(getCartData) || [];
    console.log("Current user ID:", currentUser.id);
    console.log("Loaded cart:", ShoppingCart);
    updateCart();

    const response = await fetch("./products.json");
    const res = await response.json();

    allProducts = res.products;

    const categoryList = [...new Set(allProducts.map((item) => item.category))];
    categories.innerHTML = "";

    categoryList.map((category) => {
      categories.innerHTML += `
    <button
      onclick="showCategory('${category}')"
      class="bg-purple-50 text-stone-600 px-4 py-2 rounded-xl hover:bg-purple-100 hover:text-purple-700 transition-colors cursor-pointer"   >
      ${category}
    </button>
  `;
    });

    showProducts(allProducts);
    }   else {
    alert("لطفاً نام کاربری و رمز عبور را وارد کنید.");
  }}})
    

    



function showProducts(products) {
  product.innerHTML = "";
  product.className =
    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6";

  products.map((item) => {
    const card = document.createElement("div");

    card.dataset.id = item.id;
    card.className =
      "h-[440px] overflow-hidden flex flex-col gap-3 rounded-2xl border border-blue-50 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg";

    card.innerHTML = `
      <img
        src="${item.thumbnail}"
        alt="${item.title}"
        class="h-48 w-full object-contain rounded-xl bg-blue-50/50 p-2 shrink-0"
      >

      <h2 class="text-base font-semibold leading-7 text-slate-800 line-clamp-2">
        ${item.title}
      </h2>

      <p class="text-sm text-gray-500 mb-4 line-clamp-3 overflow-hidden">
        ${item.description}
      </p>

      <p class="mt-auto text-xl font-bold text-blue-700">
        $${item.price}
      </p>
    `;
    let shoppingCartButton = document.createElement("button");
    shoppingCartButton.textContent = "افزودن به سبد خرید 🛒";
    shoppingCartButton.className =
      "w-full rounded-xl bg-blue-600 px-4 py-3 text-lg font-semibold text-white shadow-sm transition-all duration-300 hover:bg-blue-700 hover:shadow-md active:scale-95 cursor-pointer";
    card.append(shoppingCartButton);
    product.append(card);
  });
}
function showCategory(category) {
  categories.classList.add("hidden");

  const filteredProducts = allProducts.filter(
    (item) => item.category === category,
    // categories.classList.add("flex")
  );
  showProducts(filteredProducts);
}
product.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    const card = event.target.parentElement;
    const selectproduct = allProducts.find((item) => {
      return item.id == card.dataset.id;
    });

    const existingProduct = ShoppingCart.find((item) => {
      return item.id === selectproduct.id;
    });
    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      ShoppingCart.push({
        ...selectproduct,
        quantity: 1,
      });
    }
    updateCart();
  }
});
function updateCart() {
  cartItems.innerHTML = "";

  ShoppingCart.map((item) => {
    cartItems.className = "max-h-96 overflow-y-auto";
    cartItems.innerHTML += `
    <img
        src="${item.thumbnail}"
        alt="${item.title}"
        class="w-16 h-16 object-contain shrink-0"
      >
    <div>
    ${item.title}
    </div>
    <p>
    ${item.price}

    </p>
    </div class="flex items-center gap-3 mt-3">
  <button
    data-action="minus"
    data-id="${item.id}"
    class="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-200 bg-white text-lg font-semibold text-blue-600 transition hover:bg-blue-50 active:scale-95"
  >
    −
  </button>

  <span class="min-w-6 text-center text-sm font-semibold text-stone-700">
    ${item.quantity}
  </span>

  <button
    data-action="plus"
    data-id="${item.id}"
    class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-lg font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
  >
    +
  </button>
</>
    `;
  });
  const totalQuantity = ShoppingCart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
  cartCount.textContent = totalQuantity;

  if(currentUser){
    
  let ShoppingCartArrstr = JSON.stringify(ShoppingCart);
  localStorage.setItem(`ShoppingCart_${currentUser.id}`, ShoppingCartArrstr);

  }


  let totalPrice = ShoppingCart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
  cartTotal.textContent = totalPrice;
}

cartItems.addEventListener("click", (event) => {
  let button = event.target.closest("button");

  if (button == null) {
    return;
  }
  let action = button.dataset.action;
  let productId = button.dataset.id;


  let product = ShoppingCart.find((item) => {
    return item.id == Number(productId);
  });

  if (action === "plus") {
    product.quantity++;
  } else {
    product.quantity--;
  }
  if (product.quantity <= 0) {
    ShoppingCart = ShoppingCart.filter((item) => {
      return item.id !== Number(productId);
    });
  }
  if (product == undefined) {
    return;
  }

  updateCart();
});


updateCart();


checkoutButton.addEventListener("click", (e) => {
  if (ShoppingCart.length > 0) {
    window.location.href = `./checkout.html?userId=${currentUser.id}`;
  } else {
    alert = "سبد خرید شما خالی می باشد";
  }
});



