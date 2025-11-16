// script.js



// Nav bar -------------------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("menu-icon");
  const closeIcon = document.getElementById("close-icon");
  const header = document.getElementById("main-header");
  const navLinks = document.querySelectorAll(".nav-link");

  // Toggle mobile menu
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", !expanded);

    if (expanded) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  function openMobileMenu() {
    mobileMenu.classList.remove("max-h-0");
    mobileMenu.classList.add("max-h-screen");
    menuIcon.classList.add("hidden");
    closeIcon.classList.remove("hidden");
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove("max-h-screen");
    mobileMenu.classList.add("max-h-0");
    menuIcon.classList.remove("hidden");
    closeIcon.classList.add("hidden");
  }

  // Close mobile menu when clicking a link
  document.querySelectorAll("#mobile-menu .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll effect for header & scroll spy
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("bg-white/80", "backdrop-blur-md", "shadow-md");
    } else {
      header.classList.remove("bg-white/80", "backdrop-blur-md", "shadow-md");
    }

    // Highlight active nav link
    let current = "";
    document.querySelectorAll("section[id]").forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("text-accent", "font-semibold");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("text-accent", "font-semibold");
      }
    });
  });
});



//Typed.js Script ..............................................................
  document.addEventListener("DOMContentLoaded", function () {
    new Typed("#typed-text", {
      strings: ["Empowering Your Business with Expert Assistance"],
      typeSpeed: 50,
      startDelay: 500,
      showCursor: true,
      cursorChar: '|',
      loop: false,
      onComplete: (self) => {
        self.cursor.remove(); // removes cursor after typing finishes

        // Animate paragraph first
        const para = document.getElementById("hero-paragraph");
        para.classList.remove("opacity-0", "translate-y-4");
        para.classList.add("opacity-100", "translate-y-0");

        // Animate buttons after slight delay
        setTimeout(() => {
          const buttons = document.getElementById("hero-buttons");
          buttons.classList.remove("opacity-0", "translate-y-4");
          buttons.classList.add("opacity-100", "translate-y-0");
        }, 400); // 400ms delay for staggered effect
      }
    });
  });

  // For parallax section animation ........................................
  document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("opacity-0", "translate-y-5");
          entry.target.classList.add("opacity-100", "translate-y-0");
        }
      },
      {
        threshold: 1,
      }
    );

    const content = document.querySelector(".parallax-content");
    if (content) observer.observe(content);
  });


  // Subscribe script .....................................................
$(document).ready(function () {
  $('#mc-form').submit(function (e) {
    e.preventDefault();

    var $form = $(this);
    var $response = $('#mc-response');
    var $button = $('#mc-submit');
    var $btnText = $('#mc-btn-text');
    var $spinner = $('#mc-spinner');
    var email = $('#mce-EMAIL').val().trim();

    // --- Inline email validation ---
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      $response.text("⚠️ Please enter a valid email address.")
               .removeClass("text-green-600 opacity-0")
               .addClass("text-red-600 opacity-100");

      setTimeout(function () {
        $response.removeClass("opacity-100").addClass("opacity-0");
      }, 4000);
      return; // Stop form submission
    }

    // Show spinner & disable button
    $btnText.text("Subscribing...");
    $spinner.removeClass("hidden");
    $button.prop("disabled", true);

    $.ajax({
      type: 'GET',
      url: $form.attr('action'),
      data: $form.serialize(),
      dataType: 'jsonp',
      contentType: "application/json; charset=utf-8",
      success: function (data) {
        let message = "";
        let rawMsg = data.msg || "";
        let cleanMsg = rawMsg.replace(/(<([^>]+)>)/gi, "").trim();

        if (data.result === "success") {
          message = "🎉 Thank you for subscribing! Please check your email to confirm.";
          $response.removeClass("text-red-600").addClass("text-green-600");
          $form[0].reset();
        } else {
          if (cleanMsg.includes("is already subscribed")) {
            message = "⚠️ This email is already subscribed.";
          } else if (cleanMsg.includes("valid email")) {
            message = "⚠️ Please enter a valid email address.";
          } else {
            message = "⚠️ " + cleanMsg;
          }
          $response.removeClass("text-green-600").addClass("text-red-600");
        }

        // Show message with fade-in
        $response.text(message).removeClass("opacity-0").addClass("opacity-100");

        // Auto-hide after 5 seconds
        setTimeout(function () {
          $response.removeClass("opacity-100").addClass("opacity-0");
        }, 5000);
      },
      error: function () {
        $response.text("❌ An error occurred. Please try again.")
                 .removeClass("text-green-600 opacity-0")
                 .addClass("text-red-600 opacity-100");

        setTimeout(function () {
          $response.removeClass("opacity-100").addClass("opacity-0");
        }, 5000);
      },
      complete: function () {
        // Reset button
        $btnText.text("Subscribe");
        $spinner.addClass("hidden");
        $button.prop("disabled", false);
      }
    });
  });
});

  // EmailJs script .....................................................
