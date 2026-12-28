/* ============================================================
   StayPick — 3채널(스테이픽 · 트립픽 · 트립픽미) 통합 여행 허브 앱 로직
   검색 · 채널/나라/테마 필터 · 정렬 · 탭 전환 · 상세 모달/드로어 · 복사 토스트 · 해시 라우팅
   채널 전용 주소: ?ch=staypick | ?ch=trippick | ?ch=trippickme
   해시: #hotels #deals #tours #gear #hotel-21 (숙소 상세 바로 열기)
   ============================================================ */
(function () {
  "use strict";

  var CFG = window.STAYPICK_CONFIG || {};
  var DATA = window.STAYPICK_DATA || { themes: [], hotels: [], deals: [], tours: [], gear: [] };
  var HOTELS = DATA.hotels || [];
  var THEMES = DATA.themes || [];

  var TABS = ["hotels", "deals", "tours", "gear"];
  var OTA_KEYS = ["agoda", "tripcom", "hotelscombined", "coupangtravel"];
  var COUNTRY_ORDER = ["일본", "한국", "베트남", "태국", "대만", "싱가포르", "홍콩", "괌"];
  var KIND_CLASS = { "교통패스": "kind-pass", "eSIM": "kind-esim", "투어·입장권": "kind-tour" };

  var state = {
    tab: "hotels",
    q: "",
    channel: "all",
    country: "전체",
    theme: "all",
    sort: "latest",
    tourRegion: "전체",
    hotel: null
  };
  var lastFocus = null;
  var toastTimer = null;
  var suppressClickUntil = 0;
  var dragState = null;

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function themeLabel(id) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i].label;
    return id;
  }
  function findHotel(num) {
    for (var i = 0; i < HOTELS.length; i++) if (HOTELS[i].num === num) return HOTELS[i];
    return null;
  }

  /* ---------- channel helpers (스테이픽 · 트립픽 · 트립픽미) ---------- */
  function channelDef(key) {
    var chs = CFG.channels || {};
    if (key && chs[key]) return chs[key];
    return chs.staypick || { name: "스테이픽", handle: "@staypic79", url: "https://www.instagram.com/staypic79/" };
  }
  function hotelChannel(h) { return (h && h.channel) || "staypick"; }
  function channelName(key) { return channelDef(key).name || key; }
  function channelHotels(key) {
    return HOTELS.filter(function (h) { return hotelChannel(h) === key; })
      .sort(function (a, b) { return b.num - a.num; }); // 최신 번호 순
  }
  function channelHasHotels(key) {
    if (!key || key === "all") return true;
    return HOTELS.some(function (h) { return hotelChannel(h) === key; });
  }
  function channelBadgeHtml(h) {
    var k = hotelChannel(h);
    return '<span class="channel-badge" data-channel-badge="' + esc(k) + '">' + esc(channelName(k)) + "</span>";
  }

  /* ---------- photo gallery / carousel helpers ---------- */
  function hotelImages(h) {
    if (h && h.images && h.images.length) return h.images;
    return h && h.img ? [h.img] : [];
  }
  function mediaAlt(h, i, n) {
    return h.name + " 사진 " + (i + 1) + (n > 1 ? " / " + n : "");
  }
  function trackIndex(track) {
    var w = track.clientWidth || 1;
    var n = track.children.length || 1;
    var i = Math.round(track.scrollLeft / w);
    return Math.max(0, Math.min(n - 1, i));
  }
  function trackCount(track) {
    return track._target != null ? track._target : (track._idx != null ? track._idx : trackIndex(track));
  }
  function updateTrackUI(track, idx) {
    var n = track.children.length;
    var media = track.closest(".card-media, .sheet-media");
    if (!media || !n) return;
    var count = media.querySelector(".photo-count");
    if (count) count.textContent = (idx + 1) + " / " + n;
    var isCard = media.classList.contains("card-media");
    var sheet = isCard ? null : track.closest(".sheet");
    var dots = isCard ? media.querySelectorAll(".car-dots [data-goto]") : (sheet ? sheet.querySelectorAll(".gallery-thumbs [data-goto]") : []);
    for (var k = 0; k < dots.length; k++) {
      var on = k === idx;
      dots[k].classList.toggle("active", on);
      if (on) dots[k].setAttribute("aria-current", "true");
      else dots[k].removeAttribute("aria-current");
    }
    if (!isCard && sheet) {
      var thumbs = sheet.querySelector(".gallery-thumbs");
      if (thumbs && thumbs.children[idx] && thumbs.scrollWidth > thumbs.clientWidth + 2) {
        var t = thumbs.children[idx];
        var left = Math.max(0, t.offsetLeft - (thumbs.clientWidth - t.offsetWidth) / 2);
        if (thumbs._tx == null || Math.abs(thumbs._tx - left) > 4) {
          thumbs._tx = left;
          thumbs.scrollTo({ left: left, behavior: "smooth" });
        }
      }
    }
    track._idx = idx;
  }
  function syncTrack(track) {
    if (track._target != null) return;
    updateTrackUI(track, trackIndex(track));
  }
  function goToTrack(track, idx, opts) {
    opts = opts || {};
    var n = track.children.length;
    if (!n) return;
    idx = ((idx % n) + n) % n;
    var smooth = opts.smooth !== false;
    updateTrackUI(track, idx);
    clearTimeout(track._settle);
    if (smooth) {
      track._target = idx;
      track.scrollTo({ left: idx * track.clientWidth, behavior: "smooth" });
      track._settle = setTimeout(function () {
        track._target = null;
        var cur = trackIndex(track);
        if (Math.abs(track.scrollLeft - cur * track.clientWidth) > 2) {
          track.scrollTo({ left: cur * track.clientWidth, behavior: "auto" });
        }
        updateTrackUI(track, cur);
      }, 480);
    } else {
      track._target = null;
      track.scrollTo({ left: idx * track.clientWidth, behavior: "auto" });
    }
  }
  function stepTrack(track, dir) {
    goToTrack(track, trackCount(track) + dir);
  }
  function bindTrack(track) {
    if (!track || track._bound) return;
    track._bound = true;
    track.addEventListener("scroll", function () {
      if (track._raf) return;
      track._raf = requestAnimationFrame(function () {
        track._raf = 0;
        syncTrack(track);
      });
    }, { passive: true });
    syncTrack(track);
  }
  function bindTracks(root) {
    $$("[data-track]", root || document).forEach(bindTrack);
  }

  /* ---------- partner links ---------- */
  function fillTemplate(tpl, tokens) {
    return tpl.replace(/\{(\w+)\}/g, function (m, k) { return tokens[k] != null ? tokens[k] : ""; });
  }
  function hasEmptyToken(tpl, tokens) {
    var empty = false;
    tpl.replace(/\{(\w+)\}/g, function (m, k) { if (!tokens[k]) empty = true; return m; });
    return empty;
  }
  function getHotelPartnerUrl(key, hotel) {
    var p = CFG.partners && CFG.partners[key];
    if (!p || !p.enabled || !p.hotelUrlTemplate) return "";
    var tokens = {
      id: p.id || "",
      cid: p.cid || "",
      hid: hotel.hid || "",
      hotelId: (hotel.ids && hotel.ids[key]) || "",
      slug: hotel.slug || "",
      name: encodeURIComponent(hotel.name || "")
    };
    if (hasEmptyToken(p.hotelUrlTemplate, tokens)) return "";
    return fillTemplate(p.hotelUrlTemplate, tokens);
  }
  function partnerName(key) {
    var p = CFG.partners && CFG.partners[key];
    return (p && p.name) || key;
  }

  /* ---------- branding from config ---------- */
  function applyBranding() {
    var site = CFG.siteName || "StayPick";
    var ko = CFG.siteNameKo || "";
    $$("[data-site-name]").forEach(function (el) { el.textContent = site; });
    $$("[data-site-name-ko]").forEach(function (el) { el.textContent = ko; });
    $$("[data-disclaimer]").forEach(function (el) { el.textContent = CFG.disclaimer || ""; });
    $$("[data-price-note]").forEach(function (el) { el.textContent = CFG.priceNote || ""; });
    $$("[data-checked]").forEach(function (el) { el.textContent = CFG.dataCheckedLabel || ""; });
    $$("[data-hero-title]").forEach(function (el) { el.textContent = CFG.heroTitle || ""; });
    $$("[data-hero-sub]").forEach(function (el) { el.textContent = CFG.heroSub || ""; });
    $$("[data-hero-eyebrow]").forEach(function (el) { el.textContent = CFG.heroEyebrow || ""; });
    document.title = site + (ko ? " " + ko : "") + " — " + (CFG.tagline || "");
    var y = $("#year"); if (y) y.textContent = String(new Date().getFullYear());

    // social links (header + footer)
    var social = CFG.social || {};
    var icons = {
      instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
      threads: '<span class="txt-ico" aria-hidden="true">@</span>',
      youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z"/></svg>',
      facebook: '<span class="txt-ico" aria-hidden="true">f</span>'
    };
    var labels = { instagram: "인스타그램", threads: "스레드", youtube: "유튜브", facebook: "페이스북" };
    var top = $("#topLinks"), foot = $("#footerLinks");
    if (top) {
      top.innerHTML = Object.keys(icons).filter(function (k) { return social[k]; }).map(function (k) {
        return '<a href="' + esc(social[k]) + '" target="_blank" rel="noopener" aria-label="' + esc(labels[k]) + '">' + icons[k] + "</a>";
      }).join("");
    }
    if (foot) {
      var links = Object.keys(icons).filter(function (k) { return social[k]; }).map(function (k) {
        return '<a href="' + esc(social[k]) + '" target="_blank" rel="noopener">' + esc(labels[k]) + " ↗</a>";
      });
      links.push('<a href="#hotels">숙소 전체 보기</a>');
      links.push('<a href="#top" data-top="1">맨 위로 ↑</a>');
      foot.innerHTML = links.join("");
    }
    // 채널 3곳 링크 (푸터)
    var fch = $("#footerChannels");
    if (fch) {
      var chs = CFG.channels || {};
      fch.innerHTML = Object.keys(chs).map(function (k) {
        var c = chs[k] || {};
        return '<a href="' + esc(c.url || "") + '" target="_blank" rel="noopener"><span class="fch-name">' + esc(c.name || k) + '</span> <span class="fch-handle">' + esc(c.handle || "") + "</span> ↗</a>";
      }).join("");
    }
  }

  /* ---------- toast & copy ---------- */
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function copyText(text, okMsg) {
    function done() { toast(okMsg || "복사했어요"); }
    function fail() { toast("복사에 실패했어요. 길게 눌러 직접 복사해 주세요"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text) ? done() : fail(); });
    } else {
      legacyCopy(text) ? done() : fail();
    }
  }

  /* ---------- hotel filtering ---------- */
  function matchQuery(h) {
    var q = state.q.trim().toLowerCase();
    if (!q) return true;
    var qNum = q.replace(/^#/, "");
    if (/^\d+$/.test(qNum) && Number(qNum) === h.num) return true;
    var hay = [h.name, h.nameEn || "", h.city, h.country, h.keyword, h.desc,
      (h.tags || []).join(" "), (h.points || []).join(" "),
      (h.themes || []).map(themeLabel).join(" "), "#" + pad2(h.num)].join(" ").toLowerCase();
    return hay.indexOf(q) >= 0 || (qNum !== "" && ("#" + pad2(h.num)).indexOf(qNum) >= 0);
  }
  function matchCountry(h) { return state.country === "전체" || h.country === state.country; }
  function matchTheme(h) { return state.theme === "all" || (h.themes || []).indexOf(state.theme) >= 0; }
  function matchChannel(h) {
    if (state.channel === "all") return true;
    if (!channelHasHotels(state.channel)) return true; // 아직 숙소가 0곳인 채널이면 전체 목록을 그대로 보여 줌
    return hotelChannel(h) === state.channel;
  }

  function filteredHotels() {
    var list = HOTELS.filter(function (h) { return matchChannel(h) && matchCountry(h) && matchTheme(h) && matchQuery(h); });
    return list.sort(function (a, b) {
      if (state.sort === "number") return a.num - b.num;
      if (state.sort === "popular") return (a.rank || 99) - (b.rank || 99);
      return b.num - a.num; // latest
    });
  }

  /* ---------- render: hotel chips ---------- */
  function countryList() {
    var seen = {}, out = [];
    COUNTRY_ORDER.forEach(function (c) { if (HOTELS.some(function (h) { return h.country === c; })) { seen[c] = 1; out.push(c); } });
    HOTELS.forEach(function (h) { if (!seen[h.country]) { seen[h.country] = 1; out.push(h.country); } });
    return out;
  }
  function renderChips() {
    var cEl = $("#countryChips"), tEl = $("#themeChips"), chEl = $("#channelChips");
    if (!cEl || !tEl) return;

    // 채널 칩 (전체 · 스테이픽 · 트립픽 · 트립픽미) — 나라 칩 위에 표시
    if (chEl) {
      var keys = Object.keys(CFG.channels || {});
      if (!keys.length) keys = ["staypick", "trippick", "trippickme"];
      var cch = ['<button type="button" class="chip' + (state.channel === "all" ? " active" : "") + '" data-channel="all" aria-pressed="' + (state.channel === "all") + '">전체 <span class="cnt">' + HOTELS.filter(function (h) { return matchCountry(h) && matchTheme(h) && matchQuery(h); }).length + "</span></button>"];
      keys.forEach(function (k) {
        var n = HOTELS.filter(function (h) { return hotelChannel(h) === k && matchCountry(h) && matchTheme(h) && matchQuery(h); }).length;
        cch.push('<button type="button" class="chip channel-chip' + (state.channel === k ? " active" : "") + (n === 0 ? " is-empty" : "") + '" data-channel="' + esc(k) + '" aria-pressed="' + (state.channel === k) + '">' + esc(channelName(k)) + ' <span class="cnt">' + n + "</span></button>");
      });
      chEl.innerHTML = cch.join("");
    }

    var ch = ['<button type="button" class="chip' + (state.country === "전체" ? " active" : "") + '" data-country="전체" aria-pressed="' + (state.country === "전체") + '">전체 <span class="cnt">' + HOTELS.filter(function (h) { return matchChannel(h) && matchTheme(h) && matchQuery(h); }).length + "</span></button>"];
    countryList().forEach(function (c) {
      var n = HOTELS.filter(function (h) { return h.country === c && matchChannel(h) && matchTheme(h) && matchQuery(h); }).length;
      ch.push('<button type="button" class="chip' + (state.country === c ? " active" : "") + '" data-country="' + esc(c) + '" aria-pressed="' + (state.country === c) + '">' + esc(c) + ' <span class="cnt">' + n + "</span></button>");
    });
    cEl.innerHTML = ch.join("");

    var th = THEMES.map(function (t) {
      var n = HOTELS.filter(function (h) { return (t.id === "all" || (h.themes || []).indexOf(t.id) >= 0) && matchChannel(h) && matchCountry(h) && matchQuery(h); }).length;
      return '<button type="button" class="chip' + (state.theme === t.id ? " active" : "") + '" data-theme="' + esc(t.id) + '" aria-pressed="' + (state.theme === t.id) + '">' + esc(t.label) + ' <span class="cnt">' + n + "</span></button>";
    });
    tEl.innerHTML = th.join("");
  }

  /* ---------- render: hotel cards ---------- */
  function pointsHtml(points, limit) {
    var arr = (points || []).slice(0, limit || 99);
    return '<ul class="points">' + arr.map(function (p) {
      return '<li><span class="dot" aria-hidden="true">✓</span><span>' + esc(p) + "</span></li>";
    }).join("") + "</ul>";
  }

  /* ---------- render: spotlight (🔥 방금 릴스에 나온 숙소) ---------- */
  function newFlagHtml(h) {
    if (!h.isNew) return "";
    return '<span class="new-flag">' + esc(h.newLabel || "NEW · 12/25 추가") + "</span>";
  }

  /* 카드 대표 버튼 — 아고다 링크가 없으면 쿠팡트래블 등 연결된 제휴 링크로 바로 이동 */
  function primaryCta(h, size, mode) {
    var url = getHotelPartnerUrl("agoda", h);
    var label = mode === "spot" ? "아고다 바로 확인 ↗" : "날짜별 요금·빈 방 확인";
    if (!url) {
      for (var i = 0; i < OTA_KEYS.length; i++) {
        var k = OTA_KEYS[i];
        var u = getHotelPartnerUrl(k, h);
        if (u) {
          url = u;
          label = partnerName(k) + (mode === "spot" ? " 바로 확인 ↗" : "에서 확인 ↗");
          break;
        }
      }
    }
    if (!url) return '<span class="btn btn-primary is-disabled' + size + '" aria-disabled="true">예약 링크 준비중</span>';
    return '<a class="btn btn-primary' + size + '" href="' + esc(url) + '" target="_blank" rel="noopener sponsored">' + esc(label) + "</a>";
  }

  function spotlightCard(num, idx) {
    var h = findHotel(num);
    if (!h) return "";
    var imgs = hotelImages(h);
    var isMain = idx === 0;
    var size = isMain ? "" : " btn-sm";
    var cta = primaryCta(h, size, "spot");
    return '' +
      '<article class="spot-card ' + (isMain ? "is-main" : "is-sub") + '" data-num="' + h.num + '">' +
        '<button class="spot-media" type="button" data-detail="' + h.num + '" aria-label="' + esc(h.name) + ' 사진 · 자세히 보기">' +
          '<img src="' + esc(imgs[0] || h.img || "") + '" alt="' + esc(h.name) + ' 대표 사진" width="640" height="480" decoding="async">' +
          '<span class="media-badges">' +
            '<span class="badge-left"><span class="num-badge is-new">#' + pad2(h.num) + "</span>" + channelBadgeHtml(h) + "</span>" +
            '<span class="spot-live">🔥 방금 릴스</span>' +
          "</span>" +
        "</button>" +
        '<div class="spot-body">' +
          '<p class="spot-meta"><span class="spot-loc">' + esc(h.country) + " · " + esc(h.city) + '</span><span class="spot-key">댓글 키워드 ‘' + esc(h.keyword) + "’</span></p>" +
          '<h3 class="spot-title"><button type="button" data-detail="' + h.num + '">' + esc(h.name) + "</button></h3>" +
          '<p class="spot-desc">' + esc(h.desc) + "</p>" +
          '<div class="tag-row spot-tags">' + (h.tags || []).map(function (t) { return '<span class="tag">#' + esc(t) + "</span>"; }).join("") + "</div>" +
          '<div class="spot-actions">' + cta +
            '<button class="btn btn-ghost' + size + '" type="button" data-detail="' + h.num + '">자세히 보기</button>' +
          "</div>" +
        "</div>" +
      "</article>";
  }

  function spotlightNums() {
    if (state.channel !== "all") {
      var list = channelHotels(state.channel);
      if (list.length) return list.slice(0, 2).map(function (h) { return h.num; }); // 해당 채널의 최신 2곳
      return (DATA.spotlight || []).slice(0, 2); // 아직 숙소가 0곳이면 전체 최신 스포트라이트를 그대로
    }
    return DATA.spotlight || [];
  }

  function renderSpotlight() {
    var wrap = $("#spotlight"), grid = $("#spotlightGrid");
    if (!wrap || !grid) return;
    var nums = spotlightNums();
    var html = nums.map(spotlightCard).filter(Boolean).join("");
    if (!html) { wrap.hidden = true; return; }
    grid.innerHTML = html;

    var ch = state.channel;
    var noHotels = ch !== "all" && !channelHasHotels(ch);
    var chNm = ch !== "all" ? channelName(ch) : "";
    var titleEl = $("#spotlightTitle"), subEl = $("#spotlightSub"), noticeEl = $("#spotlightNotice");
    if (titleEl) {
      titleEl.innerHTML = '<span aria-hidden="true">🔥</span> ' + esc(ch === "all" ? "방금 릴스에 나온 숙소" : chNm + " 방금 릴스에 나온 숙소");
    }
    if (subEl) {
      subEl.textContent = (ch === "all" || noHotels)
        ? (CFG.spotlightSub || "방금 릴스에서 소개한 숙소를 맨 위에 모았어요.")
        : chNm + " 릴스에서 소개한 숙소를 맨 위에 모았어요.";
    }
    if (noticeEl) {
      if (noHotels) {
        noticeEl.textContent = chNm + " 신규 릴스 숙소를 순서대로 등록 중이에요 · 지금은 전체 최신 릴스 숙소를 보여 드려요.";
        noticeEl.hidden = false;
      } else {
        noticeEl.textContent = "";
        noticeEl.hidden = true;
      }
    }
    wrap.hidden = false;
  }

  function hotelCard(h) {
    var cta = primaryCta(h, "", "card");
    var imgs = hotelImages(h);
    var n = imgs.length;
    var badges = '<div class="media-badges">' +
        '<span class="badge-left"><span class="num-badge' + (h.isNew ? " is-new" : "") + '">#' + pad2(h.num) + "</span>" + channelBadgeHtml(h) + "</span>" +
        '<span class="loc-pill">' + esc(h.country) + " · " + esc(h.city) + "</span>" +
      "</div>";
    var newFlag = newFlagHtml(h);
    var media;
    if (n > 1) {
      media = '<div class="card-media has-gallery">' +
        '<div class="carousel-track" data-track role="group" aria-label="' + esc(h.name) + ' 사진 ' + n + '장, 좌우로 넘겨 보세요">' +
          imgs.map(function (src, i) {
            return '<button class="media-slide" type="button" data-detail="' + h.num + '" aria-label="' + esc(mediaAlt(h, i, n)) + ' — 자세히 보기">' +
              '<img src="' + esc(src) + '" alt="' + esc(mediaAlt(h, i, n)) + '"' + (i > 0 ? ' loading="lazy"' : "") + ' decoding="async" width="640" height="480" draggable="false">' +
            "</button>";
          }).join("") +
        "</div>" +
        badges +
        newFlag +
        '<button class="car-arrow prev" type="button" data-carousel-prev aria-label="이전 사진">‹</button>' +
        '<button class="car-arrow next" type="button" data-carousel-next aria-label="다음 사진">›</button>' +
        '<div class="car-dots" role="group" aria-label="사진 선택">' +
          imgs.map(function (_, i) {
            return '<button class="car-dot' + (i === 0 ? " active" : "") + '" type="button" data-goto="' + i + '" aria-label="사진 ' + (i + 1) + ' 보기"' + (i === 0 ? ' aria-current="true"' : "") + "></button>";
          }).join("") +
        "</div>" +
        '<span class="photo-count" aria-hidden="true">1 / ' + n + "</span>" +
      "</div>";
    } else {
      media = '<div class="card-media">' +
        '<button class="media-btn" type="button" data-detail="' + h.num + '" aria-label="' + esc(h.name) + ' 자세히 보기">' +
          '<img src="' + esc(imgs[0] || h.img || "") + '" alt="' + esc(h.name) + '" loading="lazy" decoding="async" width="640" height="480" draggable="false">' +
        "</button>" +
        badges +
        newFlag +
      "</div>";
    }
    return '' +
      '<article class="card" data-num="' + h.num + '">' +
        media +
        '<div class="card-body">' +
          '<h3 class="card-title"><button type="button" data-detail="' + h.num + '">' + esc(h.name) + "</button></h3>" +
          '<p class="card-desc">' + esc(h.desc) + "</p>" +
          '<div class="tag-row">' + (h.tags || []).map(function (t) { return '<span class="tag">#' + esc(t) + "</span>"; }).join("") + "</div>" +
          pointsHtml(h.points, 3) +
          '<p class="tip"><span class="tip-label">솔직 체크</span><span>' + esc(h.tip) + "</span></p>" +
          '<div class="card-meta"><span class="checked">' + esc(CFG.dataCheckedLabel || "") + "</span><span>요금은 예약 페이지에서 확인</span></div>" +
          '<div class="card-actions">' + cta +
            '<button class="btn btn-ghost" type="button" data-detail="' + h.num + '">자세히 보기</button>' +
          "</div>" +
        "</div>" +
      "</article>";
  }

  function renderHotels() {
    renderChips();
    var list = filteredHotels();
    var grid = $("#hotelGrid"), empty = $("#hotelEmpty"), sum = $("#summary");
    if (!grid) return;
    grid.innerHTML = list.map(hotelCard).join("");
    bindTracks(grid);
    if (empty) empty.hidden = list.length !== 0;
    if (grid) grid.hidden = list.length === 0;
    var sortNote = state.sort === "popular" ? " · 인기순 = 먼저 소개한 순서" : "";
    if (sum) {
      var cond = [];
      if (state.channel !== "all") cond.push(channelName(state.channel) + (channelHasHotels(state.channel) ? "" : " 준비 중"));
      if (state.country !== "전체") cond.push(state.country);
      if (state.theme !== "all") cond.push(themeLabel(state.theme));
      if (state.q.trim()) cond.push("‘" + state.q.trim() + "’");
      sum.innerHTML = "전체 <b>" + HOTELS.length + "</b>곳 중 <b>" + list.length + "</b>곳" +
        (cond.length ? " · " + esc(cond.join(" · ")) : "") + esc(sortNote);
    }
    var sortSel = $("#sort"); if (sortSel) sortSel.value = state.sort;
  }

  /* ---------- render: deals ---------- */
  function partnerCodes(p) {
    var out = [];
    if (p && p.codes && p.codes.length) {
      for (var i = 0; i < p.codes.length; i++) {
        var c = p.codes[i];
        if (typeof c === "string") c = { code: c };
        var v = String(c && c.code || "").trim();
        if (!v) continue;
        out.push({ code: v, desc: String(c.desc || "").trim(), period: String(c.period || "").trim() });
      }
    }
    if (!out.length && p) {
      var single = String(p.code || "").trim();
      if (single) out.push({ code: single, desc: "", period: "" });
    }
    return out;
  }
  function dealCodeList(key, codes) {
    return '<div class="code-list">' + codes.map(function (c, i) {
      return '<div class="code-item">' +
          '<div class="code-item-text">' +
            '<div class="code-item-code">' + esc(c.code) + '</div>' +
            (c.desc ? '<div class="code-item-desc">' + esc(c.desc) + '</div>' : '') +
            (c.period ? '<div class="code-item-period">유효기간 ' + esc(c.period) + '</div>' : '') +
          '</div>' +
          '<button class="btn btn-primary btn-sm" type="button" data-copy-code="' + esc(key) + '" data-code-index="' + i + '" aria-label="' + esc(c.code) + ' 할인코드 복사">코드 복사</button>' +
        "</div>";
    }).join("") + "</div>";
  }
  function dealCard(d) {
    var p = (CFG.partners && CFG.partners[d.key]) || {};
    var name = p.name || d.key;
    var codes = partnerCodes(p);
    var hasCode = codes.length > 0;
    var promoUrl = p.affiliateUrl || p.promoUrl || "";
    var isAff = !!p.affiliateUrl;
    var active = !!(p.enabled || promoUrl);
    var codeBox = hasCode
      ? dealCodeList(d.key, codes)
      : '<div class="code-box"><div class="code-text"><div class="code-label">할인코드</div><div class="code-empty">등록된 코드가 없어요.<br>공식 페이지에서 최신 코드를 확인하세요.</div></div>' +
        '<button class="btn btn-soft btn-sm" type="button" data-copy-guide="' + esc(d.key) + '">공식 안내 복사</button></div>';
    var cta = promoUrl
      ? '<a class="btn btn-primary" href="' + esc(promoUrl) + '" target="_blank" rel="noopener' + (isAff ? " sponsored" : "") + '">' + (isAff ? "제휴 링크로 이동" : "공식 이벤트 페이지") + " ↗</a>"
      : '<span class="btn btn-primary is-disabled" aria-disabled="true">공식 페이지 준비중</span>';
    var secondaryUrl = String(p.promoUrl || "").trim();
    var promoSecondary = (isAff && secondaryUrl && secondaryUrl !== String(p.affiliateUrl || "").trim())
      ? '<a class="btn btn-ghost" href="' + esc(secondaryUrl) + '" target="_blank" rel="noopener">공식 이벤트 페이지 ↗</a>'
      : "";
    var pillText = hasCode ? (codes.length > 1 ? "코드 " + codes.length + "개 등록" : "코드 등록됨") : (active ? "공식 페이지 확인" : "준비중");
    return '' +
      '<article class="deal-card" data-partner="' + esc(d.key) + '">' +
        '<div class="deal-head">' +
          '<span class="deal-logo" aria-hidden="true">' + esc(name.charAt(0)) + "</span>" +
          '<div class="deal-head-text"><h3 class="deal-name">' + esc(name) + '</h3><p class="deal-tag">' + esc(d.tag) + " · " + esc(d.promoTitle) + "</p></div>" +
          '<span class="status-pill' + (hasCode ? " on" : "") + '">' + pillText + "</span>" +
        "</div>" +
        '<p class="deal-what">' + esc(d.what) + "</p>" +
        codeBox +
        '<div class="deal-actions"><div class="deal-btns">' + cta + promoSecondary + '</div><span class="deal-date">' + esc(d.checked || CFG.dataCheckedLabel || "") + "</span></div>" +
      "</article>";
  }
  function renderDeals() {
    var grid = $("#dealsGrid");
    if (!grid) return;
    grid.innerHTML = (DATA.deals || []).map(dealCard).join("");
  }

  /* ---------- render: tours ---------- */
  function tourLink(partnerKey, tour) {
    var p = (CFG.partners && CFG.partners[partnerKey]) || {};
    var manual = tour.links && tour.links[partnerKey];
    if (manual) return manual;
    if (p.enabled && p.affiliateUrl) return p.affiliateUrl;
    return "";
  }
  function tourCard(t) {
    var kc = KIND_CLASS[t.kind] || "kind-tour";
    var actions = (t.partners || []).map(function (k) {
      var link = tourLink(k, t);
      var nm = partnerName(k);
      return link
        ? '<a class="btn btn-primary btn-sm" href="' + esc(link) + '" target="_blank" rel="noopener sponsored">' + esc(nm) + "에서 보기 ↗</a>"
        : '<span class="btn btn-sm is-disabled" aria-disabled="true">' + esc(nm) + " · 준비중</span>";
    }).join("");
    return '' +
      '<article class="tour-card" data-tour="' + esc(t.id) + '">' +
        '<div class="tour-top"><span class="kind-badge ' + kc + '">' + esc(t.kind) + '</span><span class="tour-area">' + esc(t.region) + " · " + esc(t.area) + "</span></div>" +
        '<h3 class="tour-title">' + esc(t.title) + "</h3>" +
        '<p class="tour-blurb">' + esc(t.blurb) + "</p>" +
        '<div class="tour-actions">' + actions + "</div>" +
      "</article>";
  }
  function renderTours() {
    var chips = $("#tourChips"), grid = $("#tourGrid"), empty = $("#tourEmpty");
    if (!grid) return;
    var regions = ["전체"];
    (DATA.tours || []).forEach(function (t) { if (regions.indexOf(t.region) < 0) regions.push(t.region); });
    if (regions.indexOf(state.tourRegion) < 0) state.tourRegion = "전체";
    if (chips) {
      chips.innerHTML = regions.map(function (r) {
        var n = r === "전체" ? DATA.tours.length : DATA.tours.filter(function (t) { return t.region === r; }).length;
        return '<button type="button" class="chip' + (state.tourRegion === r ? " active" : "") + '" data-tour-region="' + esc(r) + '" aria-pressed="' + (state.tourRegion === r) + '">' + esc(r) + ' <span class="cnt">' + n + "</span></button>";
      }).join("");
    }
    var list = DATA.tours.filter(function (t) { return state.tourRegion === "전체" || t.region === state.tourRegion; });
    grid.innerHTML = list.map(tourCard).join("");
    if (empty) empty.hidden = list.length !== 0;
    var pl = $("#tourPartnerLinks");
    if (pl && !pl.dataset.done) {
      var keys = ["klook", "myrealtrip"];
      pl.innerHTML = keys.map(function (k) {
        var p = CFG.partners && CFG.partners[k];
        var url = p && (p.affiliateUrl || p.promoUrl);
        if (!url) return "";
        var isAff = !!(p.affiliateUrl);
        return '<a href="' + esc(url) + '" target="_blank" rel="noopener' + (isAff ? " sponsored" : "") + '">' + esc(p.name) + (isAff ? " 제휴 링크로 이동" : " 공식 프로모션 페이지") + " ↗</a>";
      }).join("");
      pl.dataset.done = "1";
    }
  }

  /* ---------- render: gear ---------- */
  function gearCard(g) {
    var cp = CFG.coupangPartners || {};
    var link = (cp.enabled && g.link) ? g.link : "";
    var cta = link
      ? '<a class="btn btn-primary btn-sm" href="' + esc(link) + '" target="_blank" rel="noopener sponsored">쿠팡에서 보기 ↗</a>'
      : '<span class="btn btn-sm is-disabled" aria-disabled="true">쿠팡에서 보기<small>준비중</small></span>';
    return '' +
      '<article class="gear-card" data-gear="' + esc(g.id) + '">' +
        '<span class="gear-ico" aria-hidden="true">' + esc(g.icon) + "</span>" +
        '<div class="gear-text"><h3 class="gear-name">' + esc(g.name) + '</h3><p class="gear-blurb">' + esc(g.blurb) + "</p></div>" +
        '<div class="gear-cta">' + cta + "</div>" +
      "</article>";
  }
  function renderGear() {
    var grid = $("#gearGrid");
    if (!grid) return;
    grid.innerHTML = (DATA.gear || []).map(gearCard).join("");
    var note = $("#gearNote");
    if (note && CFG.coupangPartners && CFG.coupangPartners.note) {
      note.textContent = CFG.coupangPartners.note + " 가격·평점은 표시하지 않으며, 실제 정보는 연결된 쿠팡 페이지에서 확인하세요.";
    }
  }

  /* ---------- hotel detail sheet ---------- */
  function buildSheet(h) {
    var agodaUrl = getHotelPartnerUrl("agoda", h);
    var ota = OTA_KEYS.map(function (k) {
      var p = (CFG.partners && CFG.partners[k]) || {};
      var url = getHotelPartnerUrl(k, h);
      var nm = p.name || k;
      if (url) {
        return '<div class="ota-row"><div class="ota-name">' + esc(nm) + "</div>" +
          '<a class="btn btn-primary btn-sm" href="' + esc(url) + '" target="_blank" rel="noopener sponsored">날짜별 요금·빈 방 확인 ↗</a></div>';
      }
      var why = (p.enabled && p.hotelUrlTemplate) ? "이 숙소의 제휴 링크 준비중" : (p.enabled ? "제휴 호텔 링크 등록 시 자동 연결" : "제휴 ID 등록 시 자동 연결");
      return '<div class="ota-row"><div class="ota-name">' + esc(nm) + '<span class="ota-note">' + esc(why) + '</span></div><span class="btn btn-sm is-disabled" aria-disabled="true">준비중</span></div>';
    }).join("");

    var themeChips = (h.themes || []).map(function (t) { return '<span class="loc-chip">#' + esc(themeLabel(t)) + "</span>"; }).join("");
    var imgs = hotelImages(h);
    var n = imgs.length;
    var numBadge = '<span class="num-badge' + (h.isNew ? " is-new" : "") + '">#' + pad2(h.num) + "</span>";
    var newFlag = newFlagHtml(h);
    var mediaHtml;
    if (n > 1) {
      mediaHtml =
        '<div class="sheet-media has-gallery" data-gallery>' +
          '<div class="gallery-track" data-track role="group" aria-label="' + esc(h.name) + ' 사진 갤러리 ' + n + '장, 좌우 화살표나 키보드 ← → 로 이동">' +
            imgs.map(function (src, i) {
              return '<figure class="gallery-slide"><img src="' + esc(src) + '" alt="' + esc(mediaAlt(h, i, n)) + '" width="640" height="480" decoding="async" draggable="false"></figure>';
            }).join("") +
          "</div>" +
          numBadge +
          newFlag +
          '<button class="gallery-arrow prev" type="button" data-gallery-prev aria-label="이전 사진">‹</button>' +
          '<button class="gallery-arrow next" type="button" data-gallery-next aria-label="다음 사진">›</button>' +
          '<span class="photo-count" aria-hidden="true">1 / ' + n + "</span>" +
        "</div>" +
        '<div class="gallery-thumbs" role="group" aria-label="사진 목록">' +
          imgs.map(function (src, i) {
            return '<button class="gallery-thumb' + (i === 0 ? " active" : "") + '" type="button" data-goto="' + i + '" aria-label="사진 ' + (i + 1) + ' 보기"' + (i === 0 ? ' aria-current="true"' : "") + '>' +
              '<img src="' + esc(src) + '" alt="" width="80" height="60" loading="lazy" decoding="async" draggable="false">' +
            "</button>";
          }).join("") +
        "</div>";
    } else {
      mediaHtml =
        '<div class="sheet-media">' +
          '<img src="' + esc(imgs[0] || h.img || "") + '" alt="' + esc(h.name) + '" width="640" height="480">' +
          numBadge +
          newFlag +
        "</div>";
    }
    return '' +
      '<button class="sheet-close" type="button" data-close="1" aria-label="닫기">×</button>' +
      mediaHtml +
      '<div class="sheet-body">' +
        '<div class="sheet-loc">' +
          channelBadgeHtml(h) +
          '<span class="loc-chip">' + esc(h.country) + " · " + esc(h.city) + "</span>" +
          '<span class="loc-chip keyword">💬 댓글 키워드 ‘' + esc(h.keyword) + "’</span>" +
          themeChips +
        "</div>" +
        '<h2 class="sheet-title" id="sheetTitle">' + esc(h.name) + "</h2>" +
        (h.nameEn ? '<p class="sheet-en">' + esc(h.nameEn) + "</p>" : "") +
        '<p class="sheet-desc">' + esc(h.desc) + "</p>" +
        "<h3>핵심 포인트</h3>" + pointsHtml(h.points) +
        '<p class="tip"><span class="tip-label">솔직 체크</span><span>' + esc(h.tip) + "</span></p>" +
        '<div class="tag-row">' + (h.tags || []).map(function (t) { return '<span class="tag">#' + esc(t) + "</span>"; }).join("") + "</div>" +
        "<h3>예약하기</h3>" +
        '<div class="ota-list">' + ota + "</div>" +
        '<div class="sheet-actions">' +
          (h.reel ? '<a class="btn btn-ghost" href="' + esc(h.reel) + '" target="_blank" rel="noopener">릴스 다시 보기 ↗</a>' : "") +
          '<button class="btn btn-ghost" type="button" data-copy-link="' + h.num + '">숙소 링크 복사</button>' +
        "</div>" +
        '<p class="sheet-note">' + esc(CFG.dataCheckedLabel || "") + " 기준 · " + esc(CFG.priceNote || "") + " 가격·평점 숫자는 표시하지 않아요.</p>" +
        '<p class="sheet-disclaimer">' + esc(CFG.disclaimer || "") + "</p>" +
      "</div>";
  }

  function openHotel(num, opts) {
    opts = opts || {};
    var h = findHotel(num);
    if (!h) return;
    var modal = $("#modal"), sheet = $("#sheet");
    if (!modal || !sheet) return;
    if (!state.hotel) lastFocus = document.activeElement;
    state.hotel = num;
    sheet.innerHTML = buildSheet(h);
    bindTracks(sheet);
    sheet.scrollTop = 0;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (opts.photo) {
      var gTrack = sheet.querySelector(".gallery-track");
      if (gTrack) goToTrack(gTrack, opts.photo, { smooth: false });
    }
    if (opts.updateHash !== false) {
      var target = "#hotel-" + num;
      if (location.hash !== target) pushHash(target);
    }
    var closeBtn = $(".sheet-close", sheet);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeModal(opts) {
    opts = opts || {};
    var modal = $("#modal");
    if (!modal || modal.hidden) { state.hotel = null; return; }
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    state.hotel = null;
    if (opts.updateHash !== false && /^#hotel-\d+$/.test(location.hash)) {
      replaceHash("#" + state.tab);
    }
    if (opts.restoreFocus !== false && lastFocus && lastFocus.focus) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
    lastFocus = null;
  }

  /* ---------- tabs & hash routing ---------- */
  // file:// 에서도 동작하도록 pushState/replaceState 실패 시 location.hash 로 대체
  function pushHash(hash) {
    try { history.pushState(null, "", hash); }
    catch (e) { location.hash = hash; }
  }
  function replaceHash(hash) {
    try { history.replaceState(null, "", location.pathname + location.search + hash); }
    catch (e) { /* file:// 등에서 주소 변경이 막혀도 화면은 그대로 동작 */ }
  }

  function setTab(tab, opts) {
    opts = opts || {};
    if (TABS.indexOf(tab) < 0) tab = "hotels";
    state.tab = tab;
    TABS.forEach(function (t) {
      var panel = document.getElementById("panel-" + t);
      if (panel) panel.hidden = t !== tab;
    });
    $$(".tab[data-tab]").forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-tab") === tab ? "true" : "false");
    });
    if (opts.updateHash !== false && location.hash !== "#" + tab) {
      pushHash("#" + tab);
    }
    if (opts.scroll !== false) window.scrollTo({ top: 0, behavior: "auto" });
  }

  function parseHash() {
    var h = location.hash.replace(/^#/, "");
    if (/^hotel-\d+$/.test(h)) return { tab: "hotels", hotel: parseInt(h.split("-")[1], 10) };
    if (TABS.indexOf(h) >= 0) return { tab: h, hotel: null };
    return null;
  }

  function applyHash() {
    var r = parseHash();
    if (!r) return;
    if (r.hotel) {
      setTab("hotels", { updateHash: false, scroll: false });
      if (findHotel(r.hotel)) openHotel(r.hotel, { updateHash: false });
    } else {
      if (state.hotel) closeModal({ updateHash: false, restoreFocus: false });
      setTab(r.tab, { updateHash: false });
    }
  }

  /* ---------- events ---------- */
  function bindEvents() {
    var qInput = $("#q"), clearQ = $("#clearQ");
    if (qInput) {
      qInput.addEventListener("input", function () {
        state.q = qInput.value;
        if (clearQ) clearQ.hidden = !state.q;
        if (state.tab !== "hotels") setTab("hotels");
        renderHotels();
      });
    }
    if (clearQ) {
      clearQ.addEventListener("click", function () {
        state.q = "";
        if (qInput) { qInput.value = ""; qInput.focus(); }
        clearQ.hidden = true;
        renderHotels();
      });
    }
    var sortSel = $("#sort");
    if (sortSel) sortSel.addEventListener("change", function () { state.sort = sortSel.value; renderHotels(); });

    var resetBtn = $("#resetFilters");
    if (resetBtn) resetBtn.addEventListener("click", function () {
      state.q = ""; state.channel = "all"; state.country = "전체"; state.theme = "all";
      if (qInput) qInput.value = "";
      if (clearQ) clearQ.hidden = true;
      renderSpotlight();
      renderHotels();
    });

    document.addEventListener("click", function (e) {
      // 사진을 좌우로 스와이프·드래그한 직후의 클릭은 상세 모달을 열지 않는다
      if (suppressClickUntil && Date.now() - suppressClickUntil < 400) {
        suppressClickUntil = 0;
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      var t = e.target && e.target.closest ? e.target.closest("[data-detail],[data-close],[data-copy-code],[data-copy-guide],[data-copy-link],[data-channel],[data-country],[data-theme],[data-tour-region],[data-tab],[data-top],[data-goto],[data-carousel-prev],[data-carousel-next],[data-gallery-prev],[data-gallery-next]") : null;
      if (!t) return;

      if (t.hasAttribute("data-goto")) {
        var gi = parseInt(t.getAttribute("data-goto"), 10);
        var gt = null;
        if (t.closest(".carousel-track, .gallery-track")) gt = t.closest(".carousel-track, .gallery-track");
        else if (t.closest(".card-media")) gt = t.closest(".card-media").querySelector(".carousel-track");
        else if (t.closest(".gallery-thumbs")) {
          var gp = t.closest(".gallery-thumbs").parentNode;
          gt = gp && gp.querySelector ? gp.querySelector(".gallery-track") : null;
        }
        if (gt) goToTrack(gt, gi);
        return;
      }
      if (t.hasAttribute("data-carousel-prev") || t.hasAttribute("data-carousel-next")) {
        var cm = t.closest(".card-media");
        var ct = cm ? cm.querySelector(".carousel-track") : null;
        if (ct) stepTrack(ct, t.hasAttribute("data-carousel-next") ? 1 : -1);
        return;
      }
      if (t.hasAttribute("data-gallery-prev") || t.hasAttribute("data-gallery-next")) {
        var gm = t.closest(".sheet-media");
        var gr = gm ? gm.querySelector(".gallery-track") : null;
        if (gr) stepTrack(gr, t.hasAttribute("data-gallery-next") ? 1 : -1);
        return;
      }

      if (t.hasAttribute("data-detail")) {
        var startIdx = 0;
        if (t.classList.contains("media-slide") && t.parentNode) {
          startIdx = Array.prototype.indexOf.call(t.parentNode.children, t);
        }
        openHotel(parseInt(t.getAttribute("data-detail"), 10), { photo: startIdx > 0 ? startIdx : 0 });
        return;
      }
      if (t.hasAttribute("data-close")) { closeModal(); return; }
      if (t.hasAttribute("data-tab")) { if (state.hotel) closeModal({ updateHash: false }); setTab(t.getAttribute("data-tab")); return; }
      if (t.hasAttribute("data-top")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      if (t.hasAttribute("data-channel")) {
        state.channel = t.getAttribute("data-channel");
        renderSpotlight();
        renderHotels();
        return;
      }
      if (t.hasAttribute("data-country")) {
        state.country = t.getAttribute("data-country");
        renderHotels();
        return;
      }
      if (t.hasAttribute("data-theme")) {
        state.theme = t.getAttribute("data-theme");
        renderHotels();
        return;
      }
      if (t.hasAttribute("data-tour-region")) {
        state.tourRegion = t.getAttribute("data-tour-region");
        renderTours();
        return;
      }
      if (t.hasAttribute("data-copy-code")) {
        var key = t.getAttribute("data-copy-code");
        var p = CFG.partners && CFG.partners[key];
        if (p) {
          var codeList = partnerCodes(p);
          var ci = parseInt(t.getAttribute("data-code-index"), 10);
          var picked = (!isNaN(ci) && codeList[ci]) ? codeList[ci] : codeList[0];
          var codeVal = picked ? picked.code : String(p.code || "").trim();
          if (codeVal) copyText(codeVal, p.name + " 할인코드 " + codeVal + " 복사했어요");
        }
        return;
      }
      if (t.hasAttribute("data-copy-guide")) {
        var k2 = t.getAttribute("data-copy-guide");
        var p2 = CFG.partners && CFG.partners[k2];
        if (p2) copyText(p2.guide || p2.promoUrl || "", p2.name + " 공식 안내를 복사했어요");
        return;
      }
      if (t.hasAttribute("data-copy-link")) {
        var num = parseInt(t.getAttribute("data-copy-link"), 10);
        var base = location.href.split("#")[0];
        copyText(base + "#hotel-" + num, "숙소 링크를 복사했어요");
        return;
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" || e.key === "Esc") {
        if (state.hotel) closeModal();
        return;
      }
      if (!state.hotel) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var sheet = $("#sheet");
      var track = sheet ? sheet.querySelector(".gallery-track") : null;
      if (!track) return;
      e.preventDefault();
      stepTrack(track, e.key === "ArrowRight" ? 1 : -1);
    });

    /* 사진 트랙 스와이프/드래그 — 터치는 네이티브 스크롤, 마우스는 드래그로 넘김 */
    function trackOf(el) {
      return el && el.closest ? el.closest(".carousel-track, .gallery-track") : null;
    }
    document.addEventListener("pointerdown", function (e) {
      var track = trackOf(e.target);
      if (!track) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragState = {
        track: track, id: e.pointerId, x: e.clientX, y: e.clientY,
        scroll: track.scrollLeft, moved: false, mouse: e.pointerType === "mouse"
      };
    }, true);

    document.addEventListener("pointermove", function (e) {
      var d = dragState;
      if (!d || e.pointerId !== d.id) return;
      var dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.moved && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        d.moved = true;
        if (d.mouse) {
          d.track.classList.add("is-dragging");
          d.track._target = null;
          try { d.track.setPointerCapture(d.id); } catch (err) { /* noop */ }
        }
      }
      if (d.moved && d.mouse) {
        e.preventDefault();
        d.track.scrollLeft = d.scroll - dx;
      }
    }, { passive: false, capture: true });

    function endDrag(e) {
      var d = dragState;
      if (!d || e.pointerId !== d.id) return;
      dragState = null;
      var moved = d.moved || Math.abs(d.track.scrollLeft - d.scroll) > 4;
      if (d.mouse) {
        d.track.classList.remove("is-dragging");
        if (moved) {
          var idx = trackIndex(d.track);
          d.track._target = null;
          goToTrack(d.track, idx);
        }
      }
      if (moved) suppressClickUntil = Date.now();
    }
    document.addEventListener("pointerup", endDrag, true);
    document.addEventListener("pointercancel", endDrag, true);
    document.addEventListener("dragstart", function (e) {
      if (trackOf(e.target)) e.preventDefault();
    });

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        $$(".carousel-track, .gallery-track").forEach(function (track) {
          var idx = trackCount(track);
          track._target = null;
          track.scrollTo({ left: idx * track.clientWidth, behavior: "auto" });
        });
      }, 120);
    });

    window.addEventListener("popstate", applyHash);
    window.addEventListener("hashchange", applyHash);
  }

  /* ---------- init ---------- */
  function initialChannel() {
    try {
      var ch = new URLSearchParams(location.search).get("ch");
      if (!ch) return "all";
      ch = String(ch).trim().toLowerCase();
      if (ch === "all" || ch === "전체") return "all";
      if ((CFG.channels || {})[ch]) return ch;
    } catch (e) { /* URLSearchParams 미지원 등은 전체로 */ }
    return "all";
  }

  function init() {
    applyBranding();
    state.channel = initialChannel();
    var sh = $("#statHotels"); if (sh) sh.textContent = String(HOTELS.length);
    var sd = $("#statDeals"); if (sd) sd.textContent = String((DATA.deals || []).length);
    var st = $("#statTours"); if (st) st.textContent = String((DATA.tours || []).length);
    renderSpotlight();
    renderHotels();
    renderDeals();
    renderTours();
    renderGear();
    bindEvents();

    var r = parseHash();
    if (r) {
      applyHash();
    } else {
      setTab("hotels", { updateHash: false, scroll: false });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
