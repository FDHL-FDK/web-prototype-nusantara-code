import { useState } from "react";
import { site } from "@ncode/content";
import { Eyebrow, LineBreaks, SectionTitle, cx } from "@ncode/ui";

type CopyState = "idle" | "missing" | "copied" | "fallback";

export function Contact() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const { topics, channelUrl, channelLabel, copyButtonLabel, pendingLabel } =
    site.contact;
  const hasChannel = channelUrl.trim().length > 0;

  const draftMessage = selectedTopic
    ? `Halo tim Nusantara Code, saya ingin berdiskusi tentang topik: ${selectedTopic}.`
    : "";

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
    setCopyState("idle");
  };

  const handleCopyBrief = async () => {
    if (!selectedTopic) {
      setCopyState("missing");
      return;
    }

    try {
      await navigator.clipboard.writeText(draftMessage);
      setCopyState("copied");
    } catch {
      setCopyState("fallback");
    }
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__intro">
        <Eyebrow>{site.contact.eyebrow}</Eyebrow>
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
          <p className="contact__status contact__status--error" role="status">
            Pilih salah satu topik di atas dulu sebelum menyalin ringkasan pesan.
          </p>
        ) : null}

        {copyState === "copied" ? (
          <p className="contact__status" role="status">
            Tersalin: &ldquo;{draftMessage}&rdquo;
          </p>
        ) : null}

        {copyState === "fallback" ? (
          <p className="contact__status" role="status">
            Salin pesan ini secara manual: &ldquo;{draftMessage}&rdquo;
          </p>
        ) : null}

        <p className="contact__note">
          {hasChannel ? site.contact.note : `${pendingLabel} ${site.contact.note}`}
        </p>
      </div>
    </section>
  );
}
