document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // ==========================================================================
  // 1. DYNAMIC TYPEWRITER EFFECT
  // ==========================================================================
  const words = [
    "Full Stack Developer",
    "IoT & Embedded Engineer",
    "Java Full Stack Developer",
    "Web Application Developer"
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typewriterElement = document.getElementById("typewriter");
  const typeSpeed = 100;
  const eraseSpeed = 50;
  const delayBetweenWords = 1500;

  function type() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      // Remove characters
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // Add characters
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let dynamicDelay = isDeleting ? eraseSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      // Fully typed, pause then start deleting
      dynamicDelay = delayBetweenWords;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // Fully erased, go to next word
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      dynamicDelay = 500; // Small pause before typing next word
    }

    setTimeout(type, dynamicDelay);
  }

  if (typewriterElement) {
    type();
  }

  // ==========================================================================
  // 2. SCROLL PROGRESS & ACTIVE NAV LINK INDICATOR
  // ==========================================================================
  const scrollIndicator = document.getElementById("scrollIndicator");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    // Scroll progress bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (scrollIndicator) {
      scrollIndicator.style.width = scrolled + "%";
    }

    // Active Section Navbar indicator
    let currentSection = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 120) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  });

  // ==========================================================================
  // 3. THEME TOGGLER (DARK / LIGHT)
  // ==========================================================================
  const themeToggleBtn = document.getElementById("themeToggle");
  const htmlElement = document.documentElement;

  // Check stored preference, or default to dark
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  htmlElement.setAttribute("data-theme", savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    
    htmlElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
  });

  // ==========================================================================
  // 4. MOBILE DRAWER NAVIGATION
  // ==========================================================================
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const menuIcon = mobileMenuToggle.querySelector(".menu-icon");
  const closeIcon = mobileMenuToggle.querySelector(".close-icon");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  function toggleMobileMenu() {
    const isOpen = mobileDrawer.classList.toggle("open");
    
    // Toggle icons representation
    if (isOpen) {
      menuIcon.classList.add("hidden");
      closeIcon.classList.remove("hidden");
      document.body.style.overflow = "hidden"; // Prevents background scroll
    } else {
      menuIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
      document.body.style.overflow = "";
    }
  }

  mobileMenuToggle.addEventListener("click", toggleMobileMenu);

  // Close mobile menu when links are clicked
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileDrawer.classList.contains("open")) {
        toggleMobileMenu();
      }
    });
  });

  // ==========================================================================
  // 5. PROJECTS FILTER LOGIC
  // ==========================================================================
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Set active filter button
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");

        if (filterValue === "all" || cardCategory === filterValue) {
          card.style.display = "flex";
          // Quick entrance animation trigger
          card.style.opacity = "0";
          card.style.transform = "translateY(10px)";
          setTimeout(() => {
            card.style.transition = "opacity 0.3s ease, transform 0.3s ease, background 0.3s ease, border 0.3s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // ==========================================================================
  // 6. FORM VALIDATION & OFFLINE SUBMIT
  // ==========================================================================
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  // Validate single input field
  function validateField(input) {
    const group = input.parentElement;
    let isValid = true;

    if (input.required && !input.value.trim()) {
      isValid = false;
    }

    if (input.type === "email" && input.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value.trim())) {
        isValid = false;
      }
    }

    if (!isValid) {
      group.classList.add("invalid");
    } else {
      group.classList.remove("invalid");
    }

    return isValid;
  }

  // Dynamic input triggers for form feedback cleanup
  if (contactForm) {
    const formInputs = contactForm.querySelectorAll("input[required], textarea[required]");
    formInputs.forEach((input) => {
      input.addEventListener("input", () => {
        validateField(input);
      });
      input.addEventListener("blur", () => {
        validateField(input);
      });
    });

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      let isFormValid = true;
      formInputs.forEach((input) => {
        if (!validateField(input)) {
          isFormValid = false;
        }
      });

      if (!isFormValid) {
        formFeedback.textContent = "Please resolve form issues before submitting.";
        formFeedback.className = "form-feedback error";
        formFeedback.classList.remove("hidden");
        return;
      }

      // Simulation of successful API response
      const submitBtn = contactForm.querySelector("button[type='submit']");
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending...</span><i class="spinner"></i>`;

      // Mock delay
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        formFeedback.textContent = "Thank you! Your message was sent successfully.";
        formFeedback.className = "form-feedback success";
        formFeedback.classList.remove("hidden");
        
        contactForm.reset();
        
        // Clear success notification after 5 seconds
        setTimeout(() => {
          formFeedback.classList.add("hidden");
        }, 5000);
      }, 1500);
    });
  }

  // ==========================================================================
  // 7. INTERSECTION OBSERVER FOR ENTRANCE REVEAL
  // ==========================================================================
  const scrollReveals = document.querySelectorAll(".scroll-reveal");
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, revealOptions);

  // Add scroll reveal css settings dynamically & observe
  scrollReveals.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
    revealObserver.observe(element);
  });

  // Inject helper keyframe class directly for active reveal
  const styleSheet = document.createElement("style");
  styleSheet.innerText = `
    .scroll-reveal.revealed {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255,255,255,0.3);
      border-radius: 50%;
      border-top-color: #ffffff;
      animation: spin 0.8s linear infinite;
      display: inline-block;
      vertical-align: middle;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(styleSheet);
});
