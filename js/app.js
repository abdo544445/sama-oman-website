/* ==========================================================================
   SAMA (سما) — External Event-Driven JavaScript (DOM & Accessibility)
   Author: Samiya Ali Salim Al-Busaidi (251049) | UFCFTN-30-0 Web Foundations
   Uses document.getElementById() to update the DOM in response to user events
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Activity catalogue aligned 100% with Task 1 Wireframes & Prototype */
  const ACTIVITIES = [
    {
      id: "painting-workshop",
      title: "Painting Workshop",
      category: "Art & Culture",
      wilayat: "Muscat",
      date: "15 Dec 2026",
      time: "4 pm – 7 pm",
      priceValue: 10.0,
      priceLabel: "10.00 OMR",
      suitableFor: "All levels (Beginners welcome)",
      venue: "Muscat Cultural Centre, Muscat",
      capacity: "20 participants",
      organiser: "Muscat Art Community",
      organiserBio: "A local group that organises art workshops and creative events across Oman.",
      image: "images/act_painting.jpg",
      gallery: ["images/act_painting.jpg", "images/act_pottery.jpg", "images/act_exhibition.jpg", "images/act_photography.jpg"],
      alt: "Sunlit painting workshop in Muscat with tabletop easels, coastal canvases, brushes, and palettes",
      intro: "A creative workshop for all skill levels to explore painting techniques, learn from a local artist, and create your own artwork.",
      about: "Join a hands-on painting workshop where you will learn basic and advanced techniques, get guidance from an experienced artist, and create your own painting to take home."
    },
    {
      id: "mountain-hiking",
      title: "Mountain Hiking",
      category: "Outdoors & Adventure",
      wilayat: "Al Hamra",
      date: "18 Dec 2026",
      time: "3:30 pm – 7:30 pm",
      priceValue: 12.0,
      priceLabel: "12.00 OMR",
      suitableFor: "Moderate fitness (Ages 14+)",
      venue: "Jebel Shams Ridge Trail, Al Hamra",
      capacity: "25 participants",
      organiser: "Hajar Trail Guides",
      organiserBio: "Certified Omani outdoor leaders guiding safe mountain trails in Al Dakhiliyah.",
      image: "images/act_hiking.jpg",
      gallery: ["images/act_hiking.jpg", "images/act_desert.jpg", "images/hero_oman.jpg", "images/act_photography.jpg"],
      alt: "Two hikers walking along a scenic mountain ridge trail in Al Hamra, Oman at sunset",
      intro: "Guided ridge hike overlooking dramatic limestone cliffs and terraced valleys near Al Hamra.",
      about: "Explore scenic mountain footpaths with experienced local guides, enjoying sunset viewpoints and traditional Omani tea and halwa at the summit rest."
    },
    {
      id: "cycling-experience",
      title: "Cycling Experience",
      category: "Sports & Fitness",
      wilayat: "Sohar",
      date: "20 Dec 2026",
      time: "6:30 am – 8:30 am",
      priceValue: 0,
      priceLabel: "Free",
      suitableFor: "Beginners & social riders",
      venue: "Sohar Corniche Waterfront, Sohar",
      capacity: "40 participants",
      organiser: "Al Batinah Cycling Club",
      organiserBio: "Community cycling club hosting weekly coastal morning rides across northern Oman.",
      image: "images/act_cycling.jpg",
      gallery: ["images/act_cycling.jpg", "images/hero_oman.jpg", "images/act_photography.jpg", "images/act_hiking.jpg"],
      alt: "Four cyclists riding along a sunny seaside corniche in Oman in crisp morning light",
      intro: "A welcoming 14 km morning bicycle ride along the palm-lined coastal corniche in Sohar.",
      about: "Meet local riders for a steady-paced morning loop beside the sea, including a pre-ride safety check and waterfront refreshment stop."
    },
    {
      id: "art-exhibition",
      title: "Art Exhibition",
      category: "Events & Exhibitions",
      wilayat: "Nizwa",
      date: "21 Dec 2026",
      time: "11 am – 8 pm",
      priceValue: 0,
      priceLabel: "Free",
      suitableFor: "All ages (Step-free access)",
      venue: "Nizwa Heritage Gallery, Nizwa",
      capacity: "Open entry",
      organiser: "Nizwa Creative Collective",
      organiserBio: "Independent curators showcasing Omani visual arts, photography, and heritage craft.",
      image: "images/act_exhibition.jpg",
      gallery: ["images/act_exhibition.jpg", "images/act_painting.jpg", "images/act_photography.jpg", "images/hero_oman.jpg"],
      alt: "Minimalist contemporary art gallery displaying framed Omani desert and coastal photography",
      intro: "Gallery exhibition featuring 24 emerging Omani painters and photographers inspired by landscape and craft.",
      about: "Walk through sunlit gallery rooms featuring contemporary coastal seascapes, desert studies, and afternoon curator conversations."
    },
    {
      id: "technology-conference",
      title: "Technology Conference",
      category: "Conferences",
      wilayat: "Muscat",
      date: "27 Dec 2026",
      time: "9:30 am – 4 pm",
      priceValue: 8.5,
      priceLabel: "8.50 OMR",
      suitableFor: "Students & professionals",
      venue: "Oman Convention & Exhibition Centre, Muscat",
      capacity: "120 participants",
      organiser: "Oman Digital Forum",
      organiserBio: "Volunteer technology educators supporting web standards, UX, and student mentorship in Oman.",
      image: "images/act_conference.jpg",
      gallery: ["images/act_conference.jpg", "images/act_exhibition.jpg", "images/hero_oman.jpg", "images/act_painting.jpg"],
      alt: "Speaker presenting on stage at a modern technology conference auditorium in Muscat, Oman",
      intro: "Practical full-day conference on web standards, accessible design, and digital innovation in Oman.",
      about: "Attend keynote talks, live accessibility clinics, and networking panels tailored for Foundation students, designers, and early-career developers."
    },
    {
      id: "photography-walk",
      title: "Photography Walk",
      category: "Workshops",
      wilayat: "Muttrah",
      date: "29 Dec 2026",
      time: "4:30 pm – 6:30 pm",
      priceValue: 5.0,
      priceLabel: "5.00 OMR",
      suitableFor: "Phone & DSLR photographers",
      venue: "Muttrah Corniche & Souq Gate, Muttrah",
      capacity: "18 participants",
      organiser: "Muscat Lens Collective",
      organiserBio: "Local photography community running golden-hour architecture and street photo walks.",
      image: "images/act_photography.jpg",
      gallery: ["images/act_photography.jpg", "images/hero_oman.jpg", "images/act_cycling.jpg", "images/act_exhibition.jpg"],
      alt: "Photographers walking along Muttrah Corniche at golden hour capturing dhows and Omani seafront arches",
      intro: "Golden-hour walking session capturing historic dhows, arched seafront facades, and harbour light in Muttrah.",
      about: "Practise natural light framing and architectural composition alongside local photographers. Any smartphone or mirrorless camera is welcome."
    }
  ];

  /* Helper: safely create a <dt>/<dd> pair using textContent (prevents HTML injection) */
  function appendDefRow(dlElement, labelText, valueText) {
    const dt = document.createElement("dt");
    dt.textContent = labelText;
    const dd = document.createElement("dd");
    dd.textContent = valueText;
    dlElement.appendChild(dt);
    dlElement.appendChild(dd);
  }

  /* 2. Mobile Navigation Drawer Toggle (uses getElementById) */
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "Close" : "Menu";
    });
  }

  /* 3. Explore Page Live Activity Filtering (strict category & wilayat matching) */
  const filterForm = document.getElementById("filter-form");
  const activitiesGrid = document.getElementById("activities-grid");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");
  const resetFiltersBtn = document.getElementById("reset-filters");

  function buildActivityCard(act) {
    const article = document.createElement("article");
    article.className = "activity-card";

    const media = document.createElement("div");
    media.className = "card-media";
    const img = document.createElement("img");
    img.src = act.image;
    img.alt = act.alt;
    img.width = 900;
    img.height = 675;
    img.loading = "eager";
    media.appendChild(img);

    const body = document.createElement("div");
    body.className = "card-body";

    const meta = document.createElement("p");
    meta.className = "card-meta";
    const metaCat = document.createTextNode(act.wilayat + " \u00B7 ");
    const metaDate = document.createElement("span");
    metaDate.className = "card-meta-date";
    metaDate.textContent = act.date;
    const metaCatTag = document.createTextNode(" \u2014 " + act.category);
    meta.appendChild(metaCat);
    meta.appendChild(metaDate);
    meta.appendChild(metaCatTag);

    const heading = document.createElement("h3");
    const link = document.createElement("a");
    link.href = "activity-details.html?id=" + encodeURIComponent(act.id);
    link.textContent = act.title;
    heading.appendChild(link);

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = act.intro;

    const foot = document.createElement("div");
    foot.className = "card-footer";
    const price = document.createElement("span");
    price.className = "price-omr";
    price.textContent = act.priceLabel;
    const btn = document.createElement("a");
    btn.className = "text-link";
    btn.href = "activity-details.html?id=" + encodeURIComponent(act.id);
    btn.textContent = "View details \u2192";
    foot.appendChild(price);
    foot.appendChild(btn);

    body.appendChild(meta);
    body.appendChild(heading);
    body.appendChild(desc);
    body.appendChild(foot);

    article.appendChild(media);
    article.appendChild(body);
    return article;
  }

  function renderActivities(list) {
    if (!activitiesGrid) return;
    activitiesGrid.textContent = "";
    if (list.length === 0) {
      if (emptyState) emptyState.hidden = false;
      if (resultsCount) resultsCount.textContent = "0 activities match your selected filters.";
      return;
    }
    if (emptyState) emptyState.hidden = true;
    if (resultsCount) {
      resultsCount.textContent =
        "Showing " + list.length + (list.length === 1 ? " listing" : " listings") +
        " across Oman — all fees in OMR.";
    }
    list.forEach(function (act) {
      activitiesGrid.appendChild(buildActivityCard(act));
    });
  }

  function applyFilters() {
    const searchInput = document.getElementById("search-input");
    const catSelect = document.getElementById("category-select");
    const wilayatSelect = document.getElementById("wilayat-select");
    const priceSelect = document.getElementById("price-select");

    const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const cat = catSelect ? catSelect.value : "all";
    const wil = wilayatSelect ? wilayatSelect.value : "all";
    const pr = priceSelect ? priceSelect.value : "all";

    const filtered = ACTIVITIES.filter(function (a) {
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.intro.toLowerCase().includes(q) ||
        a.wilayat.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      const matchCat = cat === "all" || a.category === cat;
      const matchWil = wil === "all" || a.wilayat === wil;
      const matchPrice =
        pr === "all" ||
        (pr === "free" && a.priceValue === 0) ||
        (pr === "paid" && a.priceValue > 0);
      return matchQ && matchCat && matchWil && matchPrice;
    });

    renderActivities(filtered);
  }

  if (filterForm && activitiesGrid) {
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q");
    const catParam = params.get("category");
    const wilParam = params.get("wilayat");
    if (qParam && document.getElementById("search-input")) {
      document.getElementById("search-input").value = qParam;
    }
    if (catParam && document.getElementById("category-select")) {
      document.getElementById("category-select").value = catParam;
    }
    if (wilParam && document.getElementById("wilayat-select")) {
      document.getElementById("wilayat-select").value = wilParam;
    }
    applyFilters();

    filterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      applyFilters();
    });
    ["search-input", "category-select", "wilayat-select", "price-select"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener(el.tagName === "INPUT" ? "input" : "change", applyFilters);
      }
    });
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", function () {
        filterForm.reset();
        applyFilters();
      });
    }
  }

  /* 4. Activity Details Dynamic View + Thumbnail Switcher + Join / Calendar / Message */
  const detailTitle = document.getElementById("detail-title");
  if (detailTitle) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const act = ACTIVITIES.find(function (a) { return a.id === id; }) || ACTIVITIES[0];

    const setText = function (elId, val) {
      const el = document.getElementById(elId);
      if (el) el.textContent = val;
    };

    setText("detail-title", act.title);
    setText("detail-breadcrumb", act.title);
    setText("detail-category", act.category + " \u00B7 " + act.wilayat);
    setText("detail-intro", act.intro);
    setText("detail-about", act.about);
    setText("detail-date", act.date);
    setText("detail-time", act.time);
    setText("detail-price", act.priceLabel);
    setText("detail-suitable", act.suitableFor);
    setText("detail-cat-val", act.category);
    setText("detail-venue", act.venue);
    setText("detail-capacity", act.capacity);
    setText("detail-organiser", act.organiser);
    setText("detail-organiser-bio", act.organiserBio);

    const mainImg = document.getElementById("detail-image");
    if (mainImg) {
      mainImg.src = act.image;
      mainImg.alt = act.alt;
    }

    const thumbsWrap = document.getElementById("detail-thumbs");
    if (thumbsWrap && mainImg) {
      thumbsWrap.textContent = "";
      act.gallery.forEach(function (src, idx) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = idx === 0 ? "thumb-btn is-active" : "thumb-btn";
        btn.setAttribute("aria-label", "View photo " + (idx + 1) + " of " + act.title);
        const im = document.createElement("img");
        im.src = src;
        im.alt = "";
        im.width = 200;
        im.height = 140;
        btn.appendChild(im);
        btn.addEventListener("click", function () {
          mainImg.src = src;
          thumbsWrap.querySelectorAll(".thumb-btn").forEach(function (b) {
            b.classList.remove("is-active");
          });
          btn.classList.add("is-active");
        });
        thumbsWrap.appendChild(btn);
      });
    }

    const joinBtn = document.getElementById("join-btn");
    const calBtn = document.getElementById("calendar-btn");
    const actionStatus = document.getElementById("action-status");

    if (joinBtn && actionStatus) {
      joinBtn.textContent = act.priceValue === 0 ? "Join Activity — Free" : "Join Activity — " + act.priceLabel;
      joinBtn.addEventListener("click", function () {
        actionStatus.hidden = false;
        actionStatus.textContent =
          "Spot reserved for " + act.title + " (" + act.date + "). Reference: SAMA-BK-" + Math.floor(100 + Math.random() * 899) + ".";
        joinBtn.textContent = "Joined";
        joinBtn.disabled = true;
      });
    }

    if (calBtn && actionStatus) {
      calBtn.addEventListener("click", function () {
        actionStatus.hidden = false;
        actionStatus.textContent =
          "Calendar reminder saved for " + act.title + " on " + act.date + " (" + act.time + ") at " + act.venue + ".";
        calBtn.textContent = "Added to Calendar";
      });
    }

    const toggleMsgBtn = document.getElementById("toggle-msg-btn");
    const msgPanel = document.getElementById("message-panel");
    const msgForm = document.getElementById("msg-form");
    const msgConfirm = document.getElementById("msg-confirmation");

    if (toggleMsgBtn && msgPanel) {
      toggleMsgBtn.addEventListener("click", function () {
        const nextHidden = !msgPanel.hidden;
        msgPanel.hidden = nextHidden;
        toggleMsgBtn.setAttribute("aria-expanded", String(!nextHidden));
        if (!nextHidden) {
          const inp = document.getElementById("msg-text");
          if (inp) inp.focus();
        }
      });
    }

    if (msgForm && msgConfirm) {
      msgForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const inp = document.getElementById("msg-text");
        if (!inp || inp.value.trim().length < 5) {
          if (inp) {
            inp.setAttribute("aria-invalid", "true");
            inp.focus();
          }
          msgConfirm.hidden = false;
          msgConfirm.textContent = "Please write at least 5 characters before sending your message.";
          return;
        }
        inp.removeAttribute("aria-invalid");
        msgConfirm.hidden = false;
        msgConfirm.textContent = "Message sent to " + act.organiser + ". Expect a reply within 24 hours.";
        msgForm.reset();
      });
    }
  }

  /* 5. Request a Space Form Validation & Confirmation State (3-section Task 1 form) */
  const spaceForm = document.getElementById("space-form");
  const errorSummary = document.getElementById("form-error-summary");
  const errorList = document.getElementById("error-summary-list");
  const confirmationPanel = document.getElementById("confirmation-panel");
  const confirmRef = document.getElementById("confirm-ref");
  const confirmDetails = document.getElementById("confirm-details");
  const newRequestBtn = document.getElementById("new-request-btn");

  if (spaceForm && confirmationPanel) {
    function setFieldErr(fieldId, errId, message) {
      const field = document.getElementById(fieldId);
      const err = document.getElementById(errId);
      if (field) {
        if (message) field.setAttribute("aria-invalid", "true");
        else field.removeAttribute("aria-invalid");
      }
      if (err) err.textContent = message;
    }

    function validateForm() {
      const errs = [];
      const nameVal = document.getElementById("org-name").value.trim();
      const emailVal = document.getElementById("org-email").value.trim();
      const phoneVal = document.getElementById("org-phone").value.trim();
      const actName = document.getElementById("act-name").value.trim();
      const actCat = document.getElementById("act-category").value;
      const actDesc = document.getElementById("act-desc").value.trim();
      const wilayat = document.getElementById("space-wilayat").value;
      const dateVal = document.getElementById("space-date").value;
      const guests = Number(document.getElementById("space-guests").value);
      const spaceType = document.getElementById("space-type").value;
      const consent = document.getElementById("privacy-consent").checked;

      if (nameVal.length < 2) {
        setFieldErr("org-name", "err-name", "Enter your full name.");
        errs.push(["org-name", "Full name is required."]);
      } else setFieldErr("org-name", "err-name", "");

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldErr("org-email", "err-email", "Enter a valid email address.");
        errs.push(["org-email", "Valid email address is required."]);
      } else setFieldErr("org-email", "err-email", "");

      if (!/^\+?968\s?[79]\d{3}\s?\d{4}$/.test(phoneVal)) {
        setFieldErr("org-phone", "err-phone", "Enter an Omani number, e.g. +968 9123 4567.");
        errs.push(["org-phone", "Valid +968 phone number is required."]);
      } else setFieldErr("org-phone", "err-phone", "");

      if (actName.length < 3) {
        setFieldErr("act-name", "err-act-name", "Enter your activity or workshop title.");
        errs.push(["act-name", "Activity name is required."]);
      } else setFieldErr("act-name", "err-act-name", "");

      if (!actCat) {
        setFieldErr("act-category", "err-act-cat", "Select an activity category.");
        errs.push(["act-category", "Activity category is required."]);
      } else setFieldErr("act-category", "err-act-cat", "");

      if (actDesc.length < 15) {
        setFieldErr("act-desc", "err-act-desc", "Provide a short description (at least 15 characters).");
        errs.push(["act-desc", "Activity description (15+ characters) is required."]);
      } else setFieldErr("act-desc", "err-act-desc", "");

      if (!wilayat) {
        setFieldErr("space-wilayat", "err-wilayat", "Select a preferred wilayat.");
        errs.push(["space-wilayat", "Preferred wilayat is required."]);
      } else setFieldErr("space-wilayat", "err-wilayat", "");

      if (!dateVal) {
        setFieldErr("space-date", "err-date", "Choose a preferred date.");
        errs.push(["space-date", "Preferred date is required."]);
      } else setFieldErr("space-date", "err-date", "");

      if (!Number.isInteger(guests) || guests < 5 || guests > 500) {
        setFieldErr("space-guests", "err-guests", "Enter between 5 and 500 participants.");
        errs.push(["space-guests", "Participant count must be 5–500."]);
      } else setFieldErr("space-guests", "err-guests", "");

      if (!spaceType) {
        setFieldErr("space-type", "err-type", "Choose Indoor or Outdoor space.");
        errs.push(["space-type", "Space type is required."]);
      } else setFieldErr("space-type", "err-type", "");

      if (!consent) {
        setFieldErr("privacy-consent", "err-consent", "Confirm the privacy notice to submit.");
        errs.push(["privacy-consent", "Privacy notice consent is required."]);
      } else setFieldErr("privacy-consent", "err-consent", "");

      return errs;
    }

    spaceForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const errs = validateForm();
      if (errs.length > 0) {
        errorList.textContent = "";
        errs.forEach(function (pair) {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = "#" + pair[0];
          a.textContent = pair[1];
          li.appendChild(a);
          errorList.appendChild(li);
        });
        errorSummary.hidden = false;
        errorSummary.focus();
        return;
      }

      errorSummary.hidden = true;
      confirmRef.textContent = "SAMA-2026-" + Math.floor(100 + Math.random() * 899);
      confirmDetails.textContent = "";
      appendDefRow(confirmDetails, "Organiser", document.getElementById("org-name").value.trim());
      appendDefRow(confirmDetails, "Email", document.getElementById("org-email").value.trim());
      appendDefRow(confirmDetails, "Activity", document.getElementById("act-name").value.trim() + " (" + document.getElementById("act-category").value + ")");
      appendDefRow(confirmDetails, "Wilayat & Space", document.getElementById("space-wilayat").value + " \u00B7 " + document.getElementById("space-type").value);
      appendDefRow(confirmDetails, "Date & Participants", document.getElementById("space-date").value + " \u00B7 " + document.getElementById("space-guests").value + " participants");

      spaceForm.hidden = true;
      confirmationPanel.hidden = false;
      confirmationPanel.focus();
    });

    if (newRequestBtn) {
      newRequestBtn.addEventListener("click", function () {
        spaceForm.reset();
        spaceForm.hidden = false;
        confirmationPanel.hidden = true;
        errorSummary.hidden = true;
        document.getElementById("org-name").focus();
      });
    }
  }

  /* 6. About Page FAQ Expand / Collapse All Button (uses getElementById) */
  const expandAllBtn = document.getElementById("expand-all-btn");
  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", function () {
      const items = document.querySelectorAll(".accordion details");
      const expanded = expandAllBtn.getAttribute("aria-expanded") === "true";
      items.forEach(function (d) { d.open = !expanded; });
      expandAllBtn.setAttribute("aria-expanded", String(!expanded));
      expandAllBtn.textContent = expanded ? "Expand all answers" : "Collapse all answers";
    });
  }
})();
