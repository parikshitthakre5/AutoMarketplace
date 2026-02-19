document.addEventListener('DOMContentLoaded', () => {
    // Update Cart Count
    updateCartCount();

    // Render featured cars if on homepage
    const featuredContainer = document.getElementById('featured-cars-container');
    if (featuredContainer && typeof cars !== 'undefined') {
        renderCars(cars.slice(0, 3), featuredContainer);
    }

    // Render all cars if on listing page
    const listingsContainer = document.getElementById('listings-container');
    if (listingsContainer && typeof cars !== 'undefined') {
        renderCars(cars, listingsContainer);
    }

    // Handle Details Page
    const detailsContainer = document.getElementById('car-details-container');
    if (detailsContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const carId = urlParams.get('id');
        if (carId) {
            const car = cars.find(c => c.id == carId);
            if (car) {
                renderCarDetails(car, detailsContainer);
            }
        }
    }

    // Render Cart Items
    const cartContainer = document.getElementById('cart-items-container');
    if (cartContainer) {
        renderCartItems(cartContainer);
    }
});

// Render Car Cards
function renderCars(carList, container) {
    container.innerHTML = carList.map(car => `
      <div class="car-card">
          <div class="car-image">
              <img src="${car.image}" alt="${car.name}">
          </div>
          <div class="car-info">
              <h3 class="car-name">${car.name}</h3>
              <div class="car-price">$${car.price.toLocaleString()}</div>
              <div class="car-specs">
                  <div><i class="fas fa-gas-pump"></i> ${car.type}</div>
                  <div><i class="fas fa-tachometer-alt"></i> ${car.mileage}</div>
                  <div><i class="fas fa-cog"></i> ${car.transmission}</div>
              </div>
              <div class="card-actions">
                  <a href="details.html?id=${car.id}" class="btn btn-outline">View Details</a>
                  <button onclick="addToCart(${car.id})" class="btn btn-primary">Add to Cart</button>
              </div>
          </div>
      </div>
  `).join('');
}

// Render Car Details
function renderCarDetails(car, container) {
    container.innerHTML = `
      <div class="details-image">
          <img src="${car.image}" alt="${car.name}">
      </div>
      <div class="details-info">
          <h1>${car.name}</h1>
          <div class="details-price">$${car.price.toLocaleString()}</div>
          <div class="spec-grid">
              <div class="spec-item"><span>Make Year</span><strong>${car.year}</strong></div>
              <div class="spec-item"><span>Mileage</span><strong>${car.mileage}</strong></div>
              <div class="spec-item"><span>Fuel Type</span><strong>${car.type}</strong></div>
              <div class="spec-item"><span>Transmission</span><strong>${car.transmission}</strong></div>
          </div>
          <p style="margin-bottom: 30px; color: #ccc;">${car.description}</p>
          <button onclick="addToCart(${car.id})" class="btn btn-primary" style="width: 100%;">Add to Cart</button>
      </div>
  `;
}

// Cart Logic
function addToCart(carId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!cart.includes(carId)) {
        cart.push(carId);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert('Car added to cart!');
    } else {
        alert('This car is already in your cart!');
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const countElements = document.querySelectorAll('.cart-count');
    countElements.forEach(el => el.innerText = cart.length);
}

function renderCartItems(container) {
    const cartIds = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCars = cars.filter(c => cartIds.includes(c.id));

    if (cartCars.length === 0) {
        container.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px;">Your cart is empty.</td></tr>';
        document.getElementById('cart-total-price').innerText = '$0';
        return;
    }

    let total = 0;
    container.innerHTML = cartCars.map(car => {
        total += car.price;
        return `
          <tr>
              <td><img src="${car.image}" class="cart-item-img" alt="${car.name}"></td>
              <td>${car.name}</td>
              <td>$${car.price.toLocaleString()}</td>
              <td><button onclick="removeFromCart(${car.id})" style="color: red; background: none; border: none; cursor: pointer;"><i class="fas fa-trash"></i></button></td>
          </tr>
      `;
    }).join('');

    document.getElementById('cart-total-price').innerText = '$' + total.toLocaleString();
}

function removeFromCart(carId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(id => id !== carId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCartItems(document.getElementById('cart-items-container'));
    updateCartCount();
}
