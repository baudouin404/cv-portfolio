document.addEventListener("DOMContentLoaded", () => {
    // Reveal Animations
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add("visible");
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });

    reveals.forEach((el) => observer.observe(el));

    // Navbar Scroll Background
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 60);
        }
    });

    // Theme Toggle
    const themeBtn = document.getElementById("theme-toggle");
    const htmlEl = document.documentElement;
    let isDark = true;

    themeBtn.addEventListener("click", () => {
        isDark = !isDark;
        htmlEl.setAttribute("data-theme", isDark ? "dark" : "light");
        themeBtn.textContent = isDark ? "☀️" : "🌙";
    });

    // Portfolio Data & Filtering
    const portfolioGrid = document.getElementById("portfolio-grid");
    const filterBtns = document.querySelectorAll(".filter-btn");

    const projects = [
        { cat: "web", name: "Application DGFOMR", type: "Développement Web", icon: "WEB", label: "Application Laravel" },
        { cat: "branding", name: "GoLCoS — Logotype", type: "Branding · 1er Prix PNUD", icon: "LOGO", label: "Logotype GoLCoS" },
        { cat: "branding", name: "GENiUS — Branding Complet", type: "Design Graphique", icon: "BRAND", label: "GENiUS Informatique" },
        { cat: "api", name: "Banque d'APIs — Catalogue", type: "API SaaS", icon: "API", label: "fbaudouin.dev/apis" },
        { cat: "design", name: "COLIBRIS — Charte Graphique", type: "Identité Visuelle", icon: "UI", label: "COLIBRIS · PNUD" },
        { cat: "web", name: "NWAR COMPANY — Site Web", type: "Développement Web", icon: "NWAR", label: "nwar.company" },
        { cat: "branding", name: "Bity Wear Collection — Branding", type: "Design Graphique & Branding", icon: "BRAND", label: "Bity Wear Logo" },
        { cat: "design", name: "ESUP Jeunesse — Identité Visuelle", type: "Design Graphique", icon: "LOGO", label: "ESUP Jeunesse Logo" },
        { cat: "design", name: "Palais du Dolo Samo — Campagne Visuelle", type: "Design Graphique", icon: "UI", label: "Supports de communication" }
    ];

    function renderPortfolio(filter) {
        portfolioGrid.innerHTML = "";
        
        projects.forEach(project => {
            const isMatch = filter === "all" || project.cat === filter;
            
            const el = document.createElement("div");
            el.className = "portfolio-item reveal visible";
            
            // Adjust styles for non-matching items to mimic the React logic
            if (!isMatch) {
                el.style.opacity = "0.2";
                el.style.pointerEvents = "none";
                el.style.transform = "scale(0.98)";
            } else {
                el.style.opacity = "1";
                el.style.pointerEvents = "auto";
                el.style.transform = "scale(1)";
            }

            el.innerHTML = `
                <div class="portfolio-img-placeholder">
                    <div class="portfolio-placeholder-icon">${project.icon}</div>
                    <div class="portfolio-placeholder-label">${project.label}</div>
                </div>
                <div class="portfolio-overlay">
                    <div class="portfolio-cat">${project.type}</div>
                    <div class="portfolio-name">${project.name}</div>
                    <div class="portfolio-links">
                        <a href="#" class="portfolio-link">Plus de détails</a>
                    </div>
                </div>
            `;
            portfolioGrid.appendChild(el);
        });
    }

    // Initial render
    renderPortfolio("all");

    // Filter event listeners
    filterBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            // Update active class
            filterBtns.forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            
            // Filter grid
            const filter = e.target.getAttribute("data-filter");
            renderPortfolio(filter);
        });
    });

    // Smooth anchor scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
