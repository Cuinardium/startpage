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
      { src: "banners/cbg-01.gif", rgb: [85, 83, 73] },
      { src: "banners/cbg-02.gif", rgb: [99, 97, 89] },
      { src: "banners/cbg-03.gif", rgb: [118, 120, 120] },
      { src: "banners/cbg-04.gif", rgb: [102, 105, 91] },
      { src: "banners/cbg-05.gif", rgb: [110, 107, 102] },
      { src: "banners/cbg-06.gif", rgb: [52, 49, 47] },
      { src: "banners/cbg-07.gif", rgb: [43, 42, 46] },
      { src: "banners/cbg-08.gif", rgb: [35, 34, 36] },
      { src: "banners/cbg-09.gif", rgb: [71, 103, 139] },
      { src: "banners/cbg-10.gif", rgb: [67, 83, 103] },
      { src: "banners/cbg-13.gif", rgb: [122, 119, 146] },
      { src: "banners/cbg-14.gif", rgb: [119, 90, 103] },
      { src: "banners/cbg-15.gif", rgb: [61, 60, 120] },
    ];

    const selectedBannerSrc = banners[Math.floor(Math.random() * banners.length)].src;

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
  const searchInput = document.querySelector(".search-input");

  if (searchInput) {
    searchInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        const query = this.value.trim();
        if (query === "") return;

        const [prefix, ...searchTerms] = query.split(" ");
        const searchTerm = searchTerms.join(" ");

        const shortcuts = {
          "y:": `https://www.youtube.com/results?search_query=${searchTerm}`,
          "r:": `https://www.reddit.com/search?q=${searchTerm}`,
          "gh:": `https://github.com/search?q=${searchTerm}`,
        };

        if (prefix in shortcuts && searchTerm) {
          window.location.href = shortcuts[prefix];
        } else {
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
