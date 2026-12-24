document.addEventListener("DOMContentLoaded", () => {
  const cart = new Array();
  const cartBadge = document.getElementById("cart-badge");
  const cartItemsList = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const toastEl = document.getElementById("cartToast");
  const toastMsgEl = document.getElementById("toast-message");
  const cartToast = new bootstrap.Toast(toastEl);

  function renderCart() {
    cartBadge.textContent = cart.length;

    if (cart.length === 0) {
      cartItemsList.innerHTML =
        '<li class="list-group-item text-muted text-center">Your cart is currently empty.</li>';
      cartTotalEl.textContent = "RM 0.00";
      return;
    }

    cartItemsList.innerHTML = "";
    let total = 0;

    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `
        <span>${item.name}</span>
        <span class="fw-semibold">RM ${item.price.toFixed(2)}</span>
      `;
      cartItemsList.appendChild(li);
    });

    cartTotalEl.textContent = `RM ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      cart.push({ name, price });
      renderCart();

      toastMsgEl.textContent = `Added "${name}" (RM ${price.toFixed(2)}) to your cart.`;
      cartToast.show();
    });
  });

  clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    renderCart();
  });

  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("menu");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((nav) => nav.classList.remove("active"));
      link.classList.add("active");

      if (navbarCollapse.classList.contains("show")) {
        bootstrap.Collapse.getInstance(navbarCollapse).hide();
      }
    });
  });

  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    toastMsgEl.textContent = "Thank you! Your message has been sent to TechZone.";
    cartToast.show();
    contactForm.reset();
  });
});
