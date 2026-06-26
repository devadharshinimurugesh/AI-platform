import { useEffect, useState } from "react";

function Dashboard() {

  const [tasks, setTasks] = useState(1240);
  const [users, setUsers] = useState(10234);
  const [automation, setAutomation] = useState(94);

  useEffect(() => {

    const timer = setInterval(() => {

      setTasks((prev) => prev + Math.floor(Math.random() * 5));

      setUsers((prev) => prev + Math.floor(Math.random() * 3));

      setAutomation((prev) =>
        prev >= 99 ? 94 : prev + 1
      );

    }, 2000);

    return () => clearInterval(timer);

  }, []);

  return (

    <section className="dashboard-section">

      <div className="section-title">

        <h2>Live AI Dashboard</h2>

        <p>Real-time analytics powered by Artificial Intelligence.</p>

      </div>

      <div className="dashboard-grid">

        <div className="dashboard-box">

          <h3>AI Requests</h3>

          <h1>{tasks}</h1>

        </div>

        <div className="dashboard-box">

          <h3>Active Users</h3>

          <h1>{users}</h1>

        </div>

        <div className="dashboard-box">

          <h3>Automation</h3>

          <h1>{automation}%</h1>

        </div>

      </div>

      <div className="progress-container">

        <h3>Workflow Completion</h3>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{ width: `${automation}%` }}
          ></div>

        </div>

      </div>

    </section>

  );
}

export default Dashboard;