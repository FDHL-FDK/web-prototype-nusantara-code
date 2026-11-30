import { useEffect, useRef, useState } from "react";
import { site } from "@ncode/content";
import { LineBreaks, SectionTitle, cx } from "@ncode/ui";

type CopyState = "idle" | "missing" | "copied" | "fallback";

const STATUS_EXIT_MS = 140;

export function Contact() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [statusPhase, setStatusPhase] = useState<"in" | "out">("in");
  const exitTimerRef = useRef<number | null>(null);

  const { topics, channelUrl, channelLabel, copyButtonLabel } = site.contact;
  const hasChannel = channelUrl.trim().length > 0;

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  const draftMessage = selectedTopic
    ? `Halo tim Nusantara Code, saya ingin berdiskusi tentang topik: ${selectedTopic}.`
    : "";

  const clearStatusWithOutAnimation = () => {
    if (copyState === "idle") {
      return;
    }

    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setCopyState("idle");
      setStatusPhase("in");
      return;
    }

    setStatusPhase("out");
    exitTimerRef.current = window.setTimeout(() => {
      setCopyState("idle");
      setStatusPhase("in");
      exitTimerRef.current = null;
    }, STATUS_EXIT_MS);
  };

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
    clearStatusWithOutAnimation();
  };

  const showStatus = (nextState: Exclude<CopyState, "idle">) => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    setStatusPhase("in");
    setCopyState(nextState);
  };

  const handleCopyBrief = async () => {
    if (!selectedTopic) {
      showStatus("missing");
      return;
    }

    try {
      await navigator.clipboard.writeText(draftMessage);
      showStatus("copied");
    } catch {
      showStatus("fallback");
    }
  };

  return (
    <section
      className="contact"
      id="contact"
      aria-labelledby="contact-title"
      data-reveal="contact"
    >
      <div className="contact__intro">
        <SectionTitle id="contact-title">
          <LineBreaks lines={site.contact.title} />
        </SectionTitle>
        <p className="section__desc">
          <LineBreaks lines={site.contact.description} />
        </p>
      </div>

      <div className="contact__action">
        <p className="contact__question">{site.contact.question}</p>

        <div className="contact__topics" role="group" aria-label="Pilih topik diskusi">
          {topics.map((topic) => {
            const isSelected = selectedTopic === topic;

            return (
              <button
                key={topic}
                type="button"
                className={cx("contact__topic", isSelected && "is-selected")}
                aria-pressed={isSelected}
                onClick={() => handleTopicSelect(topic)}
              >
                {topic}
              </button>
            );
          })}
        </div>

        {selectedTopic ? (
          <div className="contact__draft" aria-live="polite">
            <p className="contact__draft-label">Pratinjau ringkasan pesan</p>
            <p className="contact__draft-text">{draftMessage}</p>
          </div>
        ) : null}

        {hasChannel ? (
          <a
            className="contact__btn"
            href={channelUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span>
              {selectedTopic ? `${channelLabel}: ${selectedTopic}` : channelLabel}
            </span>
          </a>
        ) : (
          <button
            className="contact__btn"
            type="button"
            onClick={handleCopyBrief}
          >
            <span>
              {selectedTopic
                ? `${copyButtonLabel}: ${selectedTopic}`
                : copyButtonLabel}
            </span>
          </button>
        )}

        {copyState === "missing" ? (
          <p
            key="missing"
            className={cx(
              "contact__status",
              "contact__status--error",
              statusPhase === "out" ? "is-out" : "is-in"
            )}
            role="alert"
          >
            Topik belum dipilih: klik salah satu topik di atas dulu sebelum menyalin ringkasan pesan.
          </p>
        ) : null}

        {copyState === "copied" ? (
          <p
            key="copied"
            className={cx(
              "contact__status",
              statusPhase === "out" ? "is-out" : "is-in"
            )}
            role="status"
            aria-live="polite"
          >
            Tersalin: &ldquo;{draftMessage}&rdquo;
          </p>
        ) : null}

        {copyState === "fallback" ? (
          <p
            key="fallback"
            className={cx(
              "contact__status",
              statusPhase === "out" ? "is-out" : "is-in"
            )}
            role="status"
            aria-live="polite"
          >
            Salin manual: &ldquo;{draftMessage}&rdquo;
          </p>
        ) : null}

        <p className="contact__note">{site.contact.note}</p>
      </div>
    </section>
  );
}
