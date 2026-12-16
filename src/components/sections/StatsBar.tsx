import { site } from "@/lib/site";

export function StatsBar() {
  const { stats } = site.home;
  return (
    <div className="hero-dock">
      <div className="hero-dock-glass frost" aria-hidden="true" />
      <dl className="hero-stats" aria-label={stats.eyebrow}>
        {stats.items.map((item) => (
          <div key={item.label}>
            <dt>{item.label}{"detail" in item && <small>{item.detail}</small>}</dt>
            <dd><span data-count={item.value} aria-hidden="true">{item.value}</span><span className="sr-only">{item.value}</span></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
