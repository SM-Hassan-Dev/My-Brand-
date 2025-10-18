// js/script.js
document.addEventListener("DOMContentLoaded", function () {
  // ===== Product Modal Handling (only if productModal exists) =====
  const productModal = document.getElementById("productModal");
  if (productModal) {
    productModal.addEventListener("show.bs.modal", function (event) {
      const button = event.relatedTarget;
      const title = button?.getAttribute("data-title") ?? "Product";
      const desc = button?.getAttribute("data-desc") ?? "";
      const img = button?.getAttribute("data-img") ?? "";

      const modalTitle = productModal.querySelector(".modal-title");
      const modalDesc = productModal.querySelector("#modalDesc");
      const modalImg = productModal.querySelector("#modalImg");

      if (modalTitle) modalTitle.textContent = title;
      if (modalDesc) modalDesc.textContent = desc;
      if (modalImg) modalImg.src = img;
    });
  }

  // ===== Contact Form Validation + Success Modal (only on contact page) =====
  const contactForm = document.getElementById("contactForm");
  const successModalEl = document.getElementById("successModal");
  if (contactForm) {
    const successModal = successModalEl ? new bootstrap.Modal(successModalEl) : null;

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = (document.getElementById("name")?.value || "").trim();
      const email = (document.getElementById("email")?.value || "").trim();
      const message = (document.getElementById("message")?.value || "").trim();

      // Regex rules
      const nameRegex = /^[A-Za-z\s]{3,}$/;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const messageRegex = /^.{10,}$/;

      if (!nameRegex.test(name)) {
        // friendly inline feedback using alert for simplicity
        alert("Please enter a valid name (at least 3 letters).");
        return;
      }
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }
      if (!messageRegex.test(message)) {
        alert("Message must be at least 10 characters long.");
        return;
      }

      // show sweet modal
      if (successModal) {
        setTimeout(() => successModal.show(), 250);
      } else {
        alert("Message sent successfully!");
      }

      contactForm.reset();
    });
  }

  // ===== Back to Top button =====
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", function () {
      backToTop.style.display = window.scrollY > 300 ? "block" : "none";
    });
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ===== Auto Year =====
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // ===== Smooth in-page scroll for anchor links (only affects same-page anchors) =====
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#" || href === null) return;
      // Only handle same-page anchors (not other pages)
      if (href.startsWith("#") && document.querySelector(href)) {
        e.preventDefault();
        const target = document.querySelector(href);
        const offset = 70; // navbar height
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  // small accessibility: focus outlines when using keyboard
  document.body.addEventListener('keyup', function(e){
    if (e.key === 'Tab') document.documentElement.classList.add('show-focus');
  }, { once: true });
});
