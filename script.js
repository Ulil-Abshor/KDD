
/* ==================================================
   PERSONAL WEBSITE - JAVASCRIPT
   Author: Ulil Abshor
================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==================================================
       1. ELEMENT SELECTORS
    ================================================== */

    const header = document.querySelector(".header");
    const navbar = document.querySelector(".navbar");

    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    const sections = document.querySelectorAll("main section[id]");

    const contactForm = document.getElementById("contact-form");

    const currentYear = document.getElementById("current-year");


    /* ==================================================
       2. MOBILE NAVIGATION
    ================================================== */

/* ==================================================
   NAVBAR SEARCH FUNCTION
================================================== */

const navSearch = document.getElementById("nav-search");
const searchToggle = document.getElementById("search-toggle");
const searchInput = document.getElementById("search-input");
const searchForm = document.getElementById("search-form");

if (navSearch && searchToggle && searchInput && searchForm) {

    // Membuka dan menutup pencarian
    function toggleSearch(forceClose = false) {

        const isOpen = navSearch.classList.contains("active");

        if (isOpen || forceClose) {

            navSearch.classList.remove("active");

            searchToggle.setAttribute("aria-expanded", "false");
            searchToggle.setAttribute("aria-label", "Buka pencarian");

            searchToggle.innerHTML = '<i class="fas fa-search"></i>';

            searchInput.blur();

        } else {

            navSearch.classList.add("active");

            searchToggle.setAttribute("aria-expanded", "true");
            searchToggle.setAttribute("aria-label", "Tutup pencarian");

            searchToggle.innerHTML = '<i class="fas fa-times"></i>';

            // Fokus ke input setelah animasi dimulai
            setTimeout(() => {
                searchInput.focus();
            }, 200);

        }
    }

    // Event klik tombol search
    searchToggle.addEventListener("click", function (event) {

        event.stopPropagation();
        toggleSearch();

    });

    // Menutup pencarian ketika klik di luar area
    document.addEventListener("click", function (event) {

        if (!navSearch.contains(event.target)) {
            toggleSearch(true);
        }

    });

    // Menutup pencarian menggunakan tombol Escape
    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            navSearch.classList.contains("active")
        ) {

            toggleSearch(true);
            searchToggle.focus();

        }

    });

    // Mencegah klik di dalam form menutup pencarian
    searchForm.addEventListener("click", function (event) {
        event.stopPropagation();
    });

    // Fungsi pencarian section website
    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const keyword = searchInput.value.trim().toLowerCase();

        if (!keyword) {
            searchInput.focus();
            return;
        }

        const searchableSections = [
            {
                name: "beranda",
                keywords: ["beranda", "home", "ulil", "abshor"]
            },
            {
                name: "tentang",
                keywords: ["tentang", "about", "profil", "diri"]
            },
            {
                name: "biografi",
                keywords: ["biografi", "pendidikan", "perjalanan"]
            },
            {
                name: "kontak",
                keywords: ["kontak", "contact", "email", "hubungi"]
            }
        ];

        const result = searchableSections.find(section =>
            section.keywords.some(item => item.includes(keyword))
        );

        if (result) {

            const target = document.getElementById(result.name);

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                toggleSearch(true);
                searchInput.value = "";

            }

        } else {

            alert("Maaf, bagian yang kamu cari tidak ditemukan.");

            searchInput.focus();

        }

    });

}




    // Membuka dan menutup hamburger menu
    function toggleMenu() {
        const isOpen = navMenu.classList.toggle("active");

        hamburger.classList.toggle("active", isOpen);

        hamburger.setAttribute("aria-expanded", isOpen);
        hamburger.setAttribute(
            "aria-label",
            isOpen ? "Tutup navigasi" : "Buka navigasi"
        );
    }

    // Event tombol hamburger
    hamburger.addEventListener("click", function (event) {
        event.stopPropagation();
        toggleMenu();
    });

    // Menutup menu ketika link diklik
    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");
            hamburger.classList.remove("active");

            hamburger.setAttribute("aria-expanded", "false");
            hamburger.setAttribute("aria-label", "Buka navigasi");

        });

    });

    // Menutup menu ketika klik di luar navbar
    document.addEventListener("click", function (event) {

        const clickedInsideNavbar = navbar.contains(event.target);

        if (!clickedInsideNavbar && navMenu.classList.contains("active")) {

            navMenu.classList.remove("active");
            hamburger.classList.remove("active");

            hamburger.setAttribute("aria-expanded", "false");
            hamburger.setAttribute("aria-label", "Buka navigasi");

        }

    });

    // Menutup menu menggunakan tombol Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navMenu.classList.remove("active");
            hamburger.classList.remove("active");

            hamburger.setAttribute("aria-expanded", "false");
            hamburger.setAttribute("aria-label", "Buka navigasi");

        }

    });


    /* ==================================================
       3. SMOOTH SCROLLING
    ================================================== */

    const allNavigationLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    allNavigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                const headerHeight = header.offsetHeight;

                const targetPosition =
                    targetElement.getBoundingClientRect().top +
                    window.scrollY -
                    headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });

            }

        });

    });


    /* ==================================================
       4. ACTIVE NAVIGATION
       Menggunakan Intersection Observer
    ================================================== */

    const navObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const currentSection = entry.target.id;

                    navLinks.forEach(function (link) {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            "#" + currentSection
                        ) {

                            link.classList.add("active");

                        }

                    });

                }

            });

        },

        {
            root: null,
            threshold: 0,
            rootMargin: "-25% 0px -65% 0px"
        }

    );

    sections.forEach(function (section) {
        navObserver.observe(section);
    });


    /* ==================================================
       5. SCROLL ANIMATION
       Elemen muncul ketika masuk viewport
    ================================================== */

    // Elemen yang akan mendapatkan animasi reveal
    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-image, " +
        ".about-text, " +
        ".timeline-item, " +
        ".contact-info, " +
        ".contact-form-wrapper"
    );

    // Menambahkan class reveal dari CSS
    revealElements.forEach(function (element, index) {

        element.classList.add("reveal");

        // Delay ringan agar animasi muncul bergantian
        if (element.classList.contains("timeline-item")) {
            element.style.transitionDelay = `${index * 0.08}s`;
        }

    });

    // Observer animasi
    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });


    /* ==================================================
       6. NAVBAR SCROLL EFFECT
    ================================================== */

    function navbarScrollEffect() {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

            header.style.boxShadow =
                "0 5px 25px rgba(0, 0, 0, 0.3)";

            header.style.background =
                "rgba(12, 12, 12, 0.96)";

        } else {

            header.classList.remove("scrolled");

            header.style.boxShadow = "none";

            header.style.background =
                "rgba(16, 16, 16, 0.88)";

        }

    }

    window.addEventListener("scroll", navbarScrollEffect);

    // Jalankan ketika halaman pertama kali dibuka
    navbarScrollEffect();


    /* ==================================================
       7. TYPING ANIMATION
    ================================================== */

    const typingElement = document.querySelector(".hero-text h2");

    if (typingElement) {

        // Daftar teks yang akan ditampilkan
        const typingWords = [
            "A Student & Creative Thinker.",
            "A Lifelong Learner.",
            "An Independent Thinker.",
            "An Explorer of Ideas."
        ];

        let wordIndex = 0;
        let charIndex = 0;

        let isDeleting = false;

        const typingSpeed = 90;
        const deletingSpeed = 45;
        const delayAfterTyping = 1600;

        // Simpan struktur heading asli
        typingElement.innerHTML =
            '<span class="typing-text"></span>' +
            '<span class="typing-cursor">|</span>';

        const typingText = typingElement.querySelector(".typing-text");

        // Menjalankan animasi mengetik
        function typeEffect() {

            const currentWord = typingWords[wordIndex];

            if (!isDeleting) {

                typingText.textContent =
                    currentWord.substring(0, charIndex + 1);

                charIndex++;

                if (charIndex === currentWord.length) {

                    isDeleting = true;

                    setTimeout(typeEffect, delayAfterTyping);
                    return;

                }

                setTimeout(typeEffect, typingSpeed);

            } else {

                typingText.textContent =
                    currentWord.substring(0, charIndex - 1);

                charIndex--;

                if (charIndex === 0) {

                    isDeleting = false;

                    wordIndex =
                        (wordIndex + 1) % typingWords.length;

                }

                setTimeout(typeEffect, deletingSpeed);

            }

        }

        // Jalankan typing animation
        typeEffect();

    }


    /* ==================================================
       8. CONTACT FORM VALIDATION
    ================================================== */

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            // Mengambil nilai input
            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const subject = document.getElementById("subject").value.trim();

            const message = document.getElementById("message").value.trim();


            // Validasi email
            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


            // Validasi nama
            if (name.length < 2) {

                showNotification(
                    "Nama harus terdiri dari minimal 2 karakter.",
                    "error"
                );

                document.getElementById("name").focus();

                return;

            }


            // Validasi email
            if (!emailPattern.test(email)) {

                showNotification(
                    "Masukkan alamat email yang valid.",
                    "error"
                );

                document.getElementById("email").focus();

                return;

            }


            // Validasi subjek
            if (subject.length < 3) {

                showNotification(
                    "Subjek pesan terlalu pendek.",
                    "error"
                );

                document.getElementById("subject").focus();

                return;

            }


            // Validasi pesan
            if (message.length < 10) {

                showNotification(
                    "Pesan minimal terdiri dari 10 karakter.",
                    "error"
                );

                document.getElementById("message").focus();

                return;

            }


            // Jika seluruh validasi berhasil
            showNotification(
                "Validasi berhasil! Formulir siap dikirim setelah layanan email dihubungkan.",
                "success"
            );

            // Form belum terhubung ke backend/email.
            // Karena itu, jangan mengklaim pesan telah terkirim.

            contactForm.reset();

        });

    }


    /* ==================================================
       9. NOTIFICATION SYSTEM
    ================================================== */

    function showNotification(message, type = "success") {

        // Hapus notifikasi lama jika masih ada
        const oldNotification =
            document.querySelector(".custom-notification");

        if (oldNotification) {
            oldNotification.remove();
        }

        // Membuat elemen notifikasi
        const notification = document.createElement("div");

        notification.className =
            `custom-notification ${type}`;

        notification.setAttribute("role", "status");
        notification.setAttribute("aria-live", "polite");

        const icon =
            type === "success"
                ? "fa-circle-check"
                : "fa-circle-exclamation";

        notification.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
            <button type="button" aria-label="Tutup notifikasi">
                &times;
            </button>
        `;

        document.body.appendChild(notification);

        // Tombol menutup notifikasi
        notification.querySelector("button").addEventListener(
            "click",
            function () {
                notification.remove();
            }
        );

        // Menghapus notifikasi otomatis
        setTimeout(function () {

            notification.classList.add("hide");

            setTimeout(function () {
                notification.remove();
            }, 300);

        }, 4500);

    }


    /* ==================================================
       10. BACK TO TOP BUTTON
    ================================================== */

    // Membuat tombol secara otomatis
    const backToTop = document.createElement("button");

    backToTop.className = "back-to-top";

    backToTop.innerHTML =
        '<i class="fas fa-arrow-up"></i>';

    backToTop.setAttribute(
        "aria-label",
        "Kembali ke atas"
    );

    document.body.appendChild(backToTop);


    // CSS tambahan untuk tombol dan notifikasi
    const additionalStyle = document.createElement("style");

    additionalStyle.textContent = `

        /* Back To Top */

        .back-to-top {
            position: fixed;
            right: 30px;
            bottom: 30px;

            width: 48px;
            height: 48px;

            display: grid;
            place-items: center;

            background: #D6A62E;
            color: #101010;

            border: none;
            border-radius: 8px;

            font-size: 17px;

            cursor: pointer;

            opacity: 0;
            visibility: hidden;
            transform: translateY(15px);

            transition: all 0.35s ease;

            z-index: 999;
        }

        .back-to-top.show {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        .back-to-top:hover {
            background: #E8B83F;
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(214, 166, 46, 0.2);
        }


        /* Notification */

        .custom-notification {
            position: fixed;
            top: 100px;
            right: 25px;

            max-width: min(380px, calc(100vw - 40px));

            display: flex;
            align-items: center;
            gap: 12px;

            padding: 17px 20px;

            background: #202020;
            color: #FFFFFF;

            border: 1px solid rgba(214, 166, 46, 0.5);
            border-radius: 8px;

            font-size: 13px;

            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);

            z-index: 2000;

            animation: notificationIn 0.4s ease;
            transition: opacity 0.3s ease, transform 0.3s ease;
        }

        .custom-notification > i {
            color: #D6A62E;
            font-size: 20px;
            flex-shrink: 0;
        }

        .custom-notification > span {
            flex: 1;
        }

        .custom-notification button {
            background: transparent;
            color: #AAAAAA;
            font-size: 22px;
            cursor: pointer;
        }

        .custom-notification button:hover {
            color: #D6A62E;
        }

        .custom-notification.error {
            border-color: #D66B4A;
        }

        .custom-notification.error > i {
            color: #D66B4A;
        }

        .custom-notification.hide {
            opacity: 0;
            transform: translateX(30px);
        }

        @keyframes notificationIn {
            from {
                opacity: 0;
                transform: translateX(30px);
            }

            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @media screen and (max-width: 480px) {
            .back-to-top {
                right: 18px;
                bottom: 18px;
                width: 42px;
                height: 42px;
            }

            .custom-notification {
                right: 15px;
                top: 85px;
            }
        }

    `;

    document.head.appendChild(additionalStyle);


    // Mengatur visibilitas tombol berdasarkan posisi scroll
    function backToTopVisibility() {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

    window.addEventListener("scroll", backToTopVisibility);


    // Kembali ke section beranda
    backToTop.addEventListener("click", function () {

        const homeSection = document.getElementById("beranda");

        if (homeSection) {

            const headerHeight = header.offsetHeight;

            const homePosition =
                homeSection.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({
                top: homePosition,
                behavior: "smooth"
            });

        }

    });


    /* ==================================================
       11. DYNAMIC COPYRIGHT YEAR
    ================================================== */

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* ==================================================
       12. INITIALIZATION
    ================================================== */

    // Memastikan tombol Back To Top memiliki status yang benar
    backToTopVisibility();

    console.log(
        "%c Welcome to Ulil Abshor's Personal Website! ",
        "background: #D6A62E; color: #101010; padding: 8px; font-weight: bold;"
    );

});
