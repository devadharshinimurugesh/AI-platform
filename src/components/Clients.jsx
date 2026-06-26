function Clients() {
  const logos = [
    "Google",
    "Microsoft",
    "OpenAI",
    "Amazon",
    "Adobe",
    "Netflix",
    "IBM",
    "Oracle"
  ];

  return (
    <section className="clients">

      <div className="section-title">
        <h2>Trusted By Leading Companies</h2>
        <p>Thousands of teams automate their work with our AI platform.</p>
      </div>

      <div className="logo-slider">

        <div className="logo-track">

          {logos.concat(logos).map((logo, index) => (
            <div className="logo-card" key={index}>
              {logo}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Clients;