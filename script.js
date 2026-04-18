/* ========================================
   JaneShares Landing Page — Scripts
   ======================================== */

(function () {
	"use strict";

	// ---- Navbar scroll effect ----
	const navbar = document.getElementById("navbar");
	const announcementBar = document.getElementById("announcementBar");
	const siteToast = document.getElementById("siteToast");
	const underConstructionMessage = "Site is still under construction.";
	let siteToastTimer = 0;

	function handleScroll() {
		const scrollY = window.scrollY;
		navbar.classList.toggle("scrolled", scrollY > 20);
	}

	window.addEventListener("scroll", handleScroll, { passive: true });

	// ---- Mobile hamburger menu ----
	const hamburger = document.getElementById("hamburger");
	const mobileMenu = document.getElementById("mobileMenu");

	if (hamburger && mobileMenu) {
		hamburger.addEventListener("click", function () {
			mobileMenu.classList.toggle("active");
			hamburger.classList.toggle("open");
		});

		// Close mobile menu on link click
		mobileMenu.querySelectorAll("a").forEach(function (link) {
			link.addEventListener("click", function () {
				mobileMenu.classList.remove("active");
				hamburger.classList.remove("open");
			});
		});
	}

	// ---- Intersection Observer — fade-in animations ----
	const fadeEls = document.querySelectorAll(".fade-in");

	if ("IntersectionObserver" in window) {
		const observer = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) {
						entry.target.classList.add("visible");
						observer.unobserve(entry.target);
					}
				});
			},
			{
				threshold: 0.15,
				rootMargin: "0px 0px -40px 0px"
			}
		);

		fadeEls.forEach(function (el) {
			observer.observe(el);
		});
	} else {
		// Fallback: just show everything
		fadeEls.forEach(function (el) {
			el.classList.add("visible");
		});
	}

	// ---- Email form handling ----
	function handleFormSubmit(form) {
		form.noValidate = true;

		form.addEventListener("submit", function (e) {
			e.preventDefault();
			showSiteToast(underConstructionMessage);
		});
	}

	var heroForm = document.getElementById("heroForm");
	var finalForm = document.getElementById("finalForm");
	if (heroForm) handleFormSubmit(heroForm);
	if (finalForm) handleFormSubmit(finalForm);

	// ---- Book spotlight cart feedback ----
	var bookCartButton = document.getElementById("bookCartButton");
	var bookCartHearts = document.getElementById("bookCartHearts");

	if (bookCartButton && bookCartHearts) {
		bookCartButton.addEventListener("click", function () {
			burstBookHearts(bookCartHearts);
			showSiteToast(underConstructionMessage);
			window.open("https://janeshares.gumroad.com/", "_blank", "noopener");
		});
	}

	function burstBookHearts(container) {
		var heartConfigs = [
			{ x: -36, y: -54, scale: 0.8, delay: "0ms" },
			{ x: -16, y: -72, scale: 1, delay: "40ms" },
			{ x: 8, y: -64, scale: 0.9, delay: "80ms" },
			{ x: 28, y: -82, scale: 1.05, delay: "20ms" },
			{ x: 48, y: -58, scale: 0.85, delay: "100ms" }
		];

		heartConfigs.forEach(function (config) {
			var heart = document.createElement("span");
			heart.className = "book-spotlight__heart";
			heart.textContent = "❤";
			heart.style.setProperty("--heart-x", config.x + "px");
			heart.style.setProperty("--heart-y", config.y + "px");
			heart.style.setProperty("--heart-scale", String(config.scale));
			heart.style.animationDelay = config.delay;
			container.appendChild(heart);

			window.setTimeout(function () {
				heart.remove();
			}, 1100);
		});
	}

	function showSiteToast(message) {
		if (!siteToast) return;

		siteToast.textContent = message;
		siteToast.classList.add("is-visible");
		window.clearTimeout(siteToastTimer);
		siteToastTimer = window.setTimeout(function () {
			siteToast.classList.remove("is-visible");
		}, 2600);
	}

	// ---- Smooth scroll for anchor links ----
	document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
		anchor.addEventListener("click", function (e) {
			var targetId = this.getAttribute("href");
			if (targetId === "#") return;
			var target = document.querySelector(targetId);
			if (target) {
				e.preventDefault();
				var offset = 0;
				if (announcementBar) offset += announcementBar.offsetHeight;
				if (navbar) offset += navbar.offsetHeight;
				var top = target.getBoundingClientRect().top + window.scrollY - offset;
				window.scrollTo({ top: top, behavior: "smooth" });
			}
		});
	});
})();
