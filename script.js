
// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    menuBtn.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";

});

// CLOSE MOBILE MENU AFTER CLICKING

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";
    });

});


// ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            document.querySelectorAll(".nav-links a").forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );

            });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => observer.observe(section));


// BACK TO TOP BUTTON

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backTop.classList.add("show");
    } else {
        backTop.classList.remove("show");
    }

});

backTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// AUTOMATIC CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// PREVENT PAST BOOKING DATES

const travelDate = document.getElementById("travelDate");

const today = new Date();

const todayString = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

travelDate.min = todayString;


// VEHICLE CARD ENQUIRY

document.querySelectorAll("[data-vehicle]").forEach(link => {

    link.addEventListener("click", function () {

        document.getElementById("vehicleType").value =
            this.dataset.vehicle;

    });

});


// WHATSAPP BOOKING FORM

const bookingForm = document.getElementById("bookingForm");

const formStatus = document.getElementById("formStatus");

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!bookingForm.reportValidity()) {
        return;
    }

    const name =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const vehicle =
        document.getElementById("vehicleType").value;

    const date =
        document.getElementById("travelDate").value;

    const destination =
        document.getElementById("destination").value.trim();

    const message =
        document.getElementById("message").value.trim();


    const whatsappMessage =

        `Hello SPY Travels!

I would like to make a booking enquiry.

Customer Name: ${name}

Phone Number: ${phone}

Vehicle Required: ${vehicle}

Travel Date: ${date}

Pickup / Destination: ${destination}

Additional Requirements: ${message || "Not specified"}

Please share the vehicle availability and rental details.

Thank you!`;


    // SPY TRAVELS WHATSAPP NUMBER

    const whatsappNumber = "917904354093";

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


    formStatus.textContent =
        "Opening WhatsApp with your booking details...";

    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

});
// Light and dark theme switch
const themeToggle = document.getElementById("themeToggle");

// Restore saved theme
const savedTheme = localStorage.getItem("spyTheme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☀️";
} else {
  themeToggle.textContent = "🌙";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  const isLight = document.body.classList.contains("light-theme");

  themeToggle.textContent = isLight ? "☀️" : "🌙";

  localStorage.setItem("spyTheme", isLight ? "light" : "dark");
});
