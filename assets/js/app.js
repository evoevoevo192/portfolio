/* Логика сайта. Обычно менять здесь ничего не нужно. */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- Настройки ---------- */
  function applyConfig() {
    if (typeof CONFIG === "undefined") return;

    $$("[data-text]").forEach(function (el) {
      var key = el.getAttribute("data-text");
      if (CONFIG[key]) el.textContent = CONFIG[key];
    });

    $$("[data-href]").forEach(function (el) {
      var key = el.getAttribute("data-href");
      if (key === "email" && CONFIG.email) {
        el.href = "mailto:" + CONFIG.email;
      } else if (key === "telegram") {
        // Если Telegram не указан — ведём на почту, чтобы кнопка не была пустой
        el.href = CONFIG.telegram || (CONFIG.email ? "mailto:" + CONFIG.email : "#");
      } else if (CONFIG[key]) {
        el.href = CONFIG[key];
      }
    });

    if (CONFIG.name) {
      document.title = CONFIG.name + " — видеомонтаж Reels и Shorts";
    }
  }

  /* ---------- Работы ---------- */
  var works = (typeof WORKS !== "undefined" && Array.isArray(WORKS))
    ? WORKS.filter(function (w) { return w && w.title; })
    : [];

  var grid = $("#worksGrid");
  var filtersEl = $("#filters");
  var emptyEl = $("#emptyState");
  var activeCategory = "all";

  function categories() {
    var map = new Map();
    works.forEach(function (w) {
      var key = w.category || "other";
      if (!map.has(key)) map.set(key, w.categoryLabel || key);
    });
    return Array.from(map.entries());
  }

  function renderFilters() {
    var cats = categories();
    filtersEl.innerHTML = "";

    if (!cats.length) {
      filtersEl.hidden = true;
      return;
    }

    filtersEl.hidden = false;
    var items = [["all", "Все"]].concat(cats);

    items.forEach(function (pair) {
      var key = pair[0];
      var label = pair[1];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter" + (key === activeCategory ? " is-active" : "");
      btn.textContent = label;
      btn.addEventListener("click", function () {
        activeCategory = key;
        renderFilters();
        renderWorks();
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderWorks() {
    grid.innerHTML = "";

    if (!works.length) {
      filtersEl.hidden = true;
      emptyEl.classList.add("is-visible");
      return;
    }

    emptyEl.classList.remove("is-visible");

    var list = activeCategory === "all"
      ? works
      : works.filter(function (w) { return (w.category || "other") === activeCategory; });

    var frag = document.createDocumentFragment();
    list.forEach(function (w) { frag.appendChild(createCard(w)); });
    grid.appendChild(frag);
  }

  function createCard(work) {
    var card = document.createElement("article");
    card.className = "card" + (work.ratio === "4:5" ? " card--45" : "");

    var sub = [work.client, work.duration].filter(Boolean).join(" · ");

    card.innerHTML =
      '<button class="card__btn" type="button">' +
        '<img class="card__img" src="' + esc(work.cover) + '" alt="' + esc(work.title) + '" loading="lazy">' +
        '<span class="card__grad"></span>' +
        '<span class="card__play" aria-hidden="true">▶</span>' +
        '<span class="card__meta">' +
          '<span class="card__cat">' + esc(work.categoryLabel || "") + '</span>' +
          '<span class="card__title">' + esc(work.title) + '</span>' +
          (sub ? '<span class="card__sub">' + esc(sub) + '</span>' : "") +
        '</span>' +
      '</button>';

    card.querySelector("button").addEventListener("click", function () { openModal(work); });
    return card;
  }

  /* ---------- Модальное окно ---------- */
  var modal = $("#modal");
  var modalVideo = $("#modalVideo");
  var modalCaption = $("#modalCaption");
  var lastFocus = null;

  function youtubeId(url) {
    try {
      var u = new URL(url);
      if (u.hostname.indexOf("youtu.be") !== -1) return u.pathname.slice(1).split("/")[0];
      if (u.pathname.indexOf("/shorts/") === 0) return u.pathname.split("/")[2] || "";
      if (u.pathname.indexOf("/embed/") === 0) return u.pathname.split("/")[2] || "";
      return u.searchParams.get("v") || "";
    } catch (e) {
      return "";
    }
  }

  function vkEmbed(url) {
    var m = String(url).match(/video(-?\d+)_(\d+)/);
    if (m) return "https://vk.com/video_ext.php?oid=" + m[1] + "&id=" + m[2] + "&hd=2";
    return url;
  }

  function videoMarkup(work) {
    var type = work.videoType || "youtube";

    if (type === "mp4") {
      return '<video src="' + esc(work.videoUrl) + '"' +
        (work.cover ? ' poster="' + esc(work.cover) + '"' : '') +
        ' controls autoplay playsinline></video>';
    }

    if (type === "vk") {
      return '<iframe src="' + esc(vkEmbed(work.videoUrl)) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    }

    var id = youtubeId(work.videoUrl);
    if (!id) {
      return '<p style="padding:20px;color:#9aa3ad">Ссылка на видео не указана.</p>';
    }
    return '<iframe src="https://www.youtube.com/embed/' + esc(id) + '?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  }

  function openModal(work) {
    lastFocus = document.activeElement;
    modalVideo.innerHTML = videoMarkup(work);
    modalVideo.classList.toggle("is-45", work.ratio === "4:5");

    var caption = "<strong>" + esc(work.title) + "</strong>";
    if (work.client) caption += " — " + esc(work.client);
    if (work.description) caption += "<br>" + esc(work.description);
    modalCaption.innerHTML = caption;

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    // Открытие модалки — это действие пользователя, поэтому звук разрешён.
    var vid = modalVideo.querySelector("video");
    if (vid) {
      var p = vid.play();
      if (p && p.catch) p.catch(function () {});
    }

    var closeBtn = modal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    modalVideo.innerHTML = ""; // останавливает видео
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  /* ---------- Запуск ---------- */
  applyConfig();

  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderFilters();
  renderWorks();
})();
