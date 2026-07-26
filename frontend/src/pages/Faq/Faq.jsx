import { useState } from 'react';
import { Reveal, Eyebrow, SplitReveal } from '../../components/Reveal/Reveal';
import './Faq.css';

const FAQS = [
  {
    section: "The room",
    items: [
      { q: "Do you take reservations?",     a: "For our small tables, no — the room is first come, first sat. For events and private hire, yes: write to us at hello@maisonora.fr and we'll build the evening with you." },
      { q: "Is it a quiet place to work?",  a: "Mornings and mid-afternoons, yes — quietly typing is welcome. Between noon and 2pm we ask laptops to close so the room can breathe. There is no Wi-Fi password on the wall; you can ask, and we'll write it down." },
      { q: "Do you have outdoor seating?",  a: "Four small tables on Rue de la Lumière, from April to October, weather willing. They are lovely in the early morning." },
    ],
  },
  {
    section: "The coffee",
    items: [
      { q: "Can I buy beans to take home?",    a: "Yes. We roast weekly and sell whole beans by the 250g. Every bag is marked with the roast date, the origin and the notes we tasted." },
      { q: "Do you serve non-dairy milk?",     a: "Oat, almond and a small-batch pea milk from a producer in the Loire. All at the same price as dairy — we don't tax a preference." },
      { q: "Can I bring my own cup?",          a: "Always. It's one of our favourite ways to be interrupted." },
    ],
  },
  {
    section: "Practical",
    items: [
      { q: "Are you dog-friendly?",       a: "Very. We keep a small ceramic bowl of water by the door and — most days — a jar of biscuits behind the counter." },
      { q: "Do you host private events?", a: "The back room seats up to 30, standing 45. We host cuppings, book launches, small dinners. Write to events@maisonora.fr with your idea." },
      { q: "How do I find you?",          a: "14 Rue de la Lumière, Marais, Paris 4e. Métro Saint-Paul or Rambuteau. Look for the linen curtain and the small brass sign." },
    ],
  },
];

const FaqItem = ({ q, a, idx }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="faqs-item">
      <button className="faqs-toggle" onClick={() => setOpen(v => !v)}>
        <span className="d-flex align-items-baseline gap-4">
          <span className="editorial-eyebrow text-walnut">{String(idx + 1).padStart(2, '0')}</span>
          <span className="faqs-question">{q}</span>
        </span>
        <span className="faqs-icon">
          <span className="faqs-icon-h" />
          <span className={`faqs-icon-v ${open ? 'open' : ''}`} />
        </span>
      </button>
      <div className={`faqs-answer-wrap ${open ? 'open-row' : 'closed'}`}>
        <div className="faqs-answer-inner">
          <p className="faqs-answer-text">{a}</p>
        </div>
      </div>
    </div>
  );
};

export const Faq = () => (
  <>
    <section className="faqs-hero">
      <div className="container-fluid px-4 px-md-5">
        <Eyebrow num="Vol. IX">Questions</Eyebrow>
        <h1 className="faqs-hero-headline mt-4">
          <SplitReveal text="Small " />
          <em style={{ color: 'var(--copper)', fontStyle: 'normal' }}>
            <SplitReveal text="answers." />
          </em>
        </h1>
      </div>
    </section>

    <section className="pb-5 mb-4">
      <div className="container-fluid px-4 px-md-5" style={{ maxWidth: '1200px' }}>
        {FAQS.map((s, si) => (
          <Reveal key={s.section} delay={si * 80} className="faqs-section">
            <div className="d-flex align-items-baseline gap-4 mb-4">
              <span className="editorial-eyebrow text-copper">{String(si + 1).padStart(2, '0')}</span>
              <h2 className="faqs-section-heading">{s.section}</h2>
            </div>
            {s.items.map((it, i) => (
              <FaqItem key={it.q} q={it.q} a={it.a} idx={i} />
            ))}
          </Reveal>
        ))}
      </div>
    </section>
  </>
);

export default Faq;
