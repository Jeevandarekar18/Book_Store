// function toggleMenu() {
//   document.getElementById("navLinks").classList.toggle("active");
// }



function toggleMenu(){

document.getElementById(
"navLinks"

).classList.toggle("active");

}




function addToCart(title, author, price, image){

    // CREATE PRODUCT OBJECT

    const product = {

        title: title,
        author: author,
        price: price,
        image: image,
        quantity: 1

    };

    // GET OLD CART

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    // PUSH NEW PRODUCT

    cart.push(product);

    // SAVE AGAIN

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    // GO TO CART PAGE

    window.location.href = "cart.html";

}

function subscribeNewsletter(){

    let email =
    document.getElementById(
    "newsletterEmail"
    ).value;

    // CHECK EMPTY

    if(email === ""){

        alert("Please enter email");

        return;

    }

    // EMAIL VALIDATION

    if(!email.includes("@")){

        alert("Invalid email address");

        return;

    }

    // SAVE EMAIL

    localStorage.setItem(
        "subscriberEmail",
        email
    );

    // SUCCESS PROMPT

    alert("Subscribed Successfully ✅");

    // CLEAR INPUT

    document.getElementById(
    "newsletterEmail"
    ).value = "";

}




