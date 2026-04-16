// Tab Switching Logic (Global Scope)
window.switchTab = function(tabId) {
  // Hide all sections
  document.querySelectorAll(".category-group").forEach((group) => {
    group.classList.remove("active");
  });

  // Reset all buttons to default state
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active");
    btn.style.backgroundColor = "transparent";
    btn.style.color = "var(--on_surface_variant)";
  });

  // Show selected section
  const activeSection = document.getElementById(tabId);
  if (activeSection) {
    activeSection.classList.add("active");
  }

  // Highlight active button using Matugen variables
  const activeBtn = document.querySelector(`[onclick="switchTab('${tabId}')"]`);
  if (activeBtn) {
    activeBtn.classList.add("active");
    const color = activeBtn.getAttribute("data-color");
    activeBtn.style.backgroundColor = `color-mix(in srgb, ${color}, transparent 80%)`;
    activeBtn.style.color = color;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Clock
  function updateClock() {
    const now = new Date();
    const clockTime = document.querySelector(".clock-time");
    const clockDate = document.querySelector(".clock-date");

    if (clockTime && clockDate) {
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      clockTime.textContent = `${hours}:${minutes}`;

      const options = { weekday: "short", month: "short", day: "numeric" };
      clockDate.textContent = now.toLocaleDateString("en-US", options);
    }
  }

  // --- Mouse Wheel Tab Cycling ---
  let scrollCooldown = false;
  const tabOrder = ["work", "dev", "chill"];

  window.addEventListener("wheel", (e) => {
    if (scrollCooldown || document.activeElement === searchInput) return;

    const activeSection = document.querySelector(".category-group.active");
    if (!activeSection) return;

    let currentIndex = tabOrder.indexOf(activeSection.id);

    if (e.deltaY > 0) {
      currentIndex = (currentIndex + 1) % tabOrder.length;
    } else if (e.deltaY < 0) {
      currentIndex = (currentIndex - 1 + tabOrder.length) % tabOrder.length;
    }

    switchTab(tabOrder[currentIndex]);

    scrollCooldown = true;
    setTimeout(() => {
      scrollCooldown = false;
    }, 400);
  });

  // --- Render Random Banner ONCE ---
  function applyRandomBanner() {
    const banners = [
      "banners/cbg-01.gif",
      "banners/cbg-02.gif",
      "banners/cbg-03.gif",
      "banners/cbg-04.gif",
      "banners/cbg-05.gif",
      "banners/cbg-06.gif",
      "banners/cbg-07.gif",
      "banners/cbg-08.gif",
      "banners/cbg-09.gif",
      "banners/cbg-10.gif",
      "banners/cbg-14.gif",
      "banners/cbg-15.gif",
    ];

    const selectedBannerSrc =
      banners[Math.floor(Math.random() * banners.length)];

    // Target the single master banner
    const mainBanner = document.getElementById("main-banner");
    if (mainBanner) {
      mainBanner.src = selectedBannerSrc;
    }
  }

  applyRandomBanner();

  updateClock();
  setInterval(updateClock, 1000);

  // Search
  // Search
  const searchInput = document.querySelector(".search-input");

  if (searchInput) {
    searchInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        const query = this.value.trim();
        if (query === "") return;

        // Define shortcuts
        const shortcuts = {
          "y:": "https://www.youtube.com/results?search_query=",
          "r:": "https://www.reddit.com/search?q=",
          "gh:": "https://github.com/search?q=",
        };

        // Check if the query starts with any of the keys (e.g., "y:")
        const foundPrefix = Object.keys(shortcuts).find((p) =>
          query.startsWith(p),
        );

        if (foundPrefix) {
          // Extract everything after the prefix (e.g., after "y:")
          const searchTerm = query.substring(foundPrefix.length).trim();

          if (searchTerm) {
            window.location.href =
              shortcuts[foundPrefix] + encodeURIComponent(searchTerm);
          } else {
            // If they just typed "y:", go to the site's homepage
            const homepages = {
              "y:": "https://www.youtube.com",
              "r:": "https://www.reddit.com",
              "gh:": "https://www.github.com",
            };
            window.location.href = homepages[foundPrefix];
          }
        } else {
          // Default to Google Search
          window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        }
      }
    });
  }

  // Keyboard Shortcuts for Tabs (1, 2, 3)
  document.addEventListener("keydown", (e) => {
    if (document.activeElement === searchInput) return;

    if (e.key === "1") switchTab("work");
    if (e.key === "2") switchTab("dev");
    if (e.key === "3") switchTab("chill");
  });
});
