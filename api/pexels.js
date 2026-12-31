module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const apiKey = (process.env.PEXELS_API_KEY || "").trim();
  if (!apiKey) {
    res.status(503).json({ error: "PEXELS_API_KEY environment variable is not configured" });
    return;
  }

  const q = String((req.query && req.query.q) || "").trim().slice(0, 80);
  if (!q) {
    res.status(400).json({ error: "Missing query parameter 'q'" });
    return;
  }

  try {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=1&orientation=landscape`;
    const response = await fetch(url, {
      headers: { Authorization: apiKey }
    });

    if (!response.ok) {
      const status = response.status === 429 ? 429 : 502;
      res.status(status).json({ error: `Pexels API error (${response.status})` });
      return;
    }

    const data = await response.json();
    const first = data && data.photos && data.photos[0];
    res.setHeader("Cache-Control", "s-maxage=86400, stale-while-revalidate=604800");

    if (!first) {
      res.status(200).json({ photo: null });
      return;
    }

    res.status(200).json({
      photo: {
        src: (first.src && (first.src.large || first.src.medium)) || "",
        alt: first.alt || q,
        photographer: first.photographer || "Pexels",
        photographer_url: first.photographer_url || "https://www.pexels.com",
        url: first.url || "https://www.pexels.com"
      }
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch image from Pexels" });
  }
};