document.addEventListener("DOMContentLoaded", () => {
  (function() {
    emailjs.init("9Fw3-NfYvi-o4yreu"); // Replace with your EmailJS Public Key
  })();

  const showToast = (message, type = "success") => {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");

    toast.className = `px-4 py-3 rounded-lg shadow-lg text-white 
      ${type === "success" ? "bg-green-600" : "bg-red-600"}`;
    toast.textContent = message;

    container.appendChild(toast);

    // Remove toast after 3 seconds
    setTimeout(() => {
      toast.classList.add("opacity-0", "transition", "duration-500");
      setTimeout(() => toast.remove(), 500);
    }, 3000);
  };

  document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();
    
    emailjs.sendForm("service_ibtcjod", "template_04s830t", this)
      .then(() => {
        showToast("✅ Message sent successfully!", "success");
        this.reset(); // clear form
      }, (error) => {
        showToast("❌ Failed to send message. Please try again.", "error");
        console.error("EmailJS Error:", error);
      });
  });
});

// Calendly, Get Started script .....................................................
// Simple toast function
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");

  toast.className = `px-4 py-3 rounded-lg shadow-lg text-white transition duration-500 opacity-0 
    ${type === "success" ? "bg-green-600" : "bg-red-600"}`;
  toast.textContent = message;

  container.appendChild(toast);

  // Fade in
  setTimeout(() => toast.classList.remove("opacity-0"), 100);

  // Remove after 3s
  setTimeout(() => {
    toast.classList.add("opacity-0");
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

// Attach Calendly to all [data-calendly] buttons
document.querySelectorAll("[data-calendly]").forEach(button => {
  button.addEventListener("click", () => {
    Calendly.initPopupWidget({
      url: "https://calendly.com/assistary1/30min", // replace with your Calendly link
      prefill: {},
      utm: {}
    });
  });
});

// Listen globally for Calendly booking completion
window.addEventListener("message", function (e) {
  if (e.data.event && e.data.event === "calendly.event_scheduled") {
    showToast("✅ Your meeting has been booked!");
    Calendly.closePopupWidget(); // auto-close popup
  }
});

// sign Up button script .....................................................
// script.js
// requires jQuery to be loaded before this file

// simple toast
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `px-4 py-2 rounded-lg shadow-lg text-white transition-opacity duration-300
    ${type === "success" ? "bg-green-600" : "bg-red-600"}`;
  toast.textContent = message;
  container.appendChild(toast);

  // fade & remove
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

$(document).ready(function () {
  const $modal = $("#signup-modal");
  const $form = $("#mc-form"); // ensure your form has id="mc-form"
  const $response = $("#mc-response");

  // ---------- Open modal for any element with data-signup ----------
  document.querySelectorAll("[data-signup]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      $response.text("").removeClass("text-red-600 text-green-600").addClass("opacity-0");
      $modal.removeClass("hidden");           // show
      $("body").addClass("overflow-hidden");  // prevent background scroll
    });
  });

  // ---------- Close modal ----------
  $("#close-modal").on("click", function () {
    $modal.addClass("hidden");
    $("body").removeClass("overflow-hidden");
  });

  // click outside content to close
  $modal.on("click", function (e) {
    if (e.target === this) {
      $modal.addClass("hidden");
      $("body").removeClass("overflow-hidden");
    }
  });

  // ESC to close
  $(document).on("keydown", function (e) {
    if (e.key === "Escape" && !$modal.hasClass("hidden")) {
      $modal.addClass("hidden");
      $("body").removeClass("overflow-hidden");
    }
  });

  // ---------- Form submit with phone validation + Mailchimp JSONP ----------
  $form.on("submit", function (e) {
    e.preventDefault();

    const $btn = $form.find("button[type='submit']");
    const originalBtnText = $btn.text();

    // Inline phone validation (optional field)
    const phoneRaw = $.trim($form.find("input[name='PHONE']").val() || "");
    const phoneNorm = phoneRaw.replace(/[\s\-\(\)]/g, ""); // strip common separators
    const phoneRegex = /^\+?\d{7,15}$/; // optional +, digits only, 7-15 digits

    if (phoneRaw && !phoneRegex.test(phoneNorm)) {
      const message = "⚠️ Please enter a valid phone number (digits only, 7–15 characters).";
      $response.text(message).removeClass("text-green-600 opacity-0").addClass("text-red-600 opacity-100");
      showToast(message, "error");
      return;
    }

    // disable button / show "working"
    $btn.prop("disabled", true).text("Signing up...");

    // Use the Mailchimp JSONP URL (keep the &c=? at the end)
    const mcUrl = $form.attr("action") ||
      "https://us9.list-manage.com/subscribe/post-json?u=2817204dc95294263bad59469&id=be8a56ba5e&c=?";

    $.ajax({
      type: "GET",
      url: mcUrl,
      data: $form.serialize(),
      dataType: "jsonp",
      contentType: "application/json; charset=utf-8",
      success: function (data) {
        // clean the returned message from HTML tags
        const rawMsg = data.msg || "";
        const cleanMsg = rawMsg.replace(/(<([^>]+)>)/gi, "").trim();
        let message = "";

        if (data.result === "success") {
          message = "🎉 Thank you for signing up! Please check your email to confirm.";
          $response.removeClass("text-red-600").addClass("text-green-600");
          $form[0].reset();
          showToast("Signed up! Check your email.", "success");

          // close modal with small fade
          setTimeout(() => {
            $modal.addClass("hidden");
            $("body").removeClass("overflow-hidden");
          }, 1400);

        } else {
          // Ignore Mailchimp's transient first reply: "0 - Please enter a valid email address"
          if (cleanMsg.startsWith("0 - Please enter a valid email address")) {
            // do nothing (ignore glitchy transient message)
            return;
          }

          if (cleanMsg.includes("is already subscribed")) {
            message = "⚠️ This email is already subscribed.";
          } else if (cleanMsg.toLowerCase().includes("valid email") || cleanMsg.toLowerCase().includes("enter a valid")) {
            message = "⚠️ Please enter a valid email address.";
          } else {
            message = "⚠️ " + cleanMsg;
          }

          $response.removeClass("text-green-600").addClass("text-red-600");
          showToast(message, "error");
        }

        $response.text(message).removeClass("opacity-0").addClass("opacity-100");
        // auto-hide response after 5s
        setTimeout(() => $response.removeClass("opacity-100").addClass("opacity-0"), 5000);
      },
      error: function () {
        const message = "❌ An error occurred. Please try again.";
        $response.text(message).removeClass("text-green-600 opacity-0").addClass("text-red-600 opacity-100");
        showToast(message, "error");
        setTimeout(() => $response.removeClass("opacity-100").addClass("opacity-0"), 5000);
      },
      complete: function () {
        $btn.prop("disabled", false).text(originalBtnText);
      }
    });
  });
});


  // Open modal ..-------------------------------------------------------------------------------------------
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");

  // animate fade-in
  setTimeout(() => {
    modal.classList.remove("opacity-0");
    modal.querySelector("div").classList.remove("scale-95");
    modal.querySelector("div").classList.add("scale-100");
  }, 10);
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);

  // animate fade-out
  modal.classList.add("opacity-0");
  modal.querySelector("div").classList.remove("scale-100");
  modal.querySelector("div").classList.add("scale-95");

  setTimeout(() => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
  }, 300); // match duration-300
}

