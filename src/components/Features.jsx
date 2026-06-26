import { useEffect, useState } from "react";
import features from "../data/features";

function Features() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobile, setMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const resize = () => {
      setMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <section id="features" className="features">

      <div className="container">

        <div className="section-title">

          <h2>Powerful AI Features</h2>

          <p>
            Everything you need to automate your business using Artificial
            Intelligence.
          </p>

        </div>

        {!mobile ? (

          <div className="bento-grid">

            {features.map((feature, index) => (

              <div
                key={feature.id}
                className={`bento-card ${
                  feature.large ? "large" : ""
                } ${activeIndex === index ? "active" : ""}`}
                onMouseEnter={() => setActiveIndex(index)}
              >

                <div className="feature-icon">

                  {feature.icon}

                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

              </div>

            ))}

          </div>

        ) : (

          <div className="accordion">

            {features.map((feature, index) => (

              <div className="accordion-item" key={feature.id}>

                <button
                  className="accordion-header"
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? -1 : index)
                  }
                >
                  <span>{feature.icon}</span>

                  {feature.title}

                  <span>
                    {activeIndex === index ? "-" : "+"}
                  </span>
                </button>

                <div
                  className={
                    activeIndex === index
                      ? "accordion-content show"
                      : "accordion-content"
                  }
                >
                  <p>{feature.description}</p>
                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}

export default Features;