# Laundry Service Website

A responsive laundry service web application built using HTML, CSS, JavaScript, and EmailJS.

---

## Features

- Responsive Navbar
- Hero Section
- Laundry Services Section
- Add to Cart Functionality
- Remove from Cart
- Total Price Calculation
- Booking Form Validation
- Email Confirmation using EmailJS
- Newsletter Subscription
- Responsive Design for Mobile & Desktop

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- EmailJS

---

## Project Structure

Laundry-Service-Website/

│── index.html  
│── style.css  
│── script.js  
│── README.md  
│── logo.png  
│── washing-machine.png  

---

## EmailJS Setup

1. Create account on EmailJS
2. Add Email Service
3. Create Email Template
4. Copy:
   - Public Key
   - Service ID
   - Template ID
5. Paste them inside script.js

Example:

```javascript
emailjs.init("YOUR_PUBLIC_KEY");

emailjs.send(
  "YOUR_SERVICE_ID",
  "YOUR_TEMPLATE_ID"
)