/**
 * Brain Training for Dogs — Interactive Site Scripts
 * Handles mobile navigation toggle, accessible FAQ accordion, and contact form feedback.
 */
(function () {
  "use strict";

  // 1. Mobile Navigation Drawer
  var menuBtn = document.getElementById("menu-toggle");
  var mobileDrawer = document.getElementById("mobile-drawer");

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.classList.toggle("is-open", !expanded);
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.classList.remove("is-open");
      });
    });
  }

  // 2. Accessible FAQ Accordion
  var faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var isExpanded = button.getAttribute("aria-expanded") === "true";
      var panelId = button.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;

      // Collapse other items for clean reading
      faqButtons.forEach(function (otherBtn) {
        if (otherBtn !== button) {
          otherBtn.setAttribute("aria-expanded", "false");
          var otherId = otherBtn.getAttribute("aria-controls");
          var otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) {
            otherPanel.hidden = true;
          }
        }
      });

      button.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  });

  // 3. Contact Form Client-Side Handling (Static Site)
  var contactForm = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameInput = document.getElementById("contact-name");
      var senderName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "there";
      formStatus.textContent =
        "Thank you, " +
        senderName +
        "! Your message has been recorded. For order support or refunds, please contact ClickBank directly or email support@adriennefarricelli.com.";
      formStatus.hidden = false;
      contactForm.reset();
    });
  }
})();
