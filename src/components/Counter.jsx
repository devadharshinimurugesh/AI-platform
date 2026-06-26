import { useEffect, useRef, useState } from "react";

function CounterCard({ end, title, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;

          let start = 0;
          const duration = 2000;
          const increment = end / (duration / 20);

          const timer = setInterval(() => {
            start += increment;

            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 20);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [end]);

  return (
    <div className="counter-card" ref={ref}>
      <h2>
        {count}
        {suffix}
      </h2>
      <p>{title}</p>
    </div>
  );
}

function Counter() {
  return (
    <section className="counter-section">
      <div className="section-title">
        <h2>Our Achievements</h2>
        <p>Trusted by thousands of businesses worldwide.</p>
      </div>

      <div className="counter-grid">
        <CounterCard end={10000} suffix="+" title="Active Users" />
        <CounterCard end={500} suffix="+" title="Companies" />
        <CounterCard end={99} suffix="%" title="Success Rate" />
        <CounterCard end={1000000} suffix="+" title="AI Requests" />
      </div>
    </section>
  );
}

export default Counter;