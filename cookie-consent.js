
/* =========================================
   AIVORA COOKIE CONSENT MANAGER
========================================= */

(function () {
  "use strict";

  const CONSENT_KEY = "aivora_cookie_consent_v1";

  function getConsent() {
    try {
      return JSON.parse(localStorage.getItem(CONSENT_KEY));
    } catch (e) {
      return null;
    }
  }

  function saveConsent(analytics, advertising) {
    const consent = {
      essential: true,
      analytics: analytics,
      advertising: advertising,
      date: new Date().toISOString()
    };

    localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));

    applyConsent(consent);

    document.getElementById("aivora-cookie-banner").style.display = "none";
    document.getElementById("aivora-cookie-settings").style.display = "none";
  }

  function applyConsent(consent) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };

    window.gtag("consent", "update", {
      analytics_storage: consent.analytics ? "granted" : "denied",
      ad_storage: consent.advertising ? "granted" : "denied",
      ad_user_data: consent.advertising ? "granted" : "denied",
      ad_personalization: consent.advertising ? "granted" : "denied"
    });

    if (consent.advertising) {
      loadMonetag();
    }
  }

  function loadMonetag() {
    if (document.getElementById("aivora-monetag")) return;

    const script = document.createElement("script");

    script.id = "aivora-monetag";
    script.src = "https://quge5.com/88/tag.min.js";
    script.async = true;
    script.setAttribute("data-zone", "314927");
    script.setAttribute("data-cfasync", "false");

    document.head.appendChild(script);
  }

  const style = document.createElement("style");

  style.textContent = `
    #aivora-cookie-banner,
    #aivora-cookie-settings {
      font-family: Arial, sans-serif;
      color: #eef2ff;
      background: #10182b;
      border: 1px solid #394766;
      border-radius: 14px;
      padding: 20px;
      box-shadow: 0 10px 35px #0008;
    }

    #aivora-cookie-banner {
      position: fixed;
      bottom: 16px;
      left: 16px;
      right: 16px;
      max-width: 750px;
      margin: auto;
      z-index: 999999;
    }

    #aivora-cookie-banner h2,
    #aivora-cookie-settings h2 {
      color: #a78bfa;
      margin-top: 0;
    }

    #aivora-cookie-banner p,
    #aivora-cookie-settings p {
      color: #cbd5e1;
      line-height: 1.6;
      font-size: 14px;
    }

    .aivora-cookie-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 9px;
    }

    .aivora-cookie-buttons button {
      padding: 11px 15px;
      border: 1px solid #53617f;
      border-radius: 8px;
      background: #1b2742;
      color: white;
      font-weight: bold;
      cursor: pointer;
    }

    .aivora-cookie-buttons .accept {
      background: #7655ed;
      border-color: #7655ed;
    }

    #aivora-cookie-settings {
      display: none;
      position: fixed;
      z-index: 1000000;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: calc(100% - 40px);
      max-width: 480px;
    }

    #aivora-cookie-settings label {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid #293650;
      color: white;
    }

    #aivora-cookie-settings input {
      width: 18px;
      height: 18px;
    }

    #aivora-cookie-settings-link {
      color: #a78bfa !important;
      cursor: pointer;
      margin: 8px;
      display: inline-block;
    }

    @media(max-width:500px) {
      #aivora-cookie-banner {
        left: 10px;
        right: 10px;
        bottom: 10px;
        padding: 15px;
      }

      .aivora-cookie-buttons button {
        flex: 1;
      }
    }
  `;

  document.head.appendChild(style);

  const banner = document.createElement("div");

  banner.id = "aivora-cookie-banner";

  banner.innerHTML = `
    <h2>We Value Your Privacy</h2>

    <p>
      AIVORA uses essential cookies to keep the website working.
      With your permission, we may also use analytics and
      advertising technologies to improve your experience.
      Read our <a href="privacy-policy.html">Privacy Policy</a>.
    </p>

    <div class="aivora-cookie-buttons">
      <button class="accept" id="aivora-accept">Accept All</button>
      <button id="aivora-reject">Reject Optional</button>
      <button id="aivora-settings-open">Settings</button>
    </div>
  `;

  document.body.appendChild(banner);

  const settings = document.createElement("div");

  settings.id = "aivora-cookie-settings";

  settings.innerHTML = `
    <h2>Cookie Preferences</h2>

    <p>Choose which optional cookies you allow.</p>

    <label>
      Essential
      <input type="checkbox" checked disabled>
    </label>

    <label>
      Analytics
      <input type="checkbox" id="aivora-analytics">
    </label>

    <label>
      Advertising
      <input type="checkbox" id="aivora-advertising">
    </label>

    <div class="aivora-cookie-buttons">
      <button class="accept" id="aivora-save">Save Choices</button>
      <button id="aivora-close">Cancel</button>
    </div>
  `;

  document.body.appendChild(settings);

  document.getElementById("aivora-accept").onclick = function () {
    saveConsent(true, true);
  };

  document.getElementById("aivora-reject").onclick = function () {
    saveConsent(false, false);
  };

  document.getElementById("aivora-settings-open").onclick = function () {
    const old = getConsent();

    document.getElementById("aivora-analytics").checked =
      !!(old && old.analytics);

    document.getElementById("aivora-advertising").checked =
      !!(old && old.advertising);

    settings.style.display = "block";
  };

  document.getElementById("aivora-save").onclick = function () {
    saveConsent(
      document.getElementById("aivora-analytics").checked,
      document.getElementById("aivora-advertising").checked
    );
  };

  document.getElementById("aivora-close").onclick = function () {
    settings.style.display = "none";
  };

  const footer = document.querySelector("footer");

  if (footer) {
    const link = document.createElement("a");

    link.id = "aivora-cookie-settings-link";
    link.href = "#";
    link.textContent = "Cookie Settings";

    link.onclick = function (e) {
      e.preventDefault();
      document.getElementById("aivora-settings-open").click();
    };

    footer.appendChild(link);
  }

  const existing = getConsent();

  if (existing) {
    banner.style.display = "none";
    applyConsent(existing);
  }

})();
 
