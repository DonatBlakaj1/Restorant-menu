// Translations Dictionary
const translations = {
    de: {
        navHome: "Startseite",
        navAbout: "Über Uns",
        navMenu: "Frühstück & Tapas",
        navGallery: "Galerie",
        navRes: "Reservierung",
        heroSub: "Willkommen bei",
        heroDesc: "Restaurant & Bar in Iserlohn. Genießen Sie unser Frühstück, exzellente Tapas und eine gemütliche Atmosphäre.",
        heroBtn: "Tisch Reservieren",
        aboutTitle: "Unser Ambiente",
        aboutLead: "Rustikaler Charme, warmes Licht und echte Gastfreundschaft.",
        aboutP1: "Bei La Sejoro erwartet Sie eine einzigartige Kombination aus rustikalem Mauerwerk, gemütlichen Holzmöbeln und liebevollen Details wie Kakteen und Fässern, die Ihnen ein echtes Urlaubsgefühl vermitteln.",
        aboutP2: "Ob für ein entspanntes Frühstück von Dienstag bis Samstag oder einen gemütlichen Abend an der Bar – wir freuen uns auf Ihren Besuch in der Von-Scheibler-Straße 7.",
        visitUs: "Kommen Sie vorbei",
        menuTitle: "Unser Frühstück",
        menuSubtitle: "Dienstag bis Samstag 9:00 - 12:00 Uhr",
        filterAll: "Alle",
        filterTapas: "Frühstücks-Tapas",
        filterClassic: "Klassiker & Brot",
        filterDrinks: "Getränke",
        tapas1: "Rührei oder Spiegelei",
        tapas1d: "Frisch zubereitet aus Landeiern.",
        tapas2: "Tomate mit Burrata",
        tapas2d: "Frische Tomaten, cremiger Burrata, Olivenöl.",
        tapas3: "Serrano Schinken",
        tapas3d: "Feinster luftgetrockneter spanischer Schinken.",
        tapas4: "Avocado & Lachs",
        tapas4d: "Frische Avocado (3,20 €) und feiner Lachs (6,50 €).",
        classic1: "Großes Frühstück",
        classic1d: "Normale Brötchen, Körnerbrötchen, Serrano-Schinken, gekochter Schinken, Salami, Putenbrust, Gouda, Manchego, Pistacchio-Käse, Gurke, Tomate, Marmeladen, Butter, Ei, Kaffee/Tee.",
        classic2: "Brötchen & Croissant",
        classic2d: "Normales Brötchen (1,00 €), Körnerbrötchen (2,00 €), Croissant (2,80 €).",
        classic3: "Käse Variation",
        classic3d: "Manchego Käse oder Pistacchio Käse.",
        classic4: "Süßes & Gesundes",
        classic4d: "Müsli Bowl (4,90 €), Obstsalat (4,90 €), Dreierlei Marmelade (2,90 €).",
        drink1: "Orangensaft",
        drink1d: "Frisch gepresst, 0,2l.",
        drink2: "Prosecco",
        drink2d: "Ein Glas zum Anstoßen, 0,1l.",
        openTitle: "Unsere",
        openSubtitle: "Öffnungszeiten",
        mon: "Montag",
        monTime: "Geschlossen",
        tue: "Dienstag",
        wed: "Mittwoch",
        thu: "Donnerstag",
        fri: "Freitag",
        sat: "Samstag",
        sun: "Sonntag",
        sunTime: "Geschlossen",
        payTitle: "Verfügbare",
        paySubtitle: "Zahlungsmöglichkeiten",
        payCash: "Barzahlung",
        payContact: "Kontaktlos",
        locTitle: "Standort",
        galleryTitle: "Impressionen",
        resTitle: "Tisch<br>Reservieren",
        resDesc: "Buchen Sie Ihren Tisch bei La Sejoro. Ihre Reservierungsanfrage wird direkt per E-Mail an uns gesendet.",
        callUs: "Rufen Sie an:",
        emailUs: "Schreiben Sie uns:",
        formName: "Ihr Name",
        formEmail: "E-Mail Adresse",
        formPhone: "Telefonnummer",
        formTime: "Uhrzeit",
        optBreak1: "09:00 (Frühstück)",
        optBreak2: "10:00 (Frühstück)",
        optBreak3: "11:00 (Frühstück)",
        optPersons: "Anzahl Personen",
        opt1: "1 Person",
        opt2: "2 Personen",
        opt3: "3 Personen",
        opt4: "4 Personen",
        opt5: "5 Personen",
        opt6: "6+ Personen (Bitte anrufen)",
        btnSubmit: "Reservierung anfragen"
    },
    en: {
        navHome: "Home",
        navAbout: "About Us",
        navMenu: "Breakfast & Tapas",
        navGallery: "Gallery",
        navRes: "Reservation",
        heroSub: "Welcome to",
        heroDesc: "Restaurant & Bar in Iserlohn. Enjoy our breakfast, excellent tapas, and a cozy atmosphere.",
        heroBtn: "Book a Table",
        aboutTitle: "Our Ambiance",
        aboutLead: "Rustic charm, warm light, and genuine hospitality.",
        aboutP1: "At La Sejoro, you can expect a unique combination of rustic masonry, cozy wooden furniture, and lovely details like cacti and barrels that give you a real holiday feeling.",
        aboutP2: "Whether for a relaxed breakfast from Tuesday to Saturday or a cozy evening at the bar – we look forward to your visit at Von-Scheibler-Straße 7.",
        visitUs: "Visit Us",
        menuTitle: "Our Breakfast",
        menuSubtitle: "Tuesday to Saturday 9:00 AM - 12:00 PM",
        filterAll: "All",
        filterTapas: "Breakfast Tapas",
        filterClassic: "Classics & Bread",
        filterDrinks: "Drinks",
        tapas1: "Scrambled or Fried Eggs",
        tapas1d: "Freshly prepared from free-range eggs.",
        tapas2: "Tomato with Burrata",
        tapas2d: "Fresh tomatoes, creamy burrata, olive oil.",
        tapas3: "Serrano Ham",
        tapas3d: "Finest air-dried Spanish ham.",
        tapas4: "Avocado & Salmon",
        tapas4d: "Fresh avocado (3.20 €) and fine salmon (6.50 €).",
        classic1: "Large Breakfast",
        classic1d: "Rolls, wholemeal rolls, Serrano ham, cooked ham, salami, turkey breast, Gouda, Manchego, Pistacchio cheese, cucumber, tomato, jams, butter, egg, coffee/tea.",
        classic2: "Rolls & Croissant",
        classic2d: "Normal roll (1.00 €), wholemeal roll (2.00 €), croissant (2.80 €).",
        classic3: "Cheese Variation",
        classic3d: "Manchego cheese or Pistacchio cheese.",
        classic4: "Sweet & Healthy",
        classic4d: "Muesli Bowl (4.90 €), Fruit salad (4.90 €), Three kinds of jam (2.90 €).",
        drink1: "Orange Juice",
        drink1d: "Freshly squeezed, 0.2l.",
        drink2: "Prosecco",
        drink2d: "A glass to toast, 0.1l.",
        openTitle: "Our",
        openSubtitle: "Opening Hours",
        mon: "Monday",
        monTime: "Closed",
        tue: "Tuesday",
        wed: "Wednesday",
        thu: "Thursday",
        fri: "Friday",
        sat: "Saturday",
        sun: "Sunday",
        sunTime: "Closed",
        payTitle: "Available",
        paySubtitle: "payment options",
        payCash: "Cash",
        payContact: "Contactless",
        locTitle: "Location",
        galleryTitle: "Impressions",
        resTitle: "Book<br>Your Table",
        resDesc: "Book your table at La Sejoro. Your reservation request will be sent directly to us via email.",
        callUs: "Call Us:",
        emailUs: "Email Us:",
        formName: "Your Name",
        formEmail: "Email Address",
        formPhone: "Phone Number",
        formTime: "Time",
        optBreak1: "09:00 AM (Breakfast)",
        optBreak2: "10:00 AM (Breakfast)",
        optBreak3: "11:00 AM (Breakfast)",
        optPersons: "Number of Persons",
        opt1: "1 Person",
        opt2: "2 Persons",
        opt3: "3 Persons",
        opt4: "4 Persons",
        opt5: "5 Persons",
        opt6: "6+ Persons (Please call)",
        btnSubmit: "Request Reservation"
    }
};

