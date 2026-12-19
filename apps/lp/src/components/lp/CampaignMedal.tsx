/** The offer is also written in Japanese alongside this decorative graphic. */
export function CampaignMedal({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "offer-scene is-compact" : "offer-scene"} aria-hidden="true">
      <div className="offer-orbit" />
      <div className="offer-medal">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ transform: `translateZ(${-i * 0.55}cqmin)` }} />
        ))}
        <div className="offer-face">
          <span>ABODY</span>
          <strong>50<small>%</small></strong>
          <b>OFF</b>
        </div>
      </div>
    </div>
  );
}
