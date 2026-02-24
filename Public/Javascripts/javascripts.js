document.addEventListener('DOMContentLoaded', () => {
    const totalElement = document.getElementById('total');
    const placeOrderButton = document.getElementById('place-order');
    const paymentMethod = document.getElementById('payment-method');
    const cardDetails = document.getElementById('card-details');

    // Helper Function: Extract and clean price
    function getCleanPrice(priceElement) {
        const span = priceElement.querySelector('span');
        if (span) {
            span.remove(); // Remove any span and its content
        }
        return parseFloat(priceElement.textContent.trim().replace('R', '').replace(',', ''));
    }

    // Add Item to Cart Function
    window.handleAddToCart = function (event) {
        event.preventDefault();

        const button = event.target; 
        const productBox = button.closest('.box');
        const productName = productBox.querySelector('.product-name').textContent.trim();
        const priceElement = productBox.querySelector('.price');
        const productPrice = getCleanPrice(priceElement);
        const productImage = productBox.querySelector('img').src;

        addItemToCart(productName, productPrice, productImage);
    };

    function addItemToCart(name, price, imageSrc) {
        const cartItemsContainer = document.getElementById('cart-items');

        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');

        cartItem.innerHTML = `
            <img src="${imageSrc}" alt="${name}">
            <div class="details">
                <p>${name}</p>
                <p class="price">R${price}</p>
                <input type="number" class="quantity" value="1" min="1">
            </div>
            <button class="remove">Remove</button>
        `;

        // Add event listener to quantity input
        cartItem.querySelector('.quantity').addEventListener('input', updateCartTotal);

        // Add remove functionality
        cartItem.querySelector('.remove').addEventListener('click', () => {
            cartItem.remove();
            updateCartTotal();
        });

        cartItemsContainer.appendChild(cartItem);
        updateCartTotal();
    }
    function updateCartTotal() {
        const cartItems = document.querySelectorAll('.cart-item');
        let total = 0;

        cartItems.forEach(item => {
            const quantity = item.querySelector('.quantity')?.value || 1; // Default to 1 if no quantity input
            const price = parseFloat(item.querySelector('.price').textContent.replace('R', '').replace(',', ''));
            total += quantity * price;
        });

        totalElement.textContent = `Total: R${total.toFixed(2)}`;
    }
    paymentMethod.addEventListener('change', () => {
        cardDetails.style.display = paymentMethod.value === 'card' ? 'block' : 'none';
    });

    placeOrderButton.addEventListener('click', () => {
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const address = document.getElementById('address').value;
        const payment = paymentMethod.value;

        if (!name || !phone || !email || !address) {
            alert('Please fill out all required fields!');
            return;
        }

        alert(`Order placed successfully!\n\nDelivery to: ${address}\nPayment Method: ${payment}`);
    });
});

//------------------Shop page
const CurrentHomepage = document.getElementById('current_first');
const SecondPage  = document.getElementById('current_second');
const Lastpage = document.getElementById('current_last');
const previousBtn = document.getElementById('previous_btn');
const nextBtn = document.getElementById('next_btn');
const blankDiv = document.getElementById('blank');

let showCurrentHome = 1;
let showCurrentSecond = 0;
let showCurrentLast = 0;
let showPrevious= 0;
let showNext = 0;

function OnNextShowPage(){
 if(showCurrentHome == 1 && showCurrentSecond == 0 && showCurrentLast== 0 ){
    CurrentHomepage.style.display = 'none';
    SecondPage.style.display = 'block';
    Lastpage.style.display = 'none';
    previousBtn.style.display = 'block';
    nextBtn.style.display = 'block';
    blankDiv.style.display = 'none';
    showCurrentHome = 0;
    showCurrentSecond = 1;
    showCurrentLast = 0;

 }else if(showCurrentHome == 0 && showCurrentSecond == 1 && showCurrentLast == 0){
    CurrentHomepage.style.display = 'none';
    SecondPage.style.display = 'none';
    Lastpage.style.display = 'block';
    previousBtn.style.display = 'block';
    nextBtn.style.display = 'none';
    blankDiv.style.display = 'none';
    showCurrentHome = 0;
    showCurrentSecond = 0;
    showCurrentLast = 1;
 }
}
function OnPreviousShowPage(){
    if(showCurrentHome == 0 && showCurrentSecond == 1 && showCurrentLast== 0 ){
        CurrentHomepage.style.display = 'block';
        SecondPage.style.display = 'none';
        Lastpage.style.display = 'none';
        previousBtn.style.display = 'none';
        nextBtn.style.display = 'block';
        blankDiv.style.display = 'block';
        showCurrentHome = 1;
        showCurrentSecond = 0;
        showCurrentLast = 0;
    
     }else if(showCurrentHome == 0 && showCurrentSecond == 0 && showCurrentLast == 1){
        CurrentHomepage.style.display = 'none';
        SecondPage.style.display = 'block';
        Lastpage.style.display = 'none';
        previousBtn.style.display = 'block';
        nextBtn.style.display = 'block';
        blankDiv.style.display = 'none';
        showCurrentHome = 0;
        showCurrentSecond = 1;
        showCurrentLast = 0;
     } 
}

// hidden section and restoring section code
// Function to hide all sections except the specified one
function displayOnly(sectionId) {
    const allSections = ['home', 'about', 'details-cont', 'products', 'review', 'shop', 'cart_aside'];
    allSections.forEach(id => {
      document.getElementById(id).style.display = id === sectionId ? 'block' : 'none';
    });
  }
  
  // Function to restore all sections and hide a specific one
  function restoreSections(hiddenSectionId) {
    const allSections = ['home', 'about', 'details-cont', 'products', 'review', 'shop'];
    allSections.forEach(id => {
      document.getElementById(id).style.display = 'block';
    });
    if (hiddenSectionId) {
      document.getElementById(hiddenSectionId).style.display = 'none';
    }
  }
  
  // Event listener for Shop button
  document.getElementById('shop_navbar').addEventListener('click', () => {
    displayOnly('shop');
  });
  
  // Event listener for Cart button
  document.getElementById('cart-icon').addEventListener('click', () => {
    displayOnly('cart_aside');
  });
  
  // Event listeners for restoring sections
  document.getElementById('home_navbar').addEventListener('click', () => {
    restoreSections('cart_aside');
    restoreSections('shop');
  });
  document.getElementById('about_navbar').addEventListener('click', () => {
    restoreSections('cart_aside');
    restoreSections('shop');
  });
  document.getElementById('review_navbar').addEventListener('click', () => {
    restoreSections('cart_aside');
    restoreSections('shop');
  });
  