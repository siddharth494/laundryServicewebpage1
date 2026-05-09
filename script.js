// ==============================
// DOM LOADED
// ==============================

document.addEventListener("DOMContentLoaded", function () {

  // ==============================
  // EMAILJS INIT
  // ==============================

  emailjs.init("PtY_Upc9YLESLRdbY");

  // ==============================
  // VARIABLES
  // ==============================

  const buttons = document.querySelectorAll(".add-btn");

  const cartBody = document.getElementById("cartBody");

  const totalAmount = document.getElementById("totalAmount");

  const successMsg = document.getElementById("successMsg");

  let cart = [];

  // ==============================
  // HERO BUTTON SCROLL
  // ==============================

  const heroBtn = document.querySelector(".hero-btn");

  heroBtn.addEventListener("click", function () {

    document.querySelector(".services-section").scrollIntoView({
      behavior: "smooth"
    });

  });

  // ==============================
  // RENDER CART
  // ==============================

  function renderCart() {

    cartBody.innerHTML = "";

    let total = 0;

    // EMPTY CART

    if (cart.length === 0) {

      cartBody.innerHTML = `
        <tr>
          <td colspan="4" class="empty-cart">
            No Items Added
          </td>
        </tr>
      `;

      totalAmount.textContent = "₹ 0";

      return;

    }

    // SHOW ITEMS

    cart.forEach((item, index) => {

      total += item.price;

      cartBody.innerHTML += `
        <tr>
          <td>${index + 1}</td>
          <td>${item.name}</td>
          <td>₹ ${item.price}</td>
          <td>
            <button class="delete-btn" data-index="${index}">
              ❌
            </button>
          </td>
        </tr>
      `;

    });

    totalAmount.textContent = `₹ ${total}`;

    // DELETE BUTTON

    const deleteButtons = document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(btn => {

      btn.addEventListener("click", function () {

        const index = this.dataset.index;

        const removedItem = cart[index].name;

        // RESET LEFT BUTTON

        document.querySelectorAll(".service-row").forEach(row => {

          if (row.dataset.name === removedItem) {

            const addBtn = row.querySelector(".add-btn");

            addBtn.textContent = "Add Item ⊕";

            addBtn.classList.remove("active");

          }

        });

        // REMOVE ITEM

        cart.splice(index, 1);

        renderCart();

      });

    });

  }

  // ==============================
  // ADD TO CART
  // ==============================

  buttons.forEach(button => {

    button.addEventListener("click", function () {

      const row = this.closest(".service-row");

      const name = row.dataset.name;

      const price = Number(row.dataset.price);

      const foundItem = cart.findIndex(item => item.name === name);

      // ADD ITEM

      if (foundItem === -1) {

        cart.push({
          name: name,
          price: price
        });

        this.textContent = "Remove Item ⊖";

        this.classList.add("active");

      }

      // REMOVE ITEM

      else {

        cart.splice(foundItem, 1);

        this.textContent = "Add Item ⊕";

        this.classList.remove("active");

      }

      renderCart();

    });

  });

  // INITIAL RENDER

  renderCart();

  // ==============================
  // BOOKING FORM
  // ==============================

  const bookingBtn = document.querySelector(".book-submit");

  bookingBtn.addEventListener("click", function (e) {

    e.preventDefault();

    const customerName = document.getElementById("customerName").value.trim();

    const customerEmail = document.getElementById("customerEmail").value.trim();

    const customerPhone = document.getElementById("customerPhone").value.trim();

    // VALIDATION

    const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    const phoneRegex = /^[0-9]{10}$/;

    if (!customerName || !customerEmail || !customerPhone) {

      alert("Please fill all fields");

      return;

    }

    if (!emailRegex.test(customerEmail)) {

      alert("Please enter valid email");

      return;

    }

    if (!phoneRegex.test(customerPhone)) {

      alert("Phone number must be 10 digits");

      return;

    }

    if (cart.length === 0) {

      alert("Please add laundry items");

      return;

    }

    // SERVICES STRING

    let services = "";

    cart.forEach(item => {

      services += `${item.name} - ₹${item.price}\n`;

    });

    // ==============================
    // SEND EMAIL
    // ==============================

    emailjs.send(

      "service_lwoubxk",

      "template_o34q2eq",

      {
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        laundry_services: services,
        total_price: totalAmount.textContent
      }

    )

    .then(function () {

      successMsg.style.display = "block";

      successMsg.innerHTML = "Booking Successful ✅";

      // AUTO HIDE

      setTimeout(() => {

        successMsg.style.display = "none";

      }, 4000);

      // RESET FORM

      document.getElementById("bookingForm").reset();

      // CLEAR CART

      cart = [];

      renderCart();

      // RESET BUTTONS

      document.querySelectorAll(".add-btn").forEach(btn => {

        btn.textContent = "Add Item ⊕";

        btn.classList.remove("active");

      });

    })

    .catch(function (error) {

      console.log(error);

      alert("Booking Failed ❌");

    });

  });

  // ==============================
  // NEWSLETTER
  // ==============================

  const newsletterForm = document.querySelector(".newsletter-form");

  newsletterForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const newsName = document.getElementById("newsName").value.trim();

    const newsEmail = document.getElementById("newsEmail").value.trim();

    const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!newsName || !newsEmail) {

      alert("Please fill newsletter fields");

      return;

    }

    if (!emailRegex.test(newsEmail)) {

      alert("Please enter valid email");

      return;

    }

    emailjs.send(

      "service_lwoubxk",

      "template_o34q2eq",

      {
        subscriber_name: newsName,
        subscriber_email: newsEmail
      }

    )

    .then(function () {

      alert("Subscribed Successfully ✅");

      newsletterForm.reset();

    })

    .catch(function (error) {

      console.log(error);

      alert("Subscription Failed ❌");

    });

  });

  // ==============================
  // HIDE SUCCESS MESSAGE
  // ==============================

  document.querySelectorAll(".book-card input").forEach(input => {

    input.addEventListener("input", function () {

      successMsg.style.display = "none";

    });

  });

});