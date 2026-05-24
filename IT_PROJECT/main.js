// --- CORE DOM LANDING ELEMENTS ---
      const menuBtn = document.getElementById("menu-btn");
      const navLinks = document.getElementById("nav-links");
      const menuBtnIcon = menuBtn.querySelector("i");
      const endDate = new Date("May 30, 2026 00:00:00");

      // --- MOBILE HAMBURGER MENU DROPDOWN PANEL ---
      menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        const isOpen = navLinks.classList.contains("open");
        menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-3-line");
      });

      navLinks.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtnIcon.setAttribute("class", "ri-menu-3-line");
      });

      // --- SCROLLREVEAL DESIGN PARALLAX ANIMATIONS ---
      const scrollRevealOption = {
        distance: "50px",
        origin: "bottom",
        duration: 1000,
      };

      ScrollReveal().reveal(".header__container h1", { ...scrollRevealOption });
      ScrollReveal().reveal(".header__content .section__description", { ...scrollRevealOption, delay: 500 });
      ScrollReveal().reveal(".header__btns", { ...scrollRevealOption, delay: 1000 });
      ScrollReveal().reveal(".hotel__card", { ...scrollRevealOption, interval: 500 });
      ScrollReveal().reveal(".steps__card", { ...scrollRevealOption, interval: 500 });
      ScrollReveal().reveal(".property__card", { ...scrollRevealOption, interval: 500 });
      ScrollReveal().reveal(".trip__card", { ...scrollRevealOption, interval: 500 });

      // --- INFINITE SCROLL CAROUSEL CLONE COPIER ---
      const inspiration = document.querySelector(".inspiration__wrapper");
      if (inspiration) {
        const inspirationImages = Array.from(inspiration.children);
        inspirationImages.forEach((item) => {
          const duplicateNode = item.cloneNode(true);
          duplicateNode.setAttribute("aria-hidden", true);
          inspiration.appendChild(duplicateNode);
        });
      }

      // --- COUNTDOWN LIVE TIMER TICKER ---
      function updateCountdown() {
        const now = new Date().getTime();
        const distance = endDate - now;

        if (distance <= 0) {
          document.getElementById("days").innerText = "00";
          document.getElementById("hours").innerText = "00";
          document.getElementById("minutes").innerText = "00";
          document.getElementById("seconds").innerText = "00";
          clearInterval(timerInterval);
          return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((distance / (1000 * 60)) % 60);
        const seconds = Math.floor((distance / 1000) % 60);

        document.getElementById("days").innerText = String(days).padStart(2, "0");
        document.getElementById("hours").innerText = String(hours).padStart(2, "0");
        document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
        document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");
      }

      updateCountdown();
      const timerInterval = setInterval(updateCountdown, 1000);

      // --- INTEGRATED THEME CHANGING ENGINE ---
      function changeTheme() {
        document.body.classList.toggle("dark-mode");
        
        // Target all individual element buttons with the .theme-btn class
        const themeButtons = document.querySelectorAll(".theme-btn");
        const isDarkMode = document.body.classList.contains("dark-mode");

        themeButtons.forEach(btn => {
          btn.innerHTML = isDarkMode ? "LIGHT MODE" : "DARK MODE";
        });
      }

      // ──────────────────────────────────────────────────────────
      // ── MERGED MODULE CONSOLE: AUTH OVERLAY CONTROL SYSTEM ──
      // ──────────────────────────────────────────────────────────
      (function () {
        const overlay       = document.getElementById("authOverlay");
        const closeBtn      = document.getElementById("authClose");
        const loginForm     = document.getElementById("modalLoginForm");
        const registerForm  = document.getElementById("modalRegisterForm");
        const showRegister  = document.getElementById("showRegister");
        const showLogin     = document.getElementById("showLogin");

        function openModal(view) {
          overlay.classList.add("active");
          document.body.style.overflow = "hidden";
          // hoi regi nahoi login pg
          view === "register" ? showRegisterForm() : showLoginForm();
        }
               // X er kaj
        function closeModal() {
          overlay.classList.remove("active");
          document.body.style.overflow = "";
        }

        // show login interface
        function showLoginForm() {
          loginForm.classList.add("active");
          registerForm.classList.remove("active");
        }
           //regi interface
        function showRegisterForm() {
          registerForm.classList.add("active");
          loginForm.classList.remove("active");
        }

        // Close Execution listeners
        closeBtn.addEventListener("click", closeModal);

        overlay.addEventListener("click", function (e) {
          if (e.target === overlay) closeModal();
        });

         //esc button
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape") closeModal();
        });

        // login/regi switches
        showRegister.addEventListener("click", showRegisterForm);
        showLogin.addEventListener("click", showLoginForm);

        // Dynamic selector mapping for page login hooks
        document.querySelectorAll("a, button").forEach(function (el) {
          const text = el.textContent.trim().toLowerCase();
          const href = (el.getAttribute("href") || "").toLowerCase();

          const isLogin =
            text === "login" ||
            text === "log in" ||
            text === "sign in" ||
            href === "#login";

          const isRegister =
            text === "register" ||
            text === "sign up" ||
            text === "signup";
            
          //login pg open
          if (isLogin) {
            el.addEventListener("click", function (e) {
              e.preventDefault();
              openModal("login");
            });
          }

          if (isRegister) {
            el.addEventListener("click", function (e) {
              e.preventDefault();
              openModal("register");
            });
          }
        });
      })();