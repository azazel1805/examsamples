module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const word = String((req.query && req.query.word) || "").trim().slice(0, 60);
  if (!word) {
    res.status(400).json({ error: "Missing query parameter 'word'" });
    return;
  }

  const dictUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`;
  const trUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=tr&dt=t&q=${encodeURIComponent(word)}`;

  const [dictResult, trResult] = await Promise.allSettled([
    fetch(dictUrl).then(async (r) => (r.ok ? r.json() : null)),
    fetch(trUrl).then(async (r) => (r.ok ? r.json() : null))
  ]);

  const dictData = dictResult.status === "fulfilled" ? dictResult.value : null;
  const trData = trResult.status === "fulfilled" ? trResult.value : null;

  const entry = Array.isArray(dictData) ? dictData[0] : null;
  let tr = "";
  if (Array.isArray(trData) && Array.isArray(trData[0])) {
    tr = trData[0]
      .map((part) => (Array.isArray(part) ? part[0] : ""))
      .join("")
      .trim();
  }

  if (!entry && !tr) {
    res.status(404).json({ error: "Word not found" });
    return;
  }

  let ipa = "";
  let audio = "";
  if (entry) {
    ipa = entry.phonetic || "";
    if (Array.isArray(entry.phonetics)) {
      for (const p of entry.phonetics) {
        if (!ipa && p && p.text) ipa = p.text;
        if (!audio && p && p.audio) audio = p.audio;
      }
    }
  }

  const meanings = entry && Array.isArray(entry.meanings) ? entry.meanings : [];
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

  res.setHeader("Cache-Control", "s-maxage=86400, stale-while-revalidate=604800");
  res.status(200).json({
    word: (entry && entry.word) || word,
    tr,
    pos,
    ipa,
    audio,
    definitions,
    examples,
    synonyms: [...synonyms].slice(0, 6),
    antonyms: [...antonyms].slice(0, 6),
    source: "external"
  });
};
