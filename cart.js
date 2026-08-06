let cart = JSON.parse(localStorage.getItem("cart")) || [];


function addToCart(name, price){

    cart.push({
        name:name,
        price:price
    });


    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " Added to Cart!");

}



function showCart(){

    let cartItems = document.getElementById("cart-items");

    let total = 0;


    if(cartItems){

        cartItems.innerHTML="";


        cart.forEach(function(item){


            cartItems.innerHTML += `

<div class="cart-item">

<div class="cart-image">
<img src="images/laptop.png" alt="${item.name}">
</div>

<div class="cart-info">

<h3>${item.name}</h3>

<p class="price">₹${item.price}</p>

<div class="qty-box">

<button>-</button>

<span>1</span>

<button>+</button>

</div>

<button class="remove-btn">
🗑 Remove
</button>

</div>

</div>

`;


            total = total + Number(item.price);


        });


        document.getElementById("total").innerHTML = total;


        if(document.getElementById("final-total")){

        document.getElementById("final-total").innerHTML = total;

        }


    }

}



function checkout(){

    window.location.href="checkout.html";

}



showCart();