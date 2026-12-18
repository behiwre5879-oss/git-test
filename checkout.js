const params = new URLSearchParams (window.location.search);
const userId = params.get("userId");
let getCartData = localStorage.getItem(`ShoppingCart_${userId}`);
let ShoppingCart = JSON.parse(getCartData) || [];




const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const shoppingForm = document.getElementById("shoppingForm");


ShoppingCart.map((item) => {
  checkoutItems.innerHTML += `
    <div class="flex items-center gap-4 border-b border-slate-100 py-4">
      <img
        src="${item.thumbnail}"
        alt="${item.title}"
        class="h-16 w-16 shrink-0 rounded-lg object-contain"
      >

      <div class="flex-1">
        <h3 class="font-semibold text-slate-800">
          ${item.title}
        </h3>

        <p class="mt-1 text-sm text-slate-500">
          تعداد: ${item.quantity}
        </p>

        <p class="mt-1 font-bold text-blue-700">
          $${item.price * item.quantity}
        </p>
      </div>
    </div>
  `;
});

const totalPrice = ShoppingCart.reduce((total, item) => {
  return total + item.price * item.quantity;
}, 0);

checkoutTotal.textContent = totalPrice;

shoppingForm.addEventListener("submit" , (e) => {
e.preventDefault();
const formData = new FormData(shoppingForm);
const customerInfo = {
  name : formData.get("Fullname"),
  phone : formData.get("PhoneNumber"),
  ostan : formData.get("province"),
  city : formData.get("city"),
  codeposti : formData.get("postalCode"),
  address : formData.get("address")

}
if (ShoppingCart.length == 0){
  alert ("سبد خرید شما خالی است")
  return
}
if (
  !customerInfo.name ||
  !customerInfo.phone || !customerInfo.phone.startsWith("09") || customerInfo.phone.length != 11 ||
  !customerInfo.ostan ||
  !customerInfo.city ||
  !customerInfo.codeposti || customerInfo.codeposti.length != 10 ||
  !customerInfo.address
) {
  alert ("اطلاعات را کامل پر کنید")
  return
} else {
 alert ("سفارش شما با موفقیت ثبت شد")

 localStorage.removeItem(`ShoppingCart_${userId}`);
ShoppingCart = [];

checkoutItems.innerHTML = "";
checkoutTotal.textContent = "0";

shoppingForm.reset();
}

let order = {
  customer : customerInfo ,
  products : ShoppingCart ,
  totalPrice : totalPrice ,
}

});




