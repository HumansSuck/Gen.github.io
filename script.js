const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}

window.addEventListener("load", () => {
    setTimeout(() => {
      let preloader = document.getElementById("preloader");
      preloader.classList.add("fade-out");

      setTimeout(() => {
        preloader.style.display = "none";
      }, 580); 
    }, 900);
  });

function createPopup() {
    const oldPopup = document.getElementById("popup");
    if (oldPopup) oldPopup.remove();
  
    const popup = document.createElement("div");
    popup.id = "popup";
    popup.className = "popup";
    popup.innerHTML = `
      <div class="popup-content">
        <span id="closePopup" class="closep" style="color:black; cursor:pointer;">
          <i class="far fa-times"></i>
        </span>
        <h2 id="popupTitle"></h2>
        <p id="popupText"></p>
        <img id="popupImg" src="" alt="" style="max-width:100%; border-radius:10px;">
      </div>
    `;
    document.body.appendChild(popup);
  
    const closeBtn = popup.querySelector("#closePopup");
    closeBtn.onclick = () => popup.remove();
  
    window.onclick = (e) => { if (e.target === popup) popup.remove(); };
  
    return popup;
  }
  
  function openPopup(title, text, img) {
    const popup = createPopup();
    popup.style.display = "flex";
  
    popup.querySelector("#popupTitle").innerText = title;
    popup.querySelector("#popupText").innerText = text;
    popup.querySelector("#popupImg").src = img;
  }
  
  const btn1 = document.getElementById("infoBtn1");
  if (btn1) btn1.addEventListener("click", () => {
    openPopup("Wait a min!", "You become the size of a spider.", "img/catch1.jpg");
  });
  
  const btn2 = document.getElementById("infoBtn2");
  if (btn2) btn2.addEventListener("click", () => {
    openPopup("Surprise?", "You can only be invisible for 5 minutes per day.", "img/catch2.png");
  });
  
  const btn3 = document.getElementById("infoBtn3");
  if (btn3) btn3.addEventListener("click", () => {
    openPopup("Wait a min?", "You can only use your powers on a Tuesday morning", "img/catch3.png");
  });
  
  const btn4 = document.getElementById("infoBtn4");
  if (btn4) btn4.addEventListener("click", () => {
    openPopup("Surprise?", "All your thoughts can be heard loudly", "img/catch4.png");
  });


function getProductDetails(productId) {
    let products = {
        'product1': {
            id: 'product1',
            name: 'Spidey Powers',
            price: 1000,
            image: 'img/pro.jpg'
        },
        'product2': {
            id: 'product2',
            name: 'Invisibility',
            price: 1500,
            image: 'img/pro2.jpg'
        },
        'product3': {
            id: 'product3',
            name: 'Telekenisis',
            price: 2000,
            image: 'img/pro3.png'
        },
        'product4': {
            id: 'product4',
            name: 'Telepathy',
            price: 1000,
            image: 'img/pro4.png'
        },
    };
    return products[productId];
}

function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let product = getProductDetails(productId);
    let quantityInput = document.getElementById('quantity-' + productId).value;
    let quantity = Math.max(1, parseInt(quantityInput));
    product.quantity = quantity;

    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(product.name + ' added to cart!');
}

function displayCartItems() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let tbody = document.querySelector("tbody");
    tbody.innerHTML = '';

    cart.forEach((item, index) => {
        let row = `
            <tr>
                <td><a href="#" onclick="removeFromCart(${index})"><i class="far fa-times-circle"></i></a></td>
                <td><img src="${item.image}" alt="" width="50px"></td>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
                <td><input type="number" min="1" value="${item.quantity}" onchange="updateQuantity(${index}, this.value)"></td>
                <td>₹${(item.price * item.quantity).toFixed(2)}</td>
            </tr>`;
        tbody.innerHTML += row;
    });

    updateTotal();
}


function updateTotal() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById('total-price').textContent = 'Total: ₹' + total.toFixed(2);
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
}

function updateQuantity(index, newQuantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity = newQuantity;
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
}

window.onload = displayCartItems;

function checkout() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cart.length === 0) {
        alert("Your cart is empty. Please add items to the cart before proceeding to checkout.");
        return; 
    }

    alert("Thank you for your purchase you are being redirected to checkout page");
    window.location.href = 'checkout.html';  
}

function applyCoupon() {
    let coupon = document.getElementById('coupon').value;
    let total = JSON.parse(localStorage.getItem('cart')).reduce((sum, item) => sum + item.price * item.quantity, 0);

    let discount = 0;
    if (coupon === 'SAVE10') {
        discount = total * 0.10; 
    } else {
        alert("Invalid coupon code!");
        return;
    }

    let newTotal = total - discount;
    localStorage.setItem('totalPrice', newTotal);  
    document.getElementById('total-price').textContent = 'Total: ₹' + newTotal.toFixed(2);
}

function confirmOrder(event) {
    event.preventDefault(); 

    let buyerName = document.getElementById('buyer-name').value;
    let buyerPhone = document.getElementById('buyer-phone').value.trim();
    let paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

   
    if (!/^\d{10}$/.test(buyerPhone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    if (!buyerName || !buyerPhone) {
        alert("Please enter your name and phone number.");
        return;
    }

    if (paymentMethod === 'UPI') {
        let upiId = document.getElementById('upi-id').value;
        if (!upiId) {
            alert("Please enter your UPI ID.");
            return;
        }
    }

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    let totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    let orderDetails = {
        buyerName: buyerName,
        buyerPhone: buyerPhone,
        cartItems: JSON.stringify(cart),
        totalPrice: totalPrice,
        paymentMethod: paymentMethod
    };

    console.log("Order details: ", orderDetails); 

   
    fetch('https://script.google.com/macros/s/AKfycbzh0MpCdm13bHEC-GColnRfoKrbXUuIUxm6ebSAPtKhgz-wM8SiiWvBvf3_Is9sHtC3/exec', {
        method: 'POST',
        body: new URLSearchParams(orderDetails)
    })
    .then(response => response.text())
    .then(data => {
        console.log("Response: ", data);
        alert("Order confirmed! " + data);
        localStorage.removeItem('cart');
        window.location.href = 'index.html';
    })
    .catch(error => {
        console.error('Error:', error); 
        alert("Failed to place order. Please try again later.");
    });


}




