// script.js - common features used on every page

// ---------- Light / Dark mode (saved in localStorage) ----------
var themeBtn = document.getElementById("themeBtn");

function setTheme(mode) {
  if (mode === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light Mode";
  } else {
    document.body.classList.remove("dark");
    themeBtn.textContent = "Dark Mode";
  }
}

// load the saved theme when the page opens
setTheme(localStorage.getItem("theme"));

themeBtn.addEventListener("click", function () {
  if (document.body.classList.contains("dark")) {
    setTheme("light");
    localStorage.setItem("theme", "light");
  } else {
    setTheme("dark");
    localStorage.setItem("theme", "dark");
  }
});

// ---------- Mobile menu ----------
document.getElementById("menuBtn").addEventListener("click", function () {
  document.getElementById("nav").classList.toggle("open");
});

// ---------- Back to top button ----------
var topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", function () {
  window.scrollTo(0, 0);
});

// ---------- Current date and time (home page) ----------
var dateTimeBox = document.getElementById("dateTime");

function showDateTime() {
  var now = new Date();
  dateTimeBox.textContent = now.toLocaleDateString() + "  " + now.toLocaleTimeString();
}

if (dateTimeBox !== null) {
  showDateTime();
  setInterval(showDateTime, 1000);
}

// ---------- Show / hide more college information (home page) ----------
var moreBtn = document.getElementById("moreBtn");
var moreInfo = document.getElementById("moreInfo");

if (moreBtn !== null) {
  moreBtn.addEventListener("click", function () {
    moreInfo.classList.toggle("hidden");
    if (moreInfo.classList.contains("hidden")) {
      moreBtn.textContent = "Show More Information";
    } else {
      moreBtn.textContent = "Hide Information";
    }
  });
}

// ---------- Faculty cards highlight (mouseover) ----------
var cards = document.querySelectorAll(".card");

for (var i = 0; i < cards.length; i++) {
  cards[i].addEventListener("mouseover", function () {
    this.classList.add("highlight");
  });
  cards[i].addEventListener("mouseout", function () {
    this.classList.remove("highlight");
  });
}

// ---------- Photo gallery: click image to view larger ----------
var galleryImages = document.querySelectorAll(".gallery img");
var lightbox = document.getElementById("lightbox");
var bigImg = document.getElementById("bigImg");

if (lightbox !== null) {
  for (var j = 0; j < galleryImages.length; j++) {
    galleryImages[j].addEventListener("click", function () {
      bigImg.src = this.src;
      lightbox.classList.add("show");
    });
  }

  // click anywhere on the dark area (or the X) to close
  lightbox.addEventListener("click", function () {
    lightbox.classList.remove("show");
  });
}
