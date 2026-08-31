const express = require("express");

const app = express();
const PORT = 3001;

app.get("/proxy", async (req, res) => {
  try {
    const url = req.query.url;

    if (!url) {
      return res.status(400).send("Missing URL");
    }

    const target = new URL(url);

    if (!["http:", "https:"].includes(target.protocol)) {
      return res.status(400).send("Invalid URL");
    }

    const response = await fetch(target, {
      redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    });

    const contentType =
      response.headers.get("content-type") ||
      "text/plain";

    const body = Buffer.from(
      await response.arrayBuffer()
    );

    res.status(response.status);
    res.setHeader("Content-Type", contentType);
    res.send(body);

  } catch (error) {
    console.error("VOID proxy error:", error);
    res.status(500).send("VOID proxy error");
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`VOID proxy listening on ${PORT}`);
});