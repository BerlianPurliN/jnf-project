"use strict";

(() => {
  const config =
    typeof SITE_CONFIG !== "undefined"
      ? SITE_CONFIG
      : {
          firmName: "Firma Hukum Nusantara & Rekan",
          waNumber: "6285730560388",
        };

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const fullNameInput = document.getElementById("full-name");
    const phoneInput = document.getElementById("phone");
    const emailInput = document.getElementById("email");
    const practiceAreaSelect = document.getElementById("practice-area");
    const messageInput = document.getElementById("message");
    const messageHint = document.getElementById("message-hint");
    const consentInput = document.getElementById("consent");
    const confirmationBox = document.getElementById("form-confirmation");
    const manualWaLink = document.getElementById("manual-wa-link");

    if (
      !fullNameInput ||
      !phoneInput ||
      !emailInput ||
      !practiceAreaSelect ||
      !messageInput ||
      !consentInput
    ) {
      return;
    }

    const errorMap = {
      fullName: document.getElementById("full-name-error"),
      phone: document.getElementById("phone-error"),
      email: document.getElementById("email-error"),
      practiceArea: document.getElementById("practice-area-error"),
      message: document.getElementById("message-error"),
      consent: document.getElementById("consent-error"),
    };

    const touchedState = {
      fullName: false,
      phone: false,
      email: false,
      practiceArea: false,
      message: false,
      consent: false,
    };

    const prefillPracticeArea = () => {
      const params = new URLSearchParams(window.location.search);
      const slug = (params.get("layanan") || "").trim().toLowerCase();
      if (!slug) return;

      const validValues = Array.from(practiceAreaSelect.options)
        .map((opt) => opt.value)
        .filter((val) => val !== "");

      if (validValues.includes(slug)) {
        practiceAreaSelect.value = slug;
      }
    };

    const setFieldError = (fieldEl, errorEl, errorMessage) => {
      if (errorMessage) {
        fieldEl.classList.add("is-invalid");
        fieldEl.setAttribute("aria-invalid", "true");
        if (errorEl) errorEl.textContent = errorMessage;
      } else {
        fieldEl.classList.remove("is-invalid");
        fieldEl.removeAttribute("aria-invalid");
        if (errorEl) errorEl.textContent = "";
      }
    };

    const validateFullName = (value) => {
      if (value.trim().length < 3) {
        return "Nama lengkap wajib diisi minimal 3 karakter.";
      }
      return "";
    };

    const validatePhone = (value) => {
      const trimmed = value.trim();
      if (!trimmed) {
        return "Nomor telepon atau WhatsApp wajib diisi.";
      }
      const cleaned = trimmed.replace(/[\s-]/g, "");
      const validPattern = /^(?:\+?62|08|\+?\d)\d{7,14}$/;
      const digitsOnly = cleaned.replace(/^\+/, "");
      if (
        !/^\+?\d+$/.test(cleaned) ||
        digitsOnly.length < 9 ||
        digitsOnly.length > 15 ||
        !validPattern.test(cleaned)
      ) {
        return "Masukkan nomor telepon valid (9–15 digit angka, boleh diawali +, 08, atau 62).";
      }
      return "";
    };

    const validateEmail = (value) => {
      const trimmed = value.trim();
      if (!trimmed) return "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return "Format alamat email tidak valid.";
      }
      return "";
    };

    const validatePracticeArea = (value) => {
      if (!value) {
        return "Silakan pilih salah satu bidang hukum.";
      }
      return "";
    };

    const validateMessage = (value) => {
      if (value.trim().length < 15) {
        return "Ringkasan kebutuhan hukum wajib diisi minimal 15 karakter.";
      }
      return "";
    };

    const validateConsent = (checked) => {
      if (!checked) {
        return "Anda wajib menyetujui pernyataan konsultasi awal untuk melanjutkan.";
      }
      return "";
    };

    const updateMessageCounter = () => {
      if (!messageHint) return;
      const length = messageInput.value.trim().length;
      messageHint.textContent =
        "Minimal 15 karakter, maksimal disarankan 500 karakter (" +
        length +
        "/500).";
    };

    const validators = [
      {
        key: "fullName",
        el: fullNameInput,
        validate: () => validateFullName(fullNameInput.value),
      },
      {
        key: "phone",
        el: phoneInput,
        validate: () => validatePhone(phoneInput.value),
      },
      {
        key: "email",
        el: emailInput,
        validate: () => validateEmail(emailInput.value),
      },
      {
        key: "practiceArea",
        el: practiceAreaSelect,
        validate: () => validatePracticeArea(practiceAreaSelect.value),
      },
      {
        key: "message",
        el: messageInput,
        validate: () => validateMessage(messageInput.value),
      },
      {
        key: "consent",
        el: consentInput,
        validate: () => validateConsent(consentInput.checked),
      },
    ];

    validators.forEach(({ key, el, validate }) => {
      const eventName =
        el.tagName === "SELECT" || el.type === "checkbox" ? "change" : "blur";

      el.addEventListener(eventName, () => {
        touchedState[key] = true;
        setFieldError(el, errorMap[key], validate());
      });

      if (el.tagName !== "SELECT" && el.type !== "checkbox") {
        el.addEventListener("input", () => {
          if (key === "message") {
            updateMessageCounter();
          }
          if (touchedState[key] || el.getAttribute("aria-invalid") === "true") {
            setFieldError(el, errorMap[key], validate());
          }
        });
      }
    });

    const formatWhatsappMessage = (data) =>
      [
        "Halo " + config.firmName + ", saya ingin melakukan konsultasi awal.",
        "",
        "Nama: " + data.fullName,
        "No. Telepon/WA: " + data.phone,
        "Email: " + (data.email || "-"),
        "Bidang Hukum: " + data.practiceAreaLabel,
        "",
        "Ringkasan Kebutuhan:",
        data.message,
      ].join("\n");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalidField = null;

      validators.forEach(({ key, el, validate }) => {
        touchedState[key] = true;
        const errorMsg = validate();
        setFieldError(el, errorMap[key], errorMsg);
        if (errorMsg && !firstInvalidField) {
          firstInvalidField = el;
        }
      });

      if (firstInvalidField) {
        if (confirmationBox) confirmationBox.hidden = true;
        firstInvalidField.focus();
        return;
      }

      const selectedOption =
        practiceAreaSelect.options[practiceAreaSelect.selectedIndex];
      const practiceAreaLabel = selectedOption
        ? selectedOption.textContent.trim()
        : practiceAreaSelect.value;

      const waText = formatWhatsappMessage({
        fullName: fullNameInput.value.trim(),
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim(),
        practiceAreaLabel,
        message: messageInput.value.trim(),
      });

      const waUrl =
        "https://wa.me/" +
        config.waNumber +
        "?text=" +
        encodeURIComponent(waText);

      if (manualWaLink) {
        manualWaLink.setAttribute("href", waUrl);
      }
      if (confirmationBox) {
        confirmationBox.hidden = false;
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });

    prefillPracticeArea();
    updateMessageCounter();
  }

  document.addEventListener("DOMContentLoaded", initContactForm);
})();
