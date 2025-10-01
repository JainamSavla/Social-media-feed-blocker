// Social Media Feed Blocker Popup Script
document.addEventListener("DOMContentLoaded", function () {
  const settings = {
    // LinkedIn
    linkedinHomeFeed: false,
    linkedinNewsFeed: false,

    // YouTube
    youtubeShorts: false,
    youtubeHomeFeed: false,
    youtubeSidebar: false,
    youtubeEndScreen: false,
    youtubeComments: false,

    // X/Twitter
    twitterForYou: false,
    twitterTrending: false,
    twitterSuggested: false,
    twitterSidebar: false,
    twitterMedia: false,

    // Reddit
    redditFeed: false,
    redditComments: false,

    // Instagram
    instagramReels: false,
    instagramExplore: false,
    instagramSuggested: false,
    instagramSuggestedReels: false,
    instagramFollowCounts: false,
  };

  let currentSite = null;

  // Initialize the popup
  init();

  function init() {
    detectCurrentSite();
    loadSettings();
    setupEventListeners();
    setupPlatformCollapse();
  }

  function detectCurrentSite() {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (tabs[0] && tabs[0].url) {
        const hostname = new URL(tabs[0].url).hostname;
        if (hostname.includes("linkedin.com")) currentSite = "linkedin";
        else if (hostname.includes("youtube.com")) currentSite = "youtube";
        else if (hostname.includes("twitter.com") || hostname.includes("x.com"))
          currentSite = "twitter";
        else if (hostname.includes("reddit.com")) currentSite = "reddit";
        else if (hostname.includes("instagram.com")) currentSite = "instagram";

        highlightCurrentSite();
      }
    });
  }

  function highlightCurrentSite() {
    // Expand the current site's section and highlight it
    document.querySelectorAll(".platform-section").forEach((section) => {
      section.classList.add("collapsed");
    });

    if (currentSite) {
      const currentSection = document.querySelector(
        `[data-platform="${currentSite}"]`
      );
      if (currentSection) {
        currentSection.classList.remove("collapsed");
        currentSection.style.boxShadow = "0 0 10px rgba(0, 123, 255, 0.3)";
      }
    }
  }

  function loadSettings() {
    chrome.storage.sync.get(Object.keys(settings), function (result) {
      Object.keys(settings).forEach((key) => {
        settings[key] = result[key] === true;
        const checkbox = document.getElementById(key);
        if (checkbox) {
          checkbox.checked = settings[key];
        }
      });
    });
  }

  function setupEventListeners() {
    // Setup individual toggles
    Object.keys(settings).forEach((key) => {
      const checkbox = document.getElementById(key);
      if (checkbox) {
        checkbox.addEventListener("change", function () {
          settings[key] = checkbox.checked;
          saveSettings();
        });
      }
    });

    // Setup quick action buttons
    document.getElementById("blockAll").addEventListener("click", blockAll);
    document.getElementById("unblockAll").addEventListener("click", unblockAll);
    document
      .getElementById("toggleCurrent")
      .addEventListener("click", toggleCurrentSite);
  }

  function setupPlatformCollapse() {
    document.querySelectorAll(".platform-header").forEach((header) => {
      header.addEventListener("click", function () {
        const section = header.closest(".platform-section");
        section.classList.toggle("collapsed");
      });
    });
  }

  function saveSettings() {
    const settingsToSave = {};
    Object.keys(settings).forEach((key) => {
      settingsToSave[key] = settings[key];
    });

    chrome.storage.sync.set(settingsToSave, function () {
      sendMessageToContentScript();
    });
  }

  function sendMessageToContentScript() {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (tabs[0]) {
        chrome.tabs.sendMessage(
          tabs[0].id,
          {
            action: "updateSettings",
            settings: settings,
          },
          function (response) {
            if (chrome.runtime.lastError) {
              console.log(
                "Content script not ready, changes will apply on page refresh"
              );
            }
          }
        );
      }
    });
  }

  function blockAll() {
    Object.keys(settings).forEach((key) => {
      settings[key] = true;
      const checkbox = document.getElementById(key);
      if (checkbox) {
        checkbox.checked = true;
      }
    });
    saveSettings();
    showNotification("All feeds blocked!");
  }

  function unblockAll() {
    Object.keys(settings).forEach((key) => {
      settings[key] = false;
      const checkbox = document.getElementById(key);
      if (checkbox) {
        checkbox.checked = false;
      }
    });
    saveSettings();
    showNotification("All feeds unblocked!");
  }

  function toggleCurrentSite() {
    if (!currentSite) {
      showNotification("Navigate to a supported site first!");
      return;
    }

    const siteSettings = Object.keys(settings).filter((key) =>
      key.startsWith(currentSite)
    );

    const allEnabled = siteSettings.every((key) => settings[key]);
    const newState = !allEnabled;

    siteSettings.forEach((key) => {
      settings[key] = newState;
      const checkbox = document.getElementById(key);
      if (checkbox) {
        checkbox.checked = newState;
      }
    });

    saveSettings();

    const siteNames = {
      linkedin: "LinkedIn",
      youtube: "YouTube",
      twitter: "X/Twitter",
      reddit: "Reddit",
      instagram: "Instagram",
    };

    const action = newState ? "blocked" : "unblocked";
    showNotification(`${siteNames[currentSite]} feeds ${action}!`);
  }

  function showNotification(message) {
    // Create a temporary notification
    const notification = document.createElement("div");
    notification.style.cssText = `
      position: fixed;
      top: 10px;
      left: 50%;
      transform: translateX(-50%);
      background: #333;
      color: white;
      padding: 8px 16px;
      border-radius: 4px;
      font-size: 12px;
      z-index: 1000;
      animation: slideDown 0.3s ease;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 2000);
  }

  // Add animation styles
  const style = document.createElement("style");
  style.textContent = `
    @keyframes slideDown {
      from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
      to { opacity: 1; transform: translateX(-50%) translateY(0); }
    }
  `;
  document.head.appendChild(style);
});
