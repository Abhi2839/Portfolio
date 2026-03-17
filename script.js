/* ===== WAIT FOR DOM ===== */
document.addEventListener("DOMContentLoaded", function () {

  // ===== THEME TOGGLE =====
  var themeToggle = document.getElementById("theme-toggle");
  var themeIcon = document.getElementById("theme-icon");

  function setTheme(theme) {
    if (theme === "light") {
      document.body.classList.add("light");
      themeIcon.textContent = "☀️";
    } else {
      document.body.classList.remove("light");
      themeIcon.textContent = "🌙";
    }
    localStorage.setItem("theme", theme);
  }

  // Load saved theme immediately
  var savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    setTheme(savedTheme);
  }

  themeToggle.addEventListener("click", function () {
    var isLight = document.body.classList.contains("light");
    setTheme(isLight ? "dark" : "light");
  });


  // ===== HAMBURGER MENU =====
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("nav-links");

  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  // Close menu on link click
  var allNavLinks = document.querySelectorAll(".nav-link");
  for (var i = 0; i < allNavLinks.length; i++) {
    allNavLinks[i].addEventListener("click", function () {
      hamburger.classList.remove("active");
      navLinks.classList.remove("open");
    });
  }


  // ===== NAVBAR SCROLL EFFECT =====
  var navbar = document.getElementById("navbar");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });


  // ===== ACTIVE NAV LINK ON SCROLL =====
  var sections = document.querySelectorAll("section");
  var navLinkElements = document.querySelectorAll(".nav-link");

  function updateActiveNav() {
    var current = "";
    for (var i = 0; i < sections.length; i++) {
      var sectionTop = sections[i].offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = sections[i].getAttribute("id");
      }
    }
    for (var j = 0; j < navLinkElements.length; j++) {
      navLinkElements[j].classList.remove("active");
      if (navLinkElements[j].getAttribute("href") === "#" + current) {
        navLinkElements[j].classList.add("active");
      }
    }
  }

  window.addEventListener("scroll", updateActiveNav);


  // ===== TYPING ANIMATION =====
  var typingText = document.getElementById("typing-text");
  var phrases = [
    "Software Developer",
    "ML Enthusiast",
    "Problem Solver",
    "C++ Programmer",
    "Python Developer"
  ];

  var phraseIndex = 0;
  var charIndex = 0;
  var isDeleting = false;
  var typingSpeed = 80;

  function typeEffect() {
    var currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      typingText.textContent = currentPhrase.substring(0, charIndex);
      typingSpeed = 40;
    } else {
      charIndex++;
      typingText.textContent = currentPhrase.substring(0, charIndex);
      typingSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 300;
    }

    setTimeout(typeEffect, typingSpeed);
  }

  // Start typing after a small delay
  setTimeout(typeEffect, 500);


  // ===== COUNTER ANIMATION =====
  var countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    var counters = document.querySelectorAll(".stat-number");
    for (var i = 0; i < counters.length; i++) {
      (function (counter) {
        var target = parseInt(counter.getAttribute("data-target"), 10);
        var duration = 2000;
        var steps = 60;
        var stepTime = duration / steps;
        var increment = target / steps;
        var current = 0;
        var step = 0;

        var interval = setInterval(function () {
          step++;
          current += increment;
          if (step >= steps) {
            counter.textContent = target;
            clearInterval(interval);
          } else {
            counter.textContent = Math.floor(current);
          }
        }, stepTime);
      })(counters[i]);
    }
  }


  // ===== SCROLL REVEAL with IntersectionObserver =====
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          var el = entries[i].target;
          el.classList.add("visible");

          // Animate skill bars inside this element
          var skillFills = el.querySelectorAll(".skill-fill");
          for (var j = 0; j < skillFills.length; j++) {
            var targetWidth = skillFills[j].getAttribute("data-width");
            skillFills[j].style.width = targetWidth;
          }

          // Check if hero stats became visible
          if (el.classList.contains("hero-stats") || el.closest && el.closest(".hero-stats")) {
            animateCounters();
          }
        }
      }
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px"
    });

    var revealElements = document.querySelectorAll(".reveal");
    for (var i = 0; i < revealElements.length; i++) {
      revealObserver.observe(revealElements[i]);
    }
  } else {
    // Fallback: show everything
    var revealElements = document.querySelectorAll(".reveal");
    for (var i = 0; i < revealElements.length; i++) {
      revealElements[i].classList.add("visible");
    }
    animateCounters();
  }

  // Also animate counters when hero section is in view
  var heroStats = document.querySelector(".hero-stats");
  if (heroStats && "IntersectionObserver" in window) {
    var statsObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        animateCounters();
      }
    }, { threshold: 0.3 });
    statsObserver.observe(heroStats);
  }


  // ===== BACK TO TOP =====
  var backToTop = document.getElementById("back-to-top");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 500) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });


  // ===== STAGGER REVEAL DELAYS =====
  var staggerCards = document.querySelectorAll(".about-card, .tech-card, .profile-card, .project-card");
  for (var i = 0; i < staggerCards.length; i++) {
    staggerCards[i].style.transitionDelay = ((i % 4) * 0.1) + "s";
  }

});
