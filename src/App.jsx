import { useState } from "react";
import "./styles.css";

const PROXY = "/proxy?url=";

export default function App() {
  const [search, setSearch] = useState("");
  const [pageUrl, setPageUrl] = useState("");

  function navigate(value) {
    const input = value.trim();

    if (!input) return;

    let target;

    // URL entered
    if (
      input.startsWith("http://") ||
      input.startsWith("https://")
    ) {
      target = input;
    }

    // Domain entered
    else if (
      input.includes(".") &&
      !input.includes(" ")
    ) {
      target = `https://${input}`;
    }

    // Search entered → DuckDuckGo
    else {
      target =
        "https://html.duckduckgo.com/html/?q=" +
        encodeURIComponent(input);
    }

    setSearch(input);
    setPageUrl(
      PROXY + encodeURIComponent(target)
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    navigate(search);
  }

  function goHome() {
    setPageUrl("");
    setSearch("");
  }

  return (
    <div className="app">

      {/* VOID HOMEPAGE */}
      {!pageUrl && (
        <section className="home">

          <div className="glow glow-one" />
          <div className="glow glow-two" />
          <div className="glow glow-three" />

          <div className="pattern" />

          <div className="hero">

            <h1>VOID</h1>

            <h2>NETWORK</h2>

            <p>NATHANS EDITION</p>

            <form
              className="search"
              onSubmit={handleSubmit}
            >
              <span>⌕</span>

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search DuckDuckGo or enter URL"
                autoComplete="off"
              />

              <button type="submit">
                →
              </button>
            </form>

          </div>
        </section>
      )}

      {/* IN-PAGE PROXY VIEWER */}
      {pageUrl && (
        <section className="viewer">

          <header className="toolbar">

            <button
              className="home-button"
              onClick={goHome}
              type="button"
            >
              ←
            </button>

            <form
              className="browser-search"
              onSubmit={handleSubmit}
            >
              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search or enter URL"
                autoComplete="off"
              />
            </form>

          </header>

          <iframe
            className="proxy-frame"
            src={pageUrl}
            title="VOID Network"
          />

        </section>
      )}

    </div>
  );
}