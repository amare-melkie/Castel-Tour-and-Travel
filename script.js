/* ==========================================================
   script.js - JavaScript for Castel Tour and Travel
   ========================================================== */

// 1. PAGE NAVIGATION (Single Page Application logic)
function showPage(pageId) {
  // Hide all pages
  var pages = document.getElementsByClassName("page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].style.display = "none";
  }

  // Show the selected page
  var target = document.getElementById("page-" + pageId);
  if (target) {
    target.style.display = "block";
  }

  // Update active state on nav links
  var navLinks = document.querySelectorAll("nav a");
  for (var j = 0; j < navLinks.length; j++) {
    navLinks[j].classList.remove("active");
  }

  var activeLink = document.getElementById("nav-" + pageId);
  if (activeLink) {
    activeLink.classList.add("active");
  } else {
    // If we are on a destination detail page, highlight "Destinations" in nav
    var destLink = document.getElementById("nav-destinations");
    if (destLink) {
      destLink.classList.add("active");
    }
  }

  // Scroll to top
  window.scrollTo(0, 0);

  // Close mobile menu if open
  var menu = document.getElementById("menu");
  if (menu) {
    menu.classList.remove("open");
  }
}

// 2. MENU BUTTON (phones)
function toggleMenu() {
  var menu = document.getElementById("menu");
  if (menu) {
    menu.classList.toggle("open");
  }
}

// 3. FILTER BUTTONS (Destinations page)
function filterCards(type, button) {
  var cards = document.getElementsByClassName("card");

  for (var i = 0; i < cards.length; i++) {
    var cardType = cards[i].getAttribute("data-type");

    if (type == "all" || cardType == type) {
      cards[i].style.display = "flex";
    } else {
      cards[i].style.display = "none";
    }
  }

  var buttons = document.getElementsByClassName("filter");
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("active");
  }
  button.classList.add("active");
}

// 4. FESTIVAL ACCORDION (About page)
function togglePanel(button) {
  var panel = button.nextElementSibling;
  if (panel.style.display == "none" || panel.style.display == "") {
    panel.style.display = "block";
  } else {
    panel.style.display = "none";
  }
}

// 5. TRIP COST ESTIMATOR (Contact page)
function calculateCost() {
  var days = Number(document.getElementById("days").value);
  var pricePerDay = Number(document.getElementById("style").value);
  var result = document.getElementById("result");

  if (days < 1 || days > 30) {
    result.textContent = "Please enter a number of days from 1 to 30.";
  } else {
    result.textContent = "Estimated cost: about $" + days * pricePerDay;
  }
}

// 6. CONTACT FORM VALIDATION (Contact page)
function checkForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;
  var allGood = true;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("success").textContent = "";

  if (name.length < 5) {
    document.getElementById("nameError").textContent = "Please enter your name.";
    allGood = false;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    document.getElementById("emailError").textContent = "Please enter a valid email, like name@example.com.";
    allGood = false;
  }

  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Please write at least 10 letters.";
    allGood = false;
  }

  if (allGood) {
    document.getElementById("success").textContent = "Thank you, " + name + "! Your message was sent (demo).";
  }

  return false;
}

// 7. FULLSCREEN GALLERY (Gallery page)
document.querySelectorAll(".photo").forEach((photo) => {
  photo.addEventListener("click", async () => {
    if (document.fullscreenElement == photo) {
      await document.exitFullscreen();
    } else {
      await photo.requestFullscreen();
    }
  });
});

// Initialize the home page when the site loads
window.onload = function() {
  showPage('home');
};
