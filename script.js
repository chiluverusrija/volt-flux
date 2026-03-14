// ============================================================
//   VOLT ELECTRONICS — script.js
//   Features: Cart, Filter, Timer, Nav Highlight,
//             Search, Contact Form Validation, Newsletter
// ============================================================


// ============================================================
// CART — array stores all cart items
// Each item: { name, price, emoji, quantity }
// ============================================================
var cart = [];


// ============================================================
// ADD TO CART
// ============================================================
function addToCart(name, price, emoji) {
    var found = false;
    
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity = cart[i].quantity + 1;
            found = true;
            break;
        }
    }

    if (found === false) {
        cart.push({ name: name, price: price, emoji: emoji, quantity: 1 });
    }

    showCart();
    updateCartCount();
    showToast("✅ " + name + " added to cart!");
}


// ============================================================
// REMOVE FROM CART
// ============================================================
function removeFromCart(name) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart.splice(i, 1);
            break;
        }
    }
    showCart();
    updateCartCount();
}


// ============================================================
// CHANGE QUANTITY (+/-)
// ============================================================
function changeQuantity(name, amount) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity = cart[i].quantity + amount;
            if (cart[i].quantity <= 0) { cart.splice(i, 1); }
            break;
        }
    }
    showCart();
    updateCartCount();
}


// ============================================================
// SHOW CART — renders cart items on the page
// ============================================================
function showCart() {
    var cartList  = document.getElementById("cart-list");
    var emptyMsg  = document.getElementById("empty-msg");
    var cartTotal = document.getElementById("cart-total");
    var totalEl   = document.getElementById("total-price");

    if (cart.length === 0) {
        emptyMsg.style.display  = "block";
        cartList.innerHTML      = "";
        cartTotal.style.display = "none";
        return;
    }

    emptyMsg.style.display = "none";

    var html  = "";
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total += item.price * item.quantity;

        html +=
            '<div class="cart-item-row">' +
                '<div class="cart-item-left">' +
                    '<span class="cart-item-emoji">' + item.emoji + '</span>' +
                    '<div>' +
                        '<p class="cart-item-name">' + item.name + '</p>' +
                        '<p class="cart-item-price">₹' + item.price.toLocaleString('en-IN') + ' each</p>' +
                    '</div>' +
                '</div>' +
                '<div class="cart-item-right">' +
                    '<button class="qty-btn" onclick="changeQuantity(\'' + item.name + '\',-1)" aria-label="Decrease quantity">−</button>' +
                    '<span class="qty-number">' + item.quantity + '</span>' +
                    '<button class="qty-btn" onclick="changeQuantity(\'' + item.name + '\',1)" aria-label="Increase quantity">+</button>' +
                    '<button class="remove-btn" onclick="removeFromCart(\'' + item.name + '\')" aria-label="Remove item">Remove</button>' +
                '</div>' +
            '</div>';
    }

    cartList.innerHTML      = html;
    totalEl.textContent     = total.toLocaleString('en-IN');
    cartTotal.style.display = "flex";
}


// ============================================================
// UPDATE CART COUNT in navbar
// ============================================================
function updateCartCount() {
    var total = 0;
    for (var i = 0; i < cart.length; i++) { total += cart[i].quantity; }
    document.getElementById("cart-count").textContent = total;
}


// ============================================================
// GO TO CART — scroll smoothly to cart section
// ============================================================
function goToCart() {
    document.getElementById("cart-section").scrollIntoView({ behavior: "smooth" });
}


// ============================================================
// CHECKOUT — clear cart and thank user
// ============================================================
function checkout() {
    cart = [];
    showCart();
    updateCartCount();
    showToast("🎉 Order placed! Thank you for shopping at Volt!");
}


// ============================================================
// BUY GIFT CARD
// ============================================================
function buyGiftCard(amount) {
    var price = parseInt(amount.replace('₹', '').replace(',', ''), 10);
    var name = "Gift Card " + amount;
    var emoji = "💳";
    var found = false;
    
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity = cart[i].quantity + 1;
            found = true;
            break;
        }
    }

    if (found === false) {
        cart.push({ name: name, price: price, emoji: emoji, quantity: 1 });
    }

    showCart();
    updateCartCount();
    showToast("✅ " + name + " added to cart!");
}


// ============================================================
// SHOW TOAST — popup notification
// ============================================================
function showToast(message) {
    var toast = document.getElementById("toast");
    toast.textContent   = message;
    toast.style.display = "block";
    setTimeout(function () { toast.style.display = "none"; }, 3000);
}


