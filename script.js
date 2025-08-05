// Wait until the page loads
window.onload = function () {
  // Get elements
  const langSwitcher = document.getElementById("language-switcher");
  const requestButton = document.getElementById("request-ride");
  const rideInfo = document.getElementById("ride-info");
  const footer = document.querySelector("footer p");

  // Language translations
  const translations = {
    en: {
      request: "Request Ride",
      coming: "Driver is on the way...",
      arrived: "Your ride has arrived!",
      footer: "© 2025 BodaLink. All rights reserved."
    },
    sw: {
      request: "Omba Usafiri",
      coming: "Dereva anakaribia...",
      arrived: "Usafiri wako umefika!",
      footer: "© 2025 BodaLink. Haki zote zimehifadhiwa."
    }
  };

  // Default language
  let currentLang = "en";

  // Update UI based on language
  function updateLanguage() {
    requestButton.textContent = translations[currentLang].request;
    footer.textContent = translations[currentLang].footer;
  }

  // Handle language change
  langSwitcher.addEventListener("change", function () {
    currentLang = langSwitcher.value;
    updateLanguage();
  });

  // Handle ride request
  requestButton.addEventListener("click", function () {
    rideInfo.textContent = translations[currentLang].coming;
    requestButton.disabled = true;

    // Simulate driver arriving
    setTimeout(() => {
      rideInfo.textContent = translations[currentLang].arrived;
      requestButton.disabled = false;
    }, 5000);
  });

  // Init default text
  updateLanguage();
};