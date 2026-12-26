let cartCount = 0;

function addToCart() {

    cartCount++;

    document.querySelectorAll("#cart-count").forEach(function(cart) {
        cart.textContent = cartCount;
    });

    alert("Item added to your Elara shopping bag! 🛍");
}




function subscribe() {

    let email = document.querySelector(
        ".newsletter-box input"
    ).value;

    if (email === "") {

        alert("Please enter your email address.");

    } else {

        alert("Thank you for subscribing to Elara! ✨");

    }
}




function sendMessage(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    alert(
        "Thank you, " + name +
        "! Your message has been sent to Elara. ✨"
    );

}