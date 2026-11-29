import { useState } from "react";
import { site } from "@ncode/content";
import { Eyebrow, LineBreaks, SectionTitle } from "@ncode/ui";

export function Contact() {
  const [topicIndex, setTopicIndex] = useState(-1);
  const { topics } = site.contact;
  const label =
    topicIndex >= 0
      ? topics[topicIndex] ?? site.contact.buttonLabel
      : site.contact.buttonLabel;

  const handleTopicClick = () => {
    setTopicIndex((current) => (current + 1) % topics.length);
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
        <button className="contact__btn" type="button" onClick={handleTopicClick}>
          {label}
        </button>
        <p className="contact__note">{site.contact.note}</p>
      </div>
    </section>
  );
}