// ============================================================
// FILTER PRODUCTS — show/hide cards by category
// ============================================================
function filterProducts(clickedButton, category) {

    // Remove "active" from all filter buttons
    var allButtons = document.querySelectorAll(".filter-btn");
    for (var i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("active");
    }

    // Mark clicked button as active
    if (clickedButton) { clickedButton.classList.add("active"); }

    // Show/hide product cards
    var allCards = document.querySelectorAll(".product-card");
    for (var i = 0; i < allCards.length; i++) {
        var card = allCards[i];
        if (category === "all" || card.dataset.cat === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    }

    // Clear search message
    var msg = document.getElementById("search-result-msg");
    if (msg) { msg.style.display = "none"; }

    // Scroll to shop
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
}


// ============================================================
// PRODUCT SEARCH — filter cards by name keyword
// ============================================================
function searchProducts() {
    var input   = document.getElementById("search-input");
    var keyword = input.value.trim().toLowerCase();

    if (keyword === "") {
        filterProducts(document.getElementById("filter-all"), "all");
        return;
    }

    // Remove active from all filter buttons
    var allButtons = document.querySelectorAll(".filter-btn");
    for (var i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("active");
    }

    // Show matching cards
    var allCards = document.querySelectorAll(".product-card");
    var count    = 0;

    for (var i = 0; i < allCards.length; i++) {
        var card     = allCards[i];
        var dataName = card.getAttribute("data-name") || "";
        if (dataName.indexOf(keyword) !== -1) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }
    }

    // Show result message
    var msg = document.getElementById("search-result-msg");
    if (msg) {
        msg.style.display = "block";
        if (count === 0) {
            msg.textContent = "❌ No products found for \"" + keyword + "\". Try another keyword.";
        } else {
            msg.textContent = "🔍 Found " + count + " product(s) for \"" + keyword + "\"";
        }
    }

    // Scroll to shop section
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
}

// Allow pressing Enter key in search box
window.addEventListener("DOMContentLoaded", function () {
    var searchInput = document.getElementById("search-input");
    if (searchInput) {
        searchInput.addEventListener("keydown", function (e) {
            if (e.key === "Enter") { searchProducts(); }
        });
    }
});


// ============================================================
// COUNTDOWN TIMER — counts down from 8h 45m
// ============================================================
var timeLeft = (8 * 3600) + (45 * 60);

function updateTimer() {
    var h = Math.floor(timeLeft / 3600);
    var m = Math.floor((timeLeft % 3600) / 60);
    var s = timeLeft % 60;

    document.getElementById("hours").textContent = h < 10 ? "0" + h : h;
    document.getElementById("mins").textContent  = m < 10 ? "0" + m : m;
    document.getElementById("secs").textContent  = s < 10 ? "0" + s : s;

    if (timeLeft > 0) { timeLeft--; }
}
updateTimer();
setInterval(updateTimer, 1000);


// ============================================================
// NEWSLETTER SUBSCRIPTION FORM
// ============================================================
function subscribeNewsletter(event) {
    event.preventDefault();  // stop page reload

    var emailInput = document.getElementById("newsletter-email");
    var msgEl      = document.getElementById("newsletter-msg");
    var email      = emailInput.value.trim();

    // Simple email check
    if (email === "" || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        msgEl.textContent  = "❌ Please enter a valid email address.";
        msgEl.className    = "newsletter-msg error";
        return;
    }

    // Success
    msgEl.textContent  = "✅ You're subscribed! Check your inbox for your ₹200 coupon.";
    msgEl.className    = "newsletter-msg success";
    emailInput.value   = "";

    // Clear message after 5s
    setTimeout(function () {
        msgEl.textContent = "";
        msgEl.className   = "newsletter-msg";
    }, 5000);
}


// ============================================================
// CHARACTER COUNTER for message textarea
// ============================================================
window.addEventListener("DOMContentLoaded", function () {

    var messageBox = document.getElementById("f-message");
    var charCount  = document.getElementById("char-count");

    if (messageBox && charCount) {
        messageBox.addEventListener("input", function () {
            var len = messageBox.value.length;
            charCount.textContent = len + " / 500 characters";

            // Trim if over limit
            if (len > 500) {
                messageBox.value  = messageBox.value.substring(0, 500);
                charCount.textContent = "500 / 500 characters";
            }

            // Warn when close to limit
            charCount.style.color = len > 450 ? "#ef4444" : "#94a3b8";
        });
    }
});


