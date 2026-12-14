/* ==========================================================
   script.js - the JavaScript for all pages
   Each function is called from an HTML button (onclick).
   ========================================================== */


/* 1. MENU BUTTON (phones)
   Adds or removes the class "open" on the menu.
   The CSS shows the menu only when it has the class "open". */
function toggleMenu() {
  var menu = document.getElementById("menu");
  menu.classList.toggle("open");
}


/* 2. FILTER BUTTONS (Destinations page)
   type = "all", "historic", "nature" or "living"
   Every card has data-type="..." in the HTML.
   We show the cards that match and hide the others. */
function filterCards(type, button) {
  var cards = document.getElementsByClassName("card");

  for (var i = 0; i < cards.length; i++) {
    var cardType = cards[i].getAttribute("data-type");

    if (type == "all" || cardType == type) {
      cards[i].style.display = "flex";   // show
    } else {
      cards[i].style.display = "none";   // hide
    }
  }

  // Move the "active" color to the button that was pressed
  var buttons = document.getElementsByClassName("filter");
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("active");
  }
   button.classList.add("active");
}


/* 3. FESTIVAL LIST (About page)
   Opens or closes the text under the button that was pressed. */
function togglePanel(button) {
  var panel = button.nextElementSibling;   // the <div> right after the button

  if (panel.style.display == "none") {
    panel.style.display = "block";
  } else {
    panel.style.display = "none";
  }
}


/* 4. TRIP COST (Contact page)
   cost = number of days x price per day */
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


/* 5. CONTACT FORM CHECK (Contact page)
   Checks name, email and message.
   Returns false to stop the form from reloading the page. */
function checkForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;
  var allGood = true;

  // clear old messages
  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("success").textContent = "";

  if (name.length < 5) {
    document.getElementById("nameError").textContent = "Please enter your name.";
    allGood = false;
  }

  // a simple email check: it must contain @ and a dot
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

  return false;   // do not reload the page
}
   document.querySelectorAll(".photo").forEach((photo) => {
    photo.addEventListener("click", async () => {
      if (document.fullscreenElement == photo) {
        await document.exitFullscreen();
      } else {
        await photo.requestFullscreen();
      }
    });
  });