// Open modal
document.querySelectorAll("[data-modal]").forEach(btn => {
  btn.addEventListener("click", () => {
    openModal(btn.getAttribute("data-modal"));
  });
});

// Close modal (via button)
document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {
    closeModal(btn.getAttribute("data-close"));
  });
});

// Close when clicking outside content
document.querySelectorAll("#privacy-modal, #terms-modal").forEach(modal => {
  modal.addEventListener("click", e => {
    if (e.target === modal) {
      closeModal(modal.id);
    }
  });
});

// Open modal -------------------------------------------------------- for or Mission, Vision and Values
document.querySelectorAll("[data-modal]").forEach(btn => {
  btn.addEventListener("click", () => {
    openModal(btn.getAttribute("data-modal"));
  });
});

// Close modal (via button)
document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {
    closeModal(btn.getAttribute("data-close"));
  });
});

// Close when clicking outside
document.querySelectorAll("#privacy-modal, #terms-modal, #mission-modal, #vision-modal, #values-modal").forEach(modal => {
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal(modal.id);
  });
});



// Open modal -------------------------------------------------------- for or careers

const careersLink = document.getElementById("careersLink");
const careersModal = document.getElementById("careersModal");
const closeCareers = document.getElementById("closeCareers");

const jobListings = document.getElementById("jobListings");
const applicationForm = document.getElementById("applicationForm");
const applicationSuccess = document.getElementById("applicationSuccess");

