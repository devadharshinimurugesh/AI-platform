function Newsletter() {

  return (

    <section className="newsletter">

      <div className="newsletter-box">

        <h2>Stay Updated</h2>

        <p>
          Subscribe to receive AI product updates,
          feature releases and exclusive news.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for subscribing!");
          }}
        >

          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <button type="submit">
            Subscribe
          </button>

        </form>

      </div>

    </section>

  );

}

export default Newsletter;