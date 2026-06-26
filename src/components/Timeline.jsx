function Timeline() {
  const steps = [
    {
      title: "Connect",
      desc: "Connect your business tools."
    },
    {
      title: "Train AI",
      desc: "Configure intelligent workflows."
    },
    {
      title: "Automate",
      desc: "AI executes repetitive tasks."
    },
    {
      title: "Analyze",
      desc: "View reports and optimize."
    }
  ];

  return (
    <section className="timeline">

      <div className="section-title">

        <h2>How It Works</h2>

      </div>

      <div className="timeline-container">

        {steps.map((step,index)=>(

          <div
          className="timeline-card"
          key={index}
          >

            <div className="number">

              {index+1}

            </div>

            <h3>{step.title}</h3>

            <p>{step.desc}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Timeline;