let currentLang = 'de';

document.addEventListener('DOMContentLoaded', () => {
    // Preloader
    setTimeout(() => {
        const preloader = document.querySelector('.preloader');
        if(preloader) preloader.classList.add('hidden');
    }, 2000); 

    // Custom Cursor (Only for desktop)
    if(window.innerWidth > 1024) {
        const cursor = document.querySelector('.cursor');
        const cursorFollower = document.querySelector('.cursor-follower');
        const interactiveElements = document.querySelectorAll('a, button, input, select');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 50);
        });

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                cursorFollower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                cursorFollower.classList.remove('hover');
            });
        });
    }

    // Parallax Effects
    window.addEventListener('scroll', () => {
        const scroll = window.scrollY;
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) heroBg.style.transform = `translateY(${scroll * 0.4}px)`;

        const parallaxTexts = document.querySelectorAll('.parallax');
        parallaxTexts.forEach(text => {
            const speed = text.getAttribute('data-speed');
            text.style.transform = `translateY(${scroll * speed}px)`;
        });

        const imgWrappers = document.querySelectorAll('.img-parallax');
        imgWrappers.forEach(wrapper => {
            const rect = wrapper.getBoundingClientRect();
            const img = wrapper.querySelector('img');
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                let progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
                img.style.transform = `translateY(${-20 + (progress * 40)}%)`;
            }
        });

        const nav = document.querySelector('.navbar');
        if (nav) {
            if (scroll > 50) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        }
    });

    // Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('active'));
    }

    // Menu Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            menuItems.forEach(item => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                item.style.transition = '0.3s ease';
                
                setTimeout(() => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        void item.offsetWidth;
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    } else {
                        item.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // Language Toggle
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'de' ? 'en' : 'de';
            langBtn.innerText = currentLang === 'de' ? 'EN' : 'DE';
            
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[currentLang][key]) {
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                        el.placeholder = translations[currentLang][key];
                    } else {
                        el.innerHTML = translations[currentLang][key];
                    }
                }
                
                // Update nav-link data-text attribute for hover effect
                if(el.classList.contains('nav-link')) {
                    el.setAttribute('data-text', translations[currentLang][key]);
                }
            });
            
            // Set min date for reservation form
            const dateInput = document.getElementById('resDate');
            if (dateInput) {
                dateInput.min = new Date().toISOString().split('T')[0];
            }
        });
    }

    // Set min date for reservation form on load
    const dateInput = document.getElementById('resDate');
    if (dateInput) {
        dateInput.min = new Date().toISOString().split('T')[0];
    }
});
