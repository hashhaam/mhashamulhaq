import { Trophy, UsersRound } from "lucide-react";
import { leadership } from "@/lib/data/achievements";

export function Leadership() {
  return (
    <section id="recognition" className="section leadership-section" aria-labelledby="recognition-title">
      <div className="site-frame split">
        <h2 id="recognition-title" data-reveal="heading">{leadership.heading}</h2>
        <div className="achievement-list">
          {leadership.items.map((item) => {
            const Icon = item.id === "ai-society" ? UsersRound : Trophy;
            return (
              <article className="achievement" data-reveal="group" key={item.id} id={`recognition-${item.id}`}>
                <span className="achievement-icon dim-orb" aria-hidden="true"><Icon size={23} /></span>
                <div>
                  <p className="eyebrow">{item.organization} · {item.period}</p>
                  <h3>{item.title}</h3>
                  <p className="achievement-detail">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
