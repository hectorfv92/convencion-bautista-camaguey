import { ChurchCamaguey, ChurchCespedes, ChurchVertientes } from "./ChurchArt";

const CHURCHES = [
  { label: "1ra de Céspedes", Art: ChurchCespedes },
  { label: "1ra de Camagüey", Art: ChurchCamaguey },
  { label: "1ra de Vertientes", Art: ChurchVertientes },
];

/** Fixed panoramic banner with the three main churches, shown on every page. */
export function ChurchBanner() {
  return (
    <aside
      className="church-banner"
      aria-label="Iglesias principales: 1ra de Céspedes, 1ra de Camagüey y 1ra de Vertientes"
    >
      <div className="church-banner-scene" aria-hidden="true">
        {CHURCHES.map(({ label, Art }) => (
          <div className="church-banner-church" key={label}>
            <Art />
          </div>
        ))}
      </div>
      <div className="church-banner-labels" aria-hidden="true">
        {CHURCHES.map(({ label }) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </aside>
  );
}