const backToJobs = document.getElementById("backToJobs");
const backToJobsAfterSuccess = document.getElementById("backToJobsAfterSuccess");

const jobTitleInput = document.getElementById("jobTitleInput");
const jobApplicationForm = document.getElementById("jobApplicationForm");
const submitBtn = document.getElementById("submitApplication");
const btnText = submitBtn.querySelector(".btnText");
const loader = submitBtn.querySelector(".loader");

// Open modal
careersLink.addEventListener("click", (e) => {
  e.preventDefault();
  careersModal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden"); // stop background scroll
});

// Close modal
closeCareers.addEventListener("click", () => {
  careersModal.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
  resetModal();
});

// Expand job descriptions
document.querySelectorAll(".expandJob").forEach((btn) => {
  btn.addEventListener("click", () => {
    const desc = btn.nextElementSibling;
    desc.classList.toggle("hidden");
    btn.textContent = desc.classList.contains("hidden") ? "+ Read More" : "- Show Less";
  });
});

// Apply button → show form
document.querySelectorAll(".applyBtn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const jobTitle = e.target.closest(".border").querySelector("h3").textContent;
    jobTitleInput.value = jobTitle;

    jobListings.classList.add("hidden");
    applicationForm.classList.remove("hidden");
  });
});

// Back to jobs
backToJobs.addEventListener("click", () => {
  applicationForm.classList.add("hidden");
  jobListings.classList.remove("hidden");
});

// Back after success
backToJobsAfterSuccess.addEventListener("click", () => {
  applicationSuccess.classList.add("hidden");
  jobListings.classList.remove("hidden");
});

// Submit application via Fetch
jobApplicationForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  btnText.textContent = "Submitting...";
  loader.classList.remove("hidden");
  submitBtn.disabled = true;

  const formData = new FormData(jobApplicationForm);

  try {
    const response = await fetch(jobApplicationForm.action, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      applicationForm.classList.add("hidden");
      applicationSuccess.classList.remove("hidden");
      jobApplicationForm.reset();
    } else {
      alert("❌ Something went wrong. Please try again.");
    }
  } catch (error) {
    alert("⚠️ Network error. Please try again.");
  } finally {
    btnText.textContent = "Submit";
    loader.classList.add("hidden");
    submitBtn.disabled = false;
  }
});

// Reset modal state
function resetModal() {
  jobListings.classList.remove("hidden");
  applicationForm.classList.add("hidden");
  applicationSuccess.classList.add("hidden");
}

//For Accessibility, Site Map and User Agreement--------------------------------------------------------------------------------
function setupModal(linkId, modalId, closeId) {
  const link = document.getElementById(linkId);
  const modal = document.getElementById(modalId);
  const closeBtn = document.getElementById(closeId);

  link.addEventListener("click", (e) => {
    e.preventDefault();
    modal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  });
}

// Initialize modals
setupModal("accessibilityLink", "accessibilityModal", "closeAccessibility");
setupModal("sitemapLink", "sitemapModal", "closeSitemap");
setupModal("userAgreementLink", "userAgreementModal", "closeUserAgreement");

