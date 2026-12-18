const stats = [
  { number: "18+", label: "Public Repositories" },
  { number: "7+", label: "Frontend Technologies" },
  { number: "5+", label: "Technology Areas" },
  { number: "4", label: "Ways to Connect" },
];

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
