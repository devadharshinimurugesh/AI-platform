import { FaArrowRight, FaPlay } from "react-icons/fa";
import TypingText from "./TypingText";
function Hero() {
  return (
    <section id="hero" className="hero">

      <div className="hero-left">

        <span className="hero-tag">
          🚀 Next Generation AI Automation
        </span>

       <TypingText />

        <p>
          Experience the future of AI-powered automation with intelligent
          workflows, smart analytics, and enterprise-grade security.
        </p>

        <div className="hero-buttons">

         <button
  className="primary-btn"
  onClick={() =>
    document.getElementById("pricing").scrollIntoView({
      behavior: "smooth",
    })
  }
>
  Get Started
  <FaArrowRight />
</button>

         <button
  className="secondary-btn"
  onClick={() =>
    document.getElementById("contact").scrollIntoView({
      behavior: "smooth",
    })
  }
>
  <FaPlay />
  Watch Demo
</button>

        </div>

        <div className="hero-stats">

          <div className="stat-card">
            <h2>10K+</h2>
            <p>Active Users</p>
          </div>

          <div className="stat-card">
            <h2>99.9%</h2>
            <p>Uptime</p>
          </div>

          <div className="stat-card">
            <h2>24/7</h2>
            <p>AI Support</p>
          </div>

        </div>

      </div>

      <div className="hero-right">

        <div className="dashboard">

          <div className="dashboard-header">
            <span className="circle red"></span>
            <span className="circle yellow"></span>
            <span className="circle green"></span>
          </div>

          <div className="dashboard-body">

            <div className="dashboard-card large">

              <h3>AI Workflow</h3>

              <div className="progress">

                <div className="progress-fill"></div>

              </div>

            </div>

            <div className="dashboard-grid">

              <div className="small-card">

                <h4>Tasks</h4>

                <span>142</span>

              </div>

              <div className="small-card">

                <h4>Automation</h4>

                <span>96%</span>

              </div>

              <div className="small-card">

                <h4>Security</h4>

                <span>Active</span>

              </div>

              <div className="small-card">

                <h4>Analytics</h4>

                <span>Live</span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;