// ============================================================
// CONTACT FORM VALIDATION & SUBMIT
// ============================================================
function submitContactForm(event) {
    event.preventDefault();  // stop page from reloading

    // Get all field values
    var name     = document.getElementById("f-name").value.trim();
    var email    = document.getElementById("f-email").value.trim();
    var category = document.getElementById("f-category").value;
    var subject  = document.getElementById("f-subject").value.trim();
    var message  = document.getElementById("f-message").value.trim();
    var terms    = document.getElementById("f-terms").checked;

    var isValid  = true;

    // --- Validate Name ---
    var errName = document.getElementById("err-name");
    var nameField = document.getElementById("f-name");
    if (name === "") {
        showFieldError(nameField, errName, "Name is required.");
        isValid = false;
    } else if (name.length < 2) {
        showFieldError(nameField, errName, "Name must be at least 2 characters.");
        isValid = false;
    } else {
        clearFieldError(nameField, errName);
    }

    // --- Validate Email ---
    var errEmail = document.getElementById("err-email");
    var emailField = document.getElementById("f-email");
    if (email === "") {
        showFieldError(emailField, errEmail, "Email address is required.");
        isValid = false;
    } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        showFieldError(emailField, errEmail, "Please enter a valid email address.");
        isValid = false;
    } else {
        clearFieldError(emailField, errEmail);
    }

    // --- Validate Category ---
    var errCat = document.getElementById("err-category");
    var catField = document.getElementById("f-category");
    if (category === "") {
        showFieldError(catField, errCat, "Please select a category.");
        isValid = false;
    } else {
        clearFieldError(catField, errCat);
    }

    // --- Validate Subject ---
    var errSubj = document.getElementById("err-subject");
    var subjField = document.getElementById("f-subject");
    if (subject === "") {
        showFieldError(subjField, errSubj, "Subject is required.");
        isValid = false;
    } else if (subject.length < 5) {
        showFieldError(subjField, errSubj, "Subject must be at least 5 characters.");
        isValid = false;
    } else {
        clearFieldError(subjField, errSubj);
    }

    // --- Validate Message ---
    var errMsg = document.getElementById("err-message");
    var msgField = document.getElementById("f-message");
    if (message === "") {
        showFieldError(msgField, errMsg, "Message cannot be empty.");
        isValid = false;
    } else if (message.length < 20) {
        showFieldError(msgField, errMsg, "Please write at least 20 characters.");
        isValid = false;
    } else {
        clearFieldError(msgField, errMsg);
    }

    // --- Validate Terms checkbox ---
    var errTerms = document.getElementById("err-terms");
    if (!terms) {
        errTerms.textContent = "You must agree to the terms.";
        isValid = false;
    } else {
        errTerms.textContent = "";
    }

    // --- If all valid, show success ---
    if (isValid) {
        var responseEl  = document.getElementById("form-response");
        var submitBtn   = document.getElementById("form-submit-btn");

        // Disable button to prevent double-submit
        submitBtn.disabled   = true;
        submitBtn.textContent = "Sending... ⏳";

        // Simulate network delay (1.5 seconds)
        setTimeout(function () {

            // Show success message
            responseEl.style.display = "block";
            responseEl.className     = "form-response success";
            responseEl.innerHTML     =
                "✅ <strong>Message sent successfully!</strong><br>" +
                "Hi " + name + ", our team will reply to <em>" + email +
                "</em> within 24 hours. Thank you!";

            // Reset the form
            document.getElementById("contact-form").reset();
            document.getElementById("char-count").textContent = "0 / 500 characters";

            // Re-enable submit button
            submitBtn.disabled    = false;
            submitBtn.textContent = "Send Message 📨";

            // Hide response after 8 seconds
            setTimeout(function () {
                responseEl.style.display = "none";
            }, 8000);

        }, 1500);
    }
}


// Helper: show a field error
function showFieldError(field, errorEl, message) {
    field.classList.add("error");
    errorEl.textContent = message;
}

// Helper: clear a field error
function clearFieldError(field, errorEl) {
    field.classList.remove("error");
    errorEl.textContent = "";
}


// ============================================================
// SCROLL EVENTS
// 1. Navbar shadow when scrolled
// 2. Active nav link based on section in view
// 3. Scroll-to-top button visibility
// ============================================================
var sections = [];
var navLinks = [];

window.addEventListener("load", function () {
    sections = [
        document.getElementById("home"),
        document.getElementById("offers"),
        document.getElementById("deals"),
        document.getElementById("shop"),
        document.getElementById("giftcards"),
        document.getElementById("reviews"),
        document.getElementById("support"),
        document.getElementById("cart-section"),
        document.getElementById("about")
    ];
    navLinks = document.querySelectorAll(".nav-link");
});

window.addEventListener("scroll", function () {

    var scrollY  = window.scrollY;
    var navBar   = document.querySelector("header");
    var scrollBtn = document.getElementById("scroll-top-btn");

    // Navbar shadow
    if (scrollY > 50) { navBar.classList.add("scrolled"); }
    else               { navBar.classList.remove("scrolled"); }

    // Show scroll-to-top button
    if (scrollY > 400) { scrollBtn.classList.add("visible"); }
    else                { scrollBtn.classList.remove("visible"); }

    // Active nav link
    var scrollPos = scrollY + 120;
    var currentId = "";

    for (var i = 0; i < sections.length; i++) {
        if (sections[i] && sections[i].offsetTop <= scrollPos) {
            currentId = sections[i].getAttribute("id");
        }
    }

    for (var j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("active-link");
        if (navLinks[j].getAttribute("href") === "#" + currentId) {
            navLinks[j].classList.add("active-link");
        }
    }
});


// ============================================================
// SCROLL TO TOP
// ============================================================
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
