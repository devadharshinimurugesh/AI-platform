import testimonials from "../data/testimonials";

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="section-title">
        <h2>Trusted by Businesses</h2>
        <p>See what our customers say.</p>
      </div>

      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <div className="stars">★★★★★</div>

            <p>"{item.review}"</p>

            <h3>{item.name}</h3>

            <span>{item.company}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;