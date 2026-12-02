import { playgrounds } from "@ncode/content";
import type { PlaygroundFileKey, PlaygroundFiles } from "@ncode/content";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { usePageMeta } from "../hooks/usePageMeta";
import { NotFoundPage } from "./NotFoundPage";

const DRAFT_PREFIX = "ncode-playground:";

const EMPTY_FILES: PlaygroundFiles = { html: "", css: "", js: "" };

const FILE_TABS: { key: PlaygroundFileKey; label: string }[] = [
  { key: "html", label: "HTML" },
  { key: "css", label: "CSS" },
  { key: "js", label: "JavaScript" },
];

const BRIDGE_SCRIPT = `
(function () {
  function format(value) {
    if (typeof value === "string") return value;
    try { return JSON.stringify(value); } catch (error) { return String(value); }
  }
  function send(level, args) {
    try {
      parent.postMessage({
        __ncodePlayground: true,
        level: level,
        message: Array.prototype.map.call(args, format).join(" ")
      }, "*");
    } catch (error) {}
  }
  ["log", "warn", "error"].forEach(function (level) {
    var original = console[level];
    console[level] = function () {
      send(level, arguments);
      if (typeof original === "function") original.apply(console, arguments);
    };
  });
  window.addEventListener("error", function (event) {
    send("error", [(event.message || "Error") + (event.lineno ? " (baris " + event.lineno + ")" : "")]);
  });
  window.addEventListener("unhandledrejection", function (event) {
    send("error", ["Promise ditolak: " + format(event.reason)]);
  });
})();
`;

interface ConsoleEntry {
  id: number;
  level: "log" | "warn" | "error";
  message: string;
}

function isLogLevel(value: unknown): value is ConsoleEntry["level"] {
  return value === "log" || value === "warn" || value === "error";
}

