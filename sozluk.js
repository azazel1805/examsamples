(() => {
  const DATA_URL = "data/oxford_master_5000.json";
  const FAV_STORAGE_KEY = "levelup_dict_favs";
  const PEXELS_KEY_STORAGE = "levelup_pexels_key";
  const PEXELS_CACHE_STORAGE = "levelup_pexels_cache";
  const EXTERNAL_CACHE_STORAGE = "levelup_ext_dict_cache";
  const PAGE_SIZE = 60;

  const POS_TR = {
    noun: "isim",
    verb: "fiil",
    adjective: "sıfat",
    adverb: "zarf",
    preposition: "edat",
    conjunction: "bağlaç",
    pronoun: "zamir",
    determiner: "belirteç",
    interjection: "ünlem",
    number: "sayı",
    article: "tanımlık"
  };

  const $ = (s) => document.querySelector(s);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };

  let allWords = [];
  let wordMap = new Map();
  let filteredWords = [];
  let shownCount = 0;
  let currentDetailIndex = -1;
  let currentDetailWord = null;
  let pexelsAbort = null;
  let externalAbort = null;
  let serverPexelsStatus = "unknown"; // unknown | active | unconfigured | unavailable

  const state = {
    query: "",
    level: "all",
    oxford: "all",
    pos: "all",
    letter: "all"
  };

  const loadJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const saveJson = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors
    }
  };

  const favorites = new Set(loadJson(FAV_STORAGE_KEY, []));
  const pexelsCache = loadJson(PEXELS_CACHE_STORAGE, {});
  const externalCache = loadJson(EXTERNAL_CACHE_STORAGE, {});

  const getPexelsKey = () => {
    const stored = (localStorage.getItem(PEXELS_KEY_STORAGE) || "").trim();
    if (stored) return stored;
    const cfg = (typeof window.PEXELS_API_KEY === "string" ? window.PEXELS_API_KEY : "").trim();
    if (cfg && cfg !== "YOUR_PEXELS_API_KEY_HERE") return cfg;
    return "";
  };

  const updatePexelsButton = () => {
    const btn = $("#pexelsBtn");
    const isActive = serverPexelsStatus === "active" || Boolean(getPexelsKey());
    btn.classList.toggle("configured", isActive);
    btn.lastElementChild.textContent =
      serverPexelsStatus === "active"
        ? "Pexels aktif (env)"
        : getPexelsKey()
          ? "Pexels aktif"
          : "Pexels görselleri";
  };

  const speakWord = (word, audioUrl = "") => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play().catch(() => speakWithSynthesis(word));
      return;
    }
    speakWithSynthesis(word);
  };

  const speakWithSynthesis = (word) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(word);
    utter.lang = "en-US";
    utter.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find((v) => v.lang === "en-US") || voices.find((v) => v.lang.startsWith("en"));
    if (enVoice) utter.voice = enVoice;
    window.speechSynthesis.speak(utter);
  };

  const toggleFavorite = (wordKey) => {
    if (favorites.has(wordKey)) {
      favorites.delete(wordKey);
    } else {
      favorites.add(wordKey);
    }
    saveJson(FAV_STORAGE_KEY, [...favorites]);
    $("#statFav").textContent = favorites.size.toLocaleString("tr-TR");
  };

  const makeLevelBadge = (level) => {
    const lvl = (level || "").toLowerCase();
    const allowed = ["a1", "a2", "b1", "b2", "c1"];
    if (allowed.includes(lvl)) return el("span", lvl.toUpperCase(), `badge badge-${lvl}`);
    return el("span", "GENEL", "badge badge-none");
  };

  const makeBadges = (item, includePos = true) => {
    const frag = document.createDocumentFragment();
    if (item.source === "external") {
      frag.append(el("span", "DIŞ SÖZLÜK", "badge badge-ext"));
    } else {
      frag.append(makeLevelBadge(item.level));
      if (item.oxford) {
        frag.append(el("span", `OX ${item.oxford}`, "badge badge-ox"));
      }
    }
    if (includePos && item.pos) {
      const label = POS_TR[item.pos] || item.pos;
      frag.append(el("span", label, "badge badge-pos"));
    }
    return frag;
  };

  const normalizeEn = (s) => (s || "").toLowerCase().trim();
  const normalizeTr = (s) => (s || "").toLocaleLowerCase("tr-TR").trim();

  const applyFilters = () => {
    const qEn = normalizeEn(state.query);
    const qTr = normalizeTr(state.query);
    const hasQuery = Boolean(qEn);

    const matched = [];
    for (const item of allWords) {
      const wordEn = item.word.toLowerCase();
      if (state.level === "fav" && !favorites.has(wordEn)) continue;
      if (state.level !== "all" && state.level !== "fav" && (item.level || "").toLowerCase() !== state.level) {
        continue;
      }
      if (state.oxford !== "all" && String(item.oxford) !== state.oxford) continue;
      if (state.pos !== "all" && (item.pos || "").toLowerCase() !== state.pos) continue;
      if (state.letter !== "all" && !wordEn.startsWith(state.letter)) continue;

      let rank = 99;
      if (hasQuery) {
        const trLower = normalizeTr(item.tr);
        const matchEn = wordEn.includes(qEn) || wordEn.includes(qTr);
        const matchTr = trLower.includes(qTr) || trLower.includes(qEn);
        if (!matchEn && !matchTr) continue;
        if (wordEn === qEn) rank = 0;
        else if (wordEn.startsWith(qEn)) rank = 1;
        else if (trLower === qTr || trLower.startsWith(qTr)) rank = 2;
        else if (matchEn) rank = 3;
        else rank = 4;
      }
      matched.push({ item, rank });
    }

    if (hasQuery) {
      matched.sort((a, b) => a.rank - b.rank || a.item.word.localeCompare(b.item.word, "en"));
    }
    filteredWords = matched.map((m) => m.item);

    shownCount = 0;
    $("#wordGrid").innerHTML = "";
    const countText = `${filteredWords.length.toLocaleString("tr-TR")} kelime bulundu`;
    $("#resultsCount").textContent = countText;

    const empty = filteredWords.length === 0;
    const extBtn = $("#externalLookupBtn");
    if (empty && hasQuery && state.level !== "fav") {
      $("#emptyTitle").textContent = `"${state.query.trim()}" Oxford 5000 listesinde yok`;
      $("#emptyDesc").textContent = "Ücretsiz sözlükten anlam, telaffuz ve örnek cümle getirebilirsin.";
      extBtn.classList.remove("hidden");
    } else if (empty) {
      $("#emptyTitle").textContent = "Sonuç bulunamadı";
      $("#emptyDesc").textContent = "Arama terimini veya filtreleri değiştirerek tekrar deneyebilirsin.";
      extBtn.classList.add("hidden");
    } else {
      extBtn.classList.add("hidden");
    }
    $("#emptyState").classList.toggle("hidden", !empty);
    $("#wordGrid").classList.toggle("hidden", empty);

    if (!empty) {
      renderMore();
    } else {
      $("#loadMoreBtn").classList.add("hidden");
    }
  };

  const createWordCard = (item, idx) => {
    const key = item.word.toLowerCase();
    const card = el("article", null, "word-card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${item.word}: ${item.tr}`);

    const top = el("div", null, "word-card-top");
    const titleWrap = el("div", null, "word-card-title");
    titleWrap.append(el("h3", item.word));
    if (item.ipa) titleWrap.append(el("span", item.ipa, "word-ipa"));

    const actions = el("div", null, "word-card-actions");
    const speakBtn = el("button", "🔊", "mini-icon-btn");
    speakBtn.type = "button";
    speakBtn.title = "Telaffuz dinle";
    speakBtn.setAttribute("aria-label", `${item.word} telaffuz`);
    speakBtn.onclick = (e) => {
      e.stopPropagation();
      speakWord(item.word, item.audio || "");
    };

    const isFav = favorites.has(key);
    const favBtn = el("button", isFav ? "★" : "☆", `mini-icon-btn fav${isFav ? " is-fav" : ""}`);
    favBtn.type = "button";
    favBtn.title = isFav ? "Favorilerden çıkar" : "Favorilere ekle";
    favBtn.setAttribute("aria-label", favBtn.title);
    favBtn.onclick = (e) => {
      e.stopPropagation();
      toggleFavorite(key);
      const nowFav = favorites.has(key);
      favBtn.textContent = nowFav ? "★" : "☆";
      favBtn.classList.toggle("is-fav", nowFav);
      if (state.level === "fav" && !nowFav) applyFilters();
    };

    actions.append(speakBtn, favBtn);
    top.append(titleWrap, actions);

    const tr = el("div", item.tr || "—", "word-tr");
    const badges = el("div", null, "word-badges");
    badges.append(makeBadges(item));

    card.append(top, tr, badges);
    card.onclick = () => openDetail(item, idx);
    card.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDetail(item, idx);
      }
    };
    return card;
  };

  const renderMore = () => {
    const grid = $("#wordGrid");
    const nextEnd = Math.min(shownCount + PAGE_SIZE, filteredWords.length);
    const frag = document.createDocumentFragment();
    for (let i = shownCount; i < nextEnd; i++) {
      frag.append(createWordCard(filteredWords[i], i));
    }
    grid.append(frag);
    shownCount = nextEnd;

    const btn = $("#loadMoreBtn");
    const remaining = filteredWords.length - shownCount;
    btn.classList.toggle("hidden", remaining <= 0);
    if (remaining > 0) {
      btn.innerHTML = `Daha fazla göster (${remaining.toLocaleString("tr-TR")} kaldı) <span>↓</span>`;
    }
  };

  const setMediaPlaceholder = (word, hint) => {
    $("#detailImg").classList.add("hidden");
    $("#detailImg").removeAttribute("src");
    $("#pexelsCredit").classList.add("hidden");
    $("#detailPlaceholder").classList.remove("hidden");
    $("#placeholderWord").textContent = word.toUpperCase();
    $("#placeholderHint").textContent = hint;
  };

  const applyPexelsPhoto = (word, photo) => {
    const img = $("#detailImg");
    img.src = photo.src;
    img.alt = photo.alt || word;
    img.onload = () => {
      $("#detailPlaceholder").classList.add("hidden");
      img.classList.remove("hidden");
    };
    img.onerror = () => {
      setMediaPlaceholder(word, "Görsel yüklenemedi.");
    };
    const credit = $("#pexelsCredit");
    credit.innerHTML = "";
    credit.append("Fotoğraf: ");
    const a1 = el("a", photo.photographer || "Pexels");
    a1.href = photo.photographer_url || "https://www.pexels.com";
    a1.target = "_blank";
    a1.rel = "noopener noreferrer";
    const a2 = el("a", "Pexels");
    a2.href = photo.url || "https://www.pexels.com";
    a2.target = "_blank";
    a2.rel = "noopener noreferrer";
    credit.append(a1, " · ", a2);
    credit.classList.remove("hidden");
  };

  const loadPexelsImage = async (word) => {
    if (pexelsAbort) {
      pexelsAbort.abort();
      pexelsAbort = null;
    }

    const cacheKey = word.toLowerCase();
    if (pexelsCache[cacheKey]) {
      if (pexelsCache[cacheKey].none) {
        setMediaPlaceholder(word, "Bu kelime için uygun fotoğraf bulunamadı.");
      } else {
        applyPexelsPhoto(word, pexelsCache[cacheKey]);
      }
      return;
    }

    setMediaPlaceholder(word, "Pexels görseli yükleniyor...");
    pexelsAbort = new AbortController();

    // 1. Prefer Vercel serverless endpoint reading process.env.PEXELS_API_KEY
    if (serverPexelsStatus !== "unconfigured" && serverPexelsStatus !== "unavailable") {
      try {
        const res = await fetch(`/api/pexels?q=${encodeURIComponent(word)}`, {
          signal: pexelsAbort.signal
        });
        if (res.ok) {
          serverPexelsStatus = "active";
          updatePexelsButton();
          const data = await res.json();
          if (!data.photo) {
            pexelsCache[cacheKey] = { none: true };
            saveJson(PEXELS_CACHE_STORAGE, pexelsCache);
            setMediaPlaceholder(word, "Bu kelime için uygun fotoğraf bulunamadı.");
            return;
          }
          pexelsCache[cacheKey] = data.photo;
          saveJson(PEXELS_CACHE_STORAGE, pexelsCache);
          if (currentDetailWord && currentDetailWord.word.toLowerCase() === cacheKey) {
            applyPexelsPhoto(word, data.photo);
          }
          return;
        }
        if (res.status === 503) {
          serverPexelsStatus = "unconfigured";
          updatePexelsButton();
        } else if (res.status === 404) {
          serverPexelsStatus = "unavailable";
        } else if (res.status === 429) {
          setMediaPlaceholder(word, "Pexels istek limiti doldu, biraz sonra tekrar dene.");
          return;
        }
      } catch (err) {
        if (err.name === "AbortError") return;
        serverPexelsStatus = "unavailable";
      }
    }

    // 2. Fallback: user-supplied browser API key in localStorage (if server env not set)
    const apiKey = getPexelsKey();
    if (!apiKey) {
      setMediaPlaceholder(
        word,
        serverPexelsStatus === "unconfigured"
          ? "Vercel'de PEXELS_API_KEY tanımlı değil. İstersen sağ üstten geçici anahtar ekleyebilirsin."
          : "Görsel görmek için Vercel PEXELS_API_KEY veya sağ üstten Pexels API anahtarı ekleyebilirsin."
      );
      return;
    }

    try {
      const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(word)}&per_page=1&orientation=landscape`;
      const res = await fetch(url, {
        headers: { Authorization: apiKey },
        signal: pexelsAbort.signal
      });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          setMediaPlaceholder(word, "Pexels API anahtarı geçersiz görünüyor.");
        } else if (res.status === 429) {
          setMediaPlaceholder(word, "Pexels istek limiti doldu, biraz sonra tekrar dene.");
        } else {
          setMediaPlaceholder(word, "Pexels görseli şu an alınamadı.");
        }
        return;
      }
      const data = await res.json();
      const first = data.photos && data.photos[0];
      if (!first) {
        pexelsCache[cacheKey] = { none: true };
        saveJson(PEXELS_CACHE_STORAGE, pexelsCache);
        setMediaPlaceholder(word, "Bu kelime için uygun fotoğraf bulunamadı.");
        return;
      }
      const cached = {
        src: first.src.large || first.src.medium,
        alt: first.alt || word,
        photographer: first.photographer,
        photographer_url: first.photographer_url,
        url: first.url
      };
      pexelsCache[cacheKey] = cached;
      saveJson(PEXELS_CACHE_STORAGE, pexelsCache);
      if (currentDetailWord && currentDetailWord.word.toLowerCase() === cacheKey) {
        applyPexelsPhoto(word, cached);
      }
    } catch (err) {
      if (err.name === "AbortError") return;
      setMediaPlaceholder(word, "Görsel yüklenirken bağlantı hatası oluştu.");
    }
  };

  const fetchDirectFreeDictionary = async (word, signal) => {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`, {
      signal
    });
    if (!res.ok) return null;
    const json = await res.json();
    const entry = Array.isArray(json) ? json[0] : null;
    if (!entry) return null;

    let ipa = entry.phonetic || "";
    let audio = "";
    if (Array.isArray(entry.phonetics)) {
      for (const p of entry.phonetics) {
        if (!ipa && p && p.text) ipa = p.text;
        if (!audio && p && p.audio) audio = p.audio;
      }
    }
    const meanings = Array.isArray(entry.meanings) ? entry.meanings : [];
    const pos = meanings[0] && meanings[0].partOfSpeech ? meanings[0].partOfSpeech : "";
    const definitions = [];
    const examples = [];
    const synonyms = new Set();
    const antonyms = new Set();
    for (const m of meanings) {
      if (Array.isArray(m.synonyms)) m.synonyms.forEach((s) => s && synonyms.add(s));
      if (Array.isArray(m.antonyms)) m.antonyms.forEach((a) => a && antonyms.add(a));
      if (Array.isArray(m.definitions)) {
        for (const d of m.definitions) {
          if (d.definition && definitions.length < 3) definitions.push(d.definition);
          if (d.example && examples.length < 3) examples.push(d.example);
          if (Array.isArray(d.synonyms)) d.synonyms.forEach((s) => s && synonyms.add(s));
          if (Array.isArray(d.antonyms)) d.antonyms.forEach((a) => a && antonyms.add(a));
        }
      }
    }
    return {
      word: entry.word || word,
      tr: "",
      pos,
      ipa,
      audio,
      definitions,
      examples,
      synonyms: [...synonyms].slice(0, 6),
      antonyms: [...antonyms].slice(0, 6),
      source: "external"
    };
  };

  const renderExternalResult = (entry) => {
    filteredWords = [entry];
    shownCount = 1;
    $("#wordGrid").innerHTML = "";
    $("#wordGrid").append(createWordCard(entry, 0));
    $("#wordGrid").classList.remove("hidden");
    $("#emptyState").classList.add("hidden");
    $("#loadMoreBtn").classList.add("hidden");
    $("#resultsCount").textContent = "Dış sözlükte 1 sonuç bulundu";
  };

  const lookupExternalWord = async (rawQuery) => {
    const word = (rawQuery || "").trim();
    if (!word) return;
    const key = word.toLowerCase();

    if (externalCache[key]) {
      renderExternalResult(externalCache[key]);
      return;
    }

    if (externalAbort) externalAbort.abort();
    externalAbort = new AbortController();

    const extBtn = $("#externalLookupBtn");
    extBtn.disabled = true;
    extBtn.textContent = "Aranıyor...";
    $("#emptyTitle").textContent = `"${word}" ücretsiz sözlükte aranıyor...`;

    try {
      let entry = null;
      // 1. Prefer Vercel /api/lookup (merges dictionaryapi.dev + Turkish translation)
      try {
        const res = await fetch(`/api/lookup?word=${encodeURIComponent(word)}`, {
          signal: externalAbort.signal
        });
        if (res.ok) {
          entry = await res.json();
        }
      } catch (err) {
        if (err.name === "AbortError") return;
      }

      // 2. Fallback: direct browser lookup on free dictionaryapi.dev
      if (!entry) {
        entry = await fetchDirectFreeDictionary(word, externalAbort.signal);
      }

      if (!entry) {
        $("#emptyTitle").textContent = `"${word}" bulunamadı`;
        $("#emptyDesc").textContent = "Hem Oxford 5000 listesinde hem de ücretsiz sözlükte eşleşme bulunamadı.";
        extBtn.classList.add("hidden");
        return;
      }

      externalCache[key] = entry;
      saveJson(EXTERNAL_CACHE_STORAGE, externalCache);
      renderExternalResult(entry);
    } catch (err) {
      if (err.name === "AbortError") return;
      $("#emptyTitle").textContent = "Dış sözlüğe bağlanılamadı";
      $("#emptyDesc").textContent = "Bağlantını kontrol edip tekrar deneyebilirsin.";
    } finally {
      extBtn.disabled = false;
      extBtn.innerHTML = "Ücretsiz sözlükte ara <span>→</span>";
    }
  };

  const renderChipList = (container, items, isAnt = false) => {
    container.innerHTML = "";
    items.forEach((txt) => {
      const target = wordMap.get(txt.toLowerCase());
      const chip = el("span", txt, `chip${isAnt ? " ant" : ""}${target ? " clickable" : ""}`);
      if (target) {
        chip.title = `${target.word}: ${target.tr}`;
        chip.onclick = () => {
          const foundIdx = filteredWords.findIndex((x) => x.word.toLowerCase() === target.word.toLowerCase());
          openDetail(target, foundIdx);
        };
      }
      container.append(chip);
    });
  };

  const openDetail = (item, idx = -1) => {
    currentDetailWord = item;
    currentDetailIndex = idx;

    $("#detailWord").textContent = item.word;
    $("#detailIpa").textContent = item.ipa || "";
    $("#detailBadges").innerHTML = "";
    $("#detailBadges").append(makeBadges(item));
    $("#detailTr").textContent = item.tr || "Türkçe çeviri mevcut değil";

    const key = item.word.toLowerCase();
    const isFav = favorites.has(key);
    const favBtn = $("#detailFavBtn");
    favBtn.textContent = isFav ? "★" : "☆";
    favBtn.classList.toggle("is-fav", isFav);

    // English definitions (for external dictionary entries)
    const defs = item.definitions || [];
    $("#detailDefsWrap").classList.toggle("hidden", defs.length === 0);
    const defsBox = $("#detailDefs");
    defsBox.innerHTML = "";
    defs.forEach((def) => defsBox.append(el("div", def, "example-item")));

    // Examples
    const examples = item.examples || [];
    $("#detailExamplesWrap").classList.toggle("hidden", examples.length === 0);
    const exBox = $("#detailExamples");
    exBox.innerHTML = "";
    examples.forEach((ex) => exBox.append(el("div", ex, "example-item")));

    // Collocations
    const colloc = item.collocations || [];
    $("#detailCollocWrap").classList.toggle("hidden", colloc.length === 0);
    renderChipList($("#detailColloc"), colloc, false);

    // Synonyms
    const syn = item.synonyms || [];
    $("#detailSynWrap").classList.toggle("hidden", syn.length === 0);
    renderChipList($("#detailSyn"), syn, false);

    // Antonyms
    const ant = item.antonyms || [];
    $("#detailAntWrap").classList.toggle("hidden", ant.length === 0);
    renderChipList($("#detailAnt"), ant, true);

    $("#prevWordBtn").disabled = currentDetailIndex <= 0;
    $("#nextWordBtn").disabled = currentDetailIndex < 0 || currentDetailIndex >= filteredWords.length - 1;

    $("#detailModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";

    loadPexelsImage(item.word);
  };

  const closeDetail = () => {
    if (pexelsAbort) {
      pexelsAbort.abort();
      pexelsAbort = null;
    }
    $("#detailModal").classList.add("hidden");
    document.body.style.overflow = "";
    currentDetailWord = null;
  };

  const buildAlphabetBar = () => {
    const bar = $("#alphabetBar");
    const items = ["all", ..."abcdefghijklmnopqrstuvwxyz"];
    items.forEach((ch) => {
      const btn = el("button", ch === "all" ? "Tümü" : ch.toUpperCase(), `alpha-btn${ch === "all" ? " active" : ""}`);
      btn.type = "button";
      btn.dataset.letter = ch;
      btn.onclick = () => {
        state.letter = ch;
        bar.querySelectorAll(".alpha-btn").forEach((b) => b.classList.toggle("active", b === btn));
        applyFilters();
      };
      bar.append(btn);
    });
  };

  const wireEvents = () => {
    let searchTimer = null;
    const searchInput = $("#searchInput");
    const clearBtn = $("#clearSearch");

    const runSearchNow = () => {
      clearTimeout(searchTimer);
      const val = searchInput.value;
      clearBtn.classList.toggle("hidden", !val);
      state.query = val;
      if (allWords.length) applyFilters();
    };

    searchInput.addEventListener("input", () => {
      const val = searchInput.value;
      clearBtn.classList.toggle("hidden", !val);
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = val;
        if (allWords.length) applyFilters();
      }, 80);
    });

    searchInput.addEventListener("search", runSearchNow);
    searchInput.addEventListener("change", runSearchNow);
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runSearchNow();
        if (allWords.length && filteredWords.length === 0 && state.query.trim() && state.level !== "fav") {
          lookupExternalWord(state.query);
        }
      }
    });

    $("#externalLookupBtn").onclick = () => lookupExternalWord(state.query);

    clearBtn.onclick = () => {
      searchInput.value = "";
      clearBtn.classList.add("hidden");
      state.query = "";
      applyFilters();
      searchInput.focus();
    };

    $("#oxfordFilter").onchange = (e) => {
      state.oxford = e.target.value;
      applyFilters();
    };

    $("#posFilter").onchange = (e) => {
      state.pos = e.target.value;
      applyFilters();
    };

    $("#levelPills").querySelectorAll(".pill").forEach((btn) => {
      btn.onclick = () => {
        state.level = btn.dataset.level;
        $("#levelPills").querySelectorAll(".pill").forEach((b) => b.classList.toggle("active", b === btn));
        applyFilters();
      };
    });

    $("#resetFiltersBtn").onclick = () => {
      state.query = "";
      state.level = "all";
      state.oxford = "all";
      state.pos = "all";
      state.letter = "all";
      searchInput.value = "";
      clearBtn.classList.add("hidden");
      $("#oxfordFilter").value = "all";
      $("#posFilter").value = "all";
      $("#levelPills").querySelectorAll(".pill").forEach((b) => b.classList.toggle("active", b.dataset.level === "all"));
      $("#alphabetBar").querySelectorAll(".alpha-btn").forEach((b) => b.classList.toggle("active", b.dataset.letter === "all"));
      applyFilters();
    };

    $("#loadMoreBtn").onclick = renderMore;

    $("#randomWordBtn").onclick = () => {
      const pool = filteredWords.length > 0 ? filteredWords : allWords;
      if (!pool.length) return;
      const idx = Math.floor(Math.random() * pool.length);
      openDetail(pool[idx], filteredWords.length > 0 ? idx : -1);
    };

    // Detail modal
    $("#closeDetailBtn").onclick = closeDetail;
    $("#detailModal").onclick = (e) => {
      if (e.target === $("#detailModal")) closeDetail();
    };
    $("#detailSpeakBtn").onclick = () => {
      if (currentDetailWord) speakWord(currentDetailWord.word, currentDetailWord.audio || "");
    };
    $("#detailFavBtn").onclick = () => {
      if (!currentDetailWord) return;
      const key = currentDetailWord.word.toLowerCase();
      toggleFavorite(key);
      const nowFav = favorites.has(key);
      $("#detailFavBtn").textContent = nowFav ? "★" : "☆";
      $("#detailFavBtn").classList.toggle("is-fav", nowFav);
      applyFilters();
    };
    $("#prevWordBtn").onclick = () => {
      if (currentDetailIndex > 0) openDetail(filteredWords[currentDetailIndex - 1], currentDetailIndex - 1);
    };
    $("#nextWordBtn").onclick = () => {
      if (currentDetailIndex >= 0 && currentDetailIndex < filteredWords.length - 1) {
        openDetail(filteredWords[currentDetailIndex + 1], currentDetailIndex + 1);
      }
    };

    // Pexels settings modal
    const pexelsModal = $("#pexelsModal");
    $("#pexelsBtn").onclick = () => {
      $("#pexelsKeyInput").value = localStorage.getItem(PEXELS_KEY_STORAGE) || "";
      pexelsModal.classList.remove("hidden");
    };
    $("#closePexelsModal").onclick = () => pexelsModal.classList.add("hidden");
    pexelsModal.onclick = (e) => {
      if (e.target === pexelsModal) pexelsModal.classList.add("hidden");
    };
    $("#savePexelsKey").onclick = () => {
      const val = $("#pexelsKeyInput").value.trim();
      if (val) {
        localStorage.setItem(PEXELS_KEY_STORAGE, val);
      }
      updatePexelsButton();
      pexelsModal.classList.add("hidden");
      if (currentDetailWord) loadPexelsImage(currentDetailWord.word);
    };
    $("#removePexelsKey").onclick = () => {
      localStorage.removeItem(PEXELS_KEY_STORAGE);
      $("#pexelsKeyInput").value = "";
      updatePexelsButton();
      pexelsModal.classList.add("hidden");
      if (currentDetailWord) loadPexelsImage(currentDetailWord.word);
    };

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (!$("#detailModal").classList.contains("hidden")) {
        if (e.key === "Escape") closeDetail();
        if (e.key === "ArrowLeft" && currentDetailIndex > 0) {
          openDetail(filteredWords[currentDetailIndex - 1], currentDetailIndex - 1);
        }
        if (e.key === "ArrowRight" && currentDetailIndex >= 0 && currentDetailIndex < filteredWords.length - 1) {
          openDetail(filteredWords[currentDetailIndex + 1], currentDetailIndex + 1);
        }
      } else if (!$("#pexelsModal").classList.contains("hidden") && e.key === "Escape") {
        pexelsModal.classList.add("hidden");
      }
    });
  };

  const init = async () => {
    buildAlphabetBar();
    updatePexelsButton();
    wireEvents();
    $("#statFav").textContent = favorites.size.toLocaleString("tr-TR");

    try {
      const res = await fetch(DATA_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      allWords = await res.json();
      wordMap = new Map(allWords.map((w) => [w.word.toLowerCase(), w]));

      const ox3000 = allWords.filter((w) => Number(w.oxford) === 3000).length;
      const ox5000 = allWords.filter((w) => Number(w.oxford) === 5000).length;
      $("#statTotal").textContent = allWords.length.toLocaleString("tr-TR");
      $("#statOx3000").textContent = ox3000.toLocaleString("tr-TR");
      $("#statOx5000").textContent = ox5000.toLocaleString("tr-TR");

      $("#loadingState").classList.add("hidden");
      applyFilters();
    } catch (err) {
      $("#loadingState").textContent = `Sözlük verisi yüklenemedi (${err.message}). Sayfayı yerel bir sunucu üzerinden açmayı dene.`;
      $("#resultsCount").textContent = "Hata";
    }
  };

  init();
})();
