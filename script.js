// ===============================
// AIDEN'S BAKERY V2
// ===============================

let cart = [];

const DELIVERY_FEE = 5.00;
const DELIVERY_MINIMUM = 15.00;

// -------------------------------
// ADD ITEM
// -------------------------------

function addItem(name, price) {

    const item = cart.find(i => i.name === name);

    if (item) {
        item.qty++;
    } else {
        cart.push({
            name,
            price,
            qty: 1
        });
    }

    renderCart();

    alert(name + " added to cart!");
}

// -------------------------------
// RENDER CART
// -------------------------------

function renderCart() {

    const cartDiv = document.getElementById("cart-items");
    const totalDiv = document.getElementById("total");

    cartDiv.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        const itemTotal = item.price * item.qty;

        total += itemTotal;

        cartDiv.innerHTML += `

        <div class="cart-item">

            <div>

                <strong>${item.name}</strong><br>

                $${item.price.toFixed(2)}

            </div>

            <div>

                <button onclick="decreaseQty(${index})">−</button>

                ${item.qty}

                <button onclick="increaseQty(${index})">+</button>

            </div>

            <div>

                $${itemTotal.toFixed(2)}

            </div>

            <button class="remove-btn"
            onclick="removeItem(${index})">

            X

            </button>

        </div>

        `;

    });

    totalDiv.innerHTML =
    "Subtotal: $" + total.toFixed(2);

}

// -------------------------------
// QUANTITY
// -------------------------------

function increaseQty(index){

    cart[index].qty++;

    renderCart();

}

function decreaseQty(index){

    if(cart[index].qty>1){

        cart[index].qty--;

    }

    else{

        cart.splice(index,1);

    }

    renderCart();

}

// -------------------------------
// REMOVE
// -------------------------------

function removeItem(index){

    cart.splice(index,1);

    renderCart();

}

// -------------------------------
// CHECKOUT
// -------------------------------

function checkout(){

    if(cart.length===0){

        alert("Your cart is empty.");

        return;

    }

    let method = prompt(

`Type:

Pickup

or

Delivery`

    );

    if(!method) return;

    method = method.toLowerCase();

    let subtotal = 0;

    cart.forEach(item=>{

        subtotal += item.price * item.qty;

    });

    let total = subtotal;

    let city = "";

    if(method==="delivery"){

        city = prompt(
"Enter your city:\n\nOxford\nLake Orion\nClarkston"
);

        if(!city) return;

        city = city.toLowerCase();

        if(
        city !=="oxford" &&
        city !=="lake orion" &&
        city !=="clarkston"
        ){

            alert(
"Sorry, we currently only deliver to Oxford, Lake Orion, and Clarkston."
);

            return;

        }

        if(subtotal < DELIVERY_MINIMUM){

            alert(
"Delivery requires a minimum order of $" +
DELIVERY_MINIMUM.toFixed(2)
);

            return;

        }

        total += DELIVERY_FEE;

    }

    let summary = "";

    cart.forEach(item=>{

        summary +=

item.name +

" x"+item.qty +

"\n";

    });

    alert(

"Order Summary\n\n"+

summary+

"\nSubtotal: $"+subtotal.toFixed(2)+

(method==="delivery"

? "\nDelivery Fee: $"+DELIVERY_FEE.toFixed(2)

:"")+

"\n\nTotal: $"+total.toFixed(2)

    );

    window.open(
"https://forms.gle/ndLucZAMYRnbgWgy9",
"_blank"
);

}