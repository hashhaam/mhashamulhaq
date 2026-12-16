import { Plus } from "lucide-react";
import { faqs, homePresentation } from "@/lib/data/homepage";

export function Faq() {
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="site-frame split">
        <h2 id="faq-title" data-reveal="heading">{homePresentation.faqTitle}</h2>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.question}>
              <summary><span>{item.question}</span><Plus size={20} aria-hidden="true" /></summary>
              <div className="faq-answer"><p>{item.answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
