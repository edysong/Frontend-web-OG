const STATS = [
  { value: "5+",    label: "Años de experiencia",  variant: "primary" },
  { value: "3.5K+", label: "Pacientes atendidos",   variant: "success" },
  { value: "98%",   label: "Satisfacción",          variant: "yellow"  },
  { value: "32",    label: "Departamentos",         variant: "dark"    },
];

function Stats() {
  return (
    <section style={{ background: "var(--white)", borderBottom: "1px solid var(--border)", padding: "2rem 0" }}>
      <div className="oc-container">
        <div className="oc-stats-grid">
          {STATS.map(({ value, label, variant }) => (
            <div key={label} className={`oc-stat-card oc-stat-card--${variant}`}>
              <div className="oc-stat-card__value">{value}</div>
              <div className="oc-stat-card__label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
