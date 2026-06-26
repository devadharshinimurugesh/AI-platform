function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="section-title">
        <h2>Get in Touch</h2>
        <p>Let's build the future with AI together.</p>
      </div>

      <form className="contact-form">

        <input
          type="text"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          required
        />

        <textarea
          rows="6"
          placeholder="Your Message"
        ></textarea>

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;