/**
 * GigBridge Browse Page
 * Features: category listing, search, filters (specialty, location, budget), sorting, freelancer cards
 */
(function () {
  "use strict";

  // --- Data ---
  const freelancers = [
    {
      id: "f1",
      name: "Sara Mekonnen",
      title: "Graphic designer",
      category: "Graphic design",
      specialty: "Brand Identity",
      startingPrice: 2500,
      location: "Addis Ababa",
      rating: 4.9,
      skills: ["Branding", "Illustration", "UI design"],
    },
    {
      id: "f2",
      name: "Dawit Kebede",
      title: "Photographer",
      category: "Photography",
      specialty: "Event Photography",
      startingPrice: 3500,
      location: "Bahir Dar",
      rating: 4.8,
      skills: ["Events", "Portraits", "Product"],
    },
    {
      id: "f3",
      name: "Mimi Alemu",
      title: "Web designer",
      category: "Web development",
      specialty: "UI/UX Design",
      startingPrice: 8000,
      location: "Addis Ababa",
      rating: 5.0,
      skills: ["Websites", "Figma", "HTML & CSS"],
    },
    {
      id: "f4",
      name: "Hailu Bekele",
      title: "Video editor",
      category: "Video editing",
      specialty: "Video Editing",
      startingPrice: 4000,
      location: "Hawassa",
      rating: 4.7,
      skills: ["Reels", "Ads", "Documentary"],
    },
    {
      id: "f5",
      name: "Selam Tadesse",
      title: "Graphic designer",
      category: "Graphic design",
      specialty: "Print & Packaging",
      startingPrice: 2500,
      location: "Addis Ababa",
      rating: 4.8,
      skills: ["Logos", "Print", "Packaging"],
    },
    {
      id: "f6",
      name: "Rahel Tesfaye",
      title: "Social media manager",
      category: "Social media",
      specialty: "Social Media Management",
      startingPrice: 3000,
      location: "Addis Ababa",
      rating: 4.9,
      skills: ["Content", "Campaigns", "Amharic copy"],
    },
    {
      id: "f7",
      name: "Tarig Abdullah",
      title: "Photographer & Video Editor",
      category: "Photography",
      specialty: "Portrait Photography",
      startingPrice: 1500,
      location: "Addis Ababa",
      rating: 4.6,
      skills: ["Event photography", "Portraits", "Video editing"],
    },
    {
      id: "f8",
      name: "Yonas Girma",
      title: "Full-stack web developer",
      category: "Web development",
      specialty: "Web Development",
      startingPrice: 10000,
      location: "Addis Ababa",
      rating: 4.9,
      skills: ["React", "Node.js", "E-commerce"],
    },
    {
      id: "f9",
      name: "Bethlehem Haile",
      title: "Content creator",
      category: "Social media",
      specialty: "Content Strategy",
      startingPrice: 2000,
      location: "Dire Dawa",
      rating: 4.7,
      skills: ["TikTok", "Brand voice", "Copywriting"],
    },
  ];

  // --- State ---
  const state = {
    search: "",
    category: "all",
    specialty: "all",
    location: "all",
    budget: "all",
    sort: "recommended",
  };

  // --- Elements ---
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const categoryList = document.getElementById("categoryList");
  const specialtyFilter = document.getElementById("specialtyFilter");
  const locationFilter = document.getElementById("locationFilter");
  const budgetFilter = document.getElementById("budgetFilter");
  const clearFiltersBtn = document.getElementById("clearFilters");
  const emptyClearBtn = document.getElementById("emptyClear");
  const grid = document.getElementById("freelancerGrid");
  const resultsCount = document.getElementById("resultsCount");
  const emptyState = document.getElementById("emptyState");

  // --- Helpers ---
  function getInitials(name) {
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map(function (part) { return part[0].toUpperCase(); })
      .join("");
  }

  function avatarDataUri(name) {
    const initials = getInitials(name);
    // deterministic soft color based on name
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    const hues = [158, 168, 145, 152, 162, 175, 140];
    const hue = hues[Math.abs(hash) % hues.length];
    const bg = "hsl(" + hue + ", 28%, 84%)";
    const fg = "#064E3B";
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="0 0 112 112">' +
      '<rect width="112" height="112" fill="' + bg + '"/>' +
      '<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" ' +
      'font-family="Inter, Arial, sans-serif" font-size="38" font-weight="600" fill="' + fg + '">' +
      initials +
      "</text></svg>";
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function formatPrice(value) {
    return "ETB " + value.toLocaleString("en-US");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function uniqueSorted(values) {
    return Array.from(new Set(values)).sort(function (a, b) {
      return a.localeCompare(b);
    });
  }

  // --- Build filter options ---
  function populateSelect(selectEl, values, allLabel) {
    // keep the first "all" option
    selectEl.innerHTML = "";
    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = allLabel;
    selectEl.appendChild(allOpt);
    values.forEach(function (value) {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = value;
      selectEl.appendChild(opt);
    });
  }

  function buildFilterOptions() {
    const specialties = uniqueSorted(freelancers.map(function (f) { return f.specialty; }));
    const locations = uniqueSorted(freelancers.map(function (f) { return f.location; }));
    populateSelect(specialtyFilter, specialties, "All specialties");
    populateSelect(locationFilter, locations, "All locations");
  }

  // --- Categories ---
  function getCategories() {
    const counts = {};
    freelancers.forEach(function (f) {
      counts[f.category] = (counts[f.category] || 0) + 1;
    });
    const names = Object.keys(counts).sort(function (a, b) { return a.localeCompare(b); });
    return { counts: counts, names: names, total: freelancers.length };
  }

  function renderCategories() {
    const data = getCategories();
    categoryList.innerHTML = "";

    function makePill(label, value, count) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-pill" + (state.category === value ? " is-active" : "");
      btn.dataset.category = value;
      btn.setAttribute("role", "listitem");
      btn.setAttribute("aria-pressed", state.category === value ? "true" : "false");
      btn.innerHTML =
        '<span class="cat-label">' + escapeHtml(label) + "</span>" +
        '<span class="cat-count">' + count + "</span>";
      btn.addEventListener("click", function () {
        state.category = value;
        renderCategories();
        render();
      });
      return btn;
    }

    categoryList.appendChild(makePill("All", "all", data.total));
    data.names.forEach(function (name) {
      categoryList.appendChild(makePill(name, name, data.counts[name]));
    });
  }

  // --- Filtering & sorting ---
  function matchesBudget(price, budget) {
    if (budget === "all") return true;
    if (budget === "0-2000") return price < 2000;
    if (budget === "2000-4000") return price >= 2000 && price <= 4000;
    if (budget === "4000-8000") return price > 4000 && price <= 8000;
    if (budget === "8000+") return price > 8000;
    return true;
  }

  function getFiltered() {
    const q = state.search.trim().toLowerCase();

    let list = freelancers.filter(function (f) {
      const matchesSearch =
        !q ||
        f.name.toLowerCase().indexOf(q) !== -1 ||
        f.title.toLowerCase().indexOf(q) !== -1 ||
        f.category.toLowerCase().indexOf(q) !== -1 ||
        f.specialty.toLowerCase().indexOf(q) !== -1 ||
        f.location.toLowerCase().indexOf(q) !== -1 ||
        f.skills.some(function (s) { return s.toLowerCase().indexOf(q) !== -1; });

      const matchesCategory = state.category === "all" || f.category === state.category;
      const matchesSpecialty = state.specialty === "all" || f.specialty === state.specialty;
      const matchesLocation = state.location === "all" || f.location === state.location;
      const matchesBudgetFilter = matchesBudget(f.startingPrice, state.budget);

      return matchesSearch && matchesCategory && matchesSpecialty && matchesLocation && matchesBudgetFilter;
    });

    list.sort(function (a, b) {
      switch (state.sort) {
        case "price-low":
          return a.startingPrice - b.startingPrice || a.name.localeCompare(b.name);
        case "price-high":
          return b.startingPrice - a.startingPrice || a.name.localeCompare(b.name);
        case "rating":
          return b.rating - a.rating || a.startingPrice - b.startingPrice;
        case "name":
          return a.name.localeCompare(b.name);
        case "recommended":
        default:
          return b.rating - a.rating || a.startingPrice - b.startingPrice || a.name.localeCompare(b.name);
      }
    });

    return list;
  }
  // --- Render ---
  function buildCard(f) {
    const card = document.createElement("article");
    card.className = "freelancer-card";
    card.setAttribute("data-id", f.id);

    const skillsHtml = f.skills
      .map(function (s) { return '<span class="skill-tag">' + escapeHtml(s) + "</span>"; })
      .join("");

    card.innerHTML =
      '<div class="card-top">' +
        '<img class="avatar" src="' + avatarDataUri(f.name) + '" alt="' + escapeHtml(f.name) + ' avatar" width="56" height="56" loading="lazy">' +
        '<div class="rating-badge" aria-label="Rating ' + f.rating.toFixed(1) + ' out of 5">' +
          '<svg class="star" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
            '<path d="M12 3.8l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 18.87 6.1 21.98l1.13-6.58L2.45 10.74l6.6-.96L12 3.8z"/>' +
          "</svg>" +
          "<span>" + f.rating.toFixed(1) + "</span>" +
        "</div>" +
      "</div>" +
      '<h3 class="card-name">' + escapeHtml(f.name) + "</h3>" +
      '<p class="card-title">' + escapeHtml(f.title) + "</p>" +
      '<p class="card-location">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" stroke="currentColor" stroke-width="1.8"/>' +
          '<circle cx="12" cy="11" r="2.5" stroke="currentColor" stroke-width="1.8"/>' +
        "</svg>" +
        "<span>" + escapeHtml(f.location) + "</span>" +
      "</p>" +
      '<div class="skill-tags" aria-label="Skills">' + skillsHtml + "</div>" +
      '<div class="card-divider"></div>' +
      '<div class="card-footer">' +
        '<div class="price-block">' +
          '<span class="price-label">Starting at</span>' +
          '<div class="price-value">' + formatPrice(f.startingPrice) + '<span class="price-suffix">/ project</span></div>' +
        "</div>" +
        '<a class="btn-view" href="#" data-profile-id="' + escapeHtml(f.id) + '" aria-label="View profile of ' + escapeHtml(f.name) + '">View profile</a>' +
      "</div>";

    return card;
  }

  function render() {
    const list = getFiltered();
    grid.innerHTML = "";

    list.forEach(function (f) {
      grid.appendChild(buildCard(f));
    });

    const count = list.length;
    resultsCount.textContent = count + (count === 1 ? " freelancer" : " freelancers");
    emptyState.hidden = count !== 0;
    grid.hidden = count === 0;
  }

  // --- Events ---
  function handleSearch() {
    state.search = searchInput.value;
    render();
  }

  function handleSort() {
    state.sort = sortSelect.value;
    render();
  }

  function handleSpecialty() {
    state.specialty = specialtyFilter.value;
    render();
  }

  function handleLocation() {
    state.location = locationFilter.value;
    render();
  }

  function handleBudget() {
    state.budget = budgetFilter.value;
    render();
  }

  function clearAllFilters() {
    state.search = "";
    state.category = "all";
    state.specialty = "all";
    state.location = "all";
    state.budget = "all";
    state.sort = "recommended";

    searchInput.value = "";
    sortSelect.value = "recommended";
    specialtyFilter.value = "all";
    locationFilter.value = "all";
    budgetFilter.value = "all";

    renderCategories();
    render();
    searchInput.focus();
  }

  // Delegate click for "View profile" (demo - no backend/profile page in this standalone)
  function handleGridClick(e) {
    const link = e.target.closest("[data-profile-id]");
    if (!link) return;
    e.preventDefault();
    const id = link.getAttribute("data-profile-id");
    const person = freelancers.find(function (f) { return f.id === id; });
    if (person) {
      // Simple demo feedback; keeps the page self-contained.
      window.alert(
        person.name +
          "\n" +
          person.title +
          " • " +
          person.location +
          "\nStarting at " +
          formatPrice(person.startingPrice) +
          "\n\n(Profile page is not included in this standalone demo.)"
      );
    }
  }

  function bindEvents() {
    searchInput.addEventListener("input", handleSearch);
    sortSelect.addEventListener("change", handleSort);
    specialtyFilter.addEventListener("change", handleSpecialty);
    locationFilter.addEventListener("change", handleLocation);
    budgetFilter.addEventListener("change", handleBudget);
    clearFiltersBtn.addEventListener("click", clearAllFilters);
    emptyClearBtn.addEventListener("click", clearAllFilters);
    grid.addEventListener("click", handleGridClick);
  }

  // --- Init ---
  function init() {
    buildFilterOptions();
    renderCategories();
    bindEvents();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
