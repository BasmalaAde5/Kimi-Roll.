let cart = [];

const buttons = document.querySelectorAll(".add-cart");
const cartCount = document.getElementById("cart-count");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const item = {
            name: button.dataset.name,
            price: Number(button.dataset.price)
        };

        cart.push(item);

        cartCount.textContent = cart.length;

        alert(item.name + " added to cart ✅");

    });

});