function buildDocument(files: PlaygroundFiles) {
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>${files.css}</style>
</head>
<body>
${files.html}
<script>${BRIDGE_SCRIPT}</script>
<script>${files.js}</script>
</body>
</html>`;
}

function loadDraft(slug: string, starter: PlaygroundFiles): PlaygroundFiles {
  try {
    const raw = window.localStorage.getItem(`${DRAFT_PREFIX}${slug}`);

    if (!raw) {
      return { ...starter };
    }

    const parsed = JSON.parse(raw) as Partial<PlaygroundFiles>;

    if (
      typeof parsed.html === "string" &&
      typeof parsed.css === "string" &&
      typeof parsed.js === "string"
    ) {
      return { html: parsed.html, css: parsed.css, js: parsed.js };
    }
  } catch {
    // Draft yang rusak atau storage diblokir: kembali ke starter.
  }

  return { ...starter };
}

export function PlaygroundPage() {
  const defaultTemplate = playgrounds[0];

  usePageMeta(
    "Playground | Nusantara Code",
    "Coba HTML, CSS, dan JavaScript langsung di browser dengan preview aman dan panel console. Versi awal tanpa autocomplete atau simpan server."
  );

  const [templateSlug, setTemplateSlug] = useState(defaultTemplate?.slug ?? "");
  const [files, setFiles] = useState<PlaygroundFiles>(() =>
    defaultTemplate ? loadDraft(defaultTemplate.slug, defaultTemplate.files) : EMPTY_FILES
  );
  const [previewDoc, setPreviewDoc] = useState(() => buildDocument(files));
  const [runId, setRunId] = useState(0);
  const [activeFile, setActiveFile] = useState<PlaygroundFileKey>("html");
  const [autoRun, setAutoRun] = useState(true);
  const [logs, setLogs] = useState<ConsoleEntry[]>([]);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const logIdRef = useRef(0);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const frame = iframeRef.current;

      if (!frame || event.source !== frame.contentWindow) {
        return;
      }

      const data = event.data as
        | { __ncodePlayground?: unknown; level?: unknown; message?: unknown }
        | null;

      if (
        !data ||
        data.__ncodePlayground !== true ||
        !isLogLevel(data.level) ||
        typeof data.message !== "string"
      ) {
        return;
      }

      logIdRef.current += 1;
      const entry: ConsoleEntry = {
        id: logIdRef.current,
        level: data.level,
        message: data.message.slice(0, 500),
      };

      setLogs((current) => [...current.slice(-39), entry]);
    };

    window.addEventListener("message", handleMessage);

    return () => window.removeEventListener("message", handleMessage);
  }, []);

  useEffect(() => {
    if (!templateSlug) {
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(
          `${DRAFT_PREFIX}${templateSlug}`,
          JSON.stringify(files)
        );
      } catch {
        // Draf tetap jalan di memori walau storage diblokir.
      }
    }, 500);

    return () => window.clearTimeout(timer);
  }, [files, templateSlug]);

  useEffect(() => {
    if (!autoRun) {
      return;
    }

    const timer = window.setTimeout(() => {
      setPreviewDoc(buildDocument(files));
      setRunId((value) => value + 1);
      setLogs([]);
    }, 400);

    return () => window.clearTimeout(timer);
  }, [autoRun, files]);

  const template =
    playgrounds.find((item) => item.slug === templateSlug) ?? defaultTemplate;

  if (!template) {
    return <NotFoundPage />;
  }

  const selectTemplate = (slug: string) => {
    const next = playgrounds.find((item) => item.slug === slug);

    if (!next) {
      return;
    }

    const nextFiles = loadDraft(next.slug, next.files);
    setTemplateSlug(next.slug);
    setFiles(nextFiles);
    setActiveFile("html");
    setLogs([]);
    setPreviewDoc(buildDocument(nextFiles));
    setRunId((value) => value + 1);
  };

  const runCode = () => {
    setPreviewDoc(buildDocument(files));
    setRunId((value) => value + 1);
    setLogs([]);
  };

  const resetCode = () => {
    const starter = { ...template.files };
    setFiles(starter);
    setLogs([]);
    setPreviewDoc(buildDocument(starter));
    setRunId((value) => value + 1);
  };

  const clearLogs = () => setLogs([]);
  const activeValue = files[activeFile];
  const lineCount = activeValue.split("\n").length;
  const activeLabel =
    FILE_TABS.find((tab) => tab.key === activeFile)?.label ?? "HTML";

  return (
    <div className="playground-page">
      <main>
        <section className="rm-hero" aria-labelledby="playground-title">
          <div className="rm-hero__bg" aria-hidden="true" />

          <SiteHeader variant="playground" />

          <h1 className="rm-hero__title" id="playground-title">
            Coba kode web langsung di browser.
          </h1>
          <p className="rm-hero__sub">
            Tulis HTML, CSS, dan JavaScript, lalu lihat hasilnya tanpa
            instalasi. Ini versi awal, jadi belum semua fitur editor lengkap
            tersedia.
          </p>
        </section>

        <div className="pg-body">
          <section className="pg-intro" aria-labelledby="pg-intro-title">
            <div>
              <p className="eyebrow">Versi awal</p>
              <h2 className="pg-intro__title" id="pg-intro-title">
                Satu editor, tiga file, preview aman.
              </h2>
              <p className="pg-intro__desc">
                Belum ada autocomplete, IntelliSense, atau penyimpanan ke
                server. Draf tersimpan otomatis di browser ini saja, dan
                preview berjalan di dalam iframe sandbox tanpa akses ke sesi
                aplikasi.
              </p>
            </div>

            <div className="pg-templates">
              <span className="filter-label" id="pg-template-label">
                Template
              </span>
              <div
                className="filter-chips"
                role="group"
                aria-labelledby="pg-template-label"
              >
                {playgrounds.map((item) => (
                  <button
                    className="filter-chip"
                    type="button"
                    key={item.slug}
                    aria-pressed={item.slug === templateSlug}
                    onClick={() => selectTemplate(item.slug)}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

            <p className="pg-intro__hint">
              <Link to="/proyek/website-nusantara-code">
                Lihat progres fitur ini di halaman proyek
              </Link>
              .
            </p>
          </section>

          <div className="pg-workspace">
            <section className="pg-editor" aria-label="Editor kode">
              <div className="pg-panel__head">
                <div
                  className="pg-file-tabs"
                  role="group"
                  aria-label="Pilih file"
                >
                  {FILE_TABS.map((tab) => (
                    <button
                      className="pg-file-tab"
                      type="button"
                      key={tab.key}
                      aria-pressed={activeFile === tab.key}
                      onClick={() => setActiveFile(tab.key)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="pg-panel__actions">
                  <label className="pg-check">
                    <input
                      id="pg-autorun"
                      name="pg-autorun"
                      type="checkbox"
                      checked={autoRun}
                      onChange={(event) => setAutoRun(event.target.checked)}
                    />
                    <span>Otomatis</span>
                  </label>
                  <button
                    className="pg-button pg-button--primary"
                    type="button"
                    onClick={runCode}
                  >
                    Jalankan
                  </button>
                  <button
                    className="pg-button"
                    type="button"
                    onClick={resetCode}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="pg-editor__meta">
                <span>{activeLabel}</span>
                <span>
                  {lineCount} baris · draf tersimpan di browser
                </span>
              </div>

              <textarea
                className="pg-textarea"
                id="pg-editor"
                name="pg-editor"
                value={activeValue}
                spellCheck={false}
                aria-label={`Isi file ${activeLabel}`}
                onChange={(event) =>
                  setFiles((current) => ({
                    ...current,
                    [activeFile]: event.target.value,
                  }))
                }
              />
            </section>

            <section className="pg-output" aria-label="Hasil kode">
              <div className="pg-preview">
                <div className="pg-panel__head">
                  <h2 className="pg-panel__title">Preview</h2>
                  <span className="pg-panel__badge">sandbox</span>
                </div>
                <iframe
                  key={runId}
                  ref={iframeRef}
                  className="pg-frame"
                  title="Preview kode playground"
                  sandbox="allow-scripts allow-forms"
                  referrerPolicy="no-referrer"
                  srcDoc={previewDoc}
                />
              </div>

              <div className="pg-console">
                <div className="pg-panel__head">
                  <h2 className="pg-panel__title">Console</h2>
                  <button
                    className="pg-button pg-button--small"
                    type="button"
                    onClick={clearLogs}
                    disabled={logs.length === 0}
                  >
                    Bersihkan
                  </button>
                </div>

                {logs.length > 0 ? (
                  <ol className="pg-log-list" aria-live="polite">
                    {logs.map((entry) => (
                      <li
                        className={`pg-log pg-log--${entry.level}`}
                        key={entry.id}
                      >
                        <span className="pg-log__level">{entry.level}</span>
                        <code className="pg-log__message">{entry.message}</code>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="pg-empty">
                    Belum ada log. Jalankan kode untuk melihat console.log,
                    console.warn, error runtime, atau pesan dari kode kamu.
                  </p>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter variant="roadmap" />
    </div>
  );
}
