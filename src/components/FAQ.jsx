import { useState } from "react";

const questions = [
  {
    q: "What is AI Platform?",
    a: "An AI-powered automation platform for businesses.",
  },
  {
    q: "Do you offer free trial?",
    a: "Yes, you can start with a free plan.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. Enterprise-grade encryption protects all your data.",
  },
];

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq">

      <div className="section-title">

        <h2>Frequently Asked Questions</h2>

      </div>

      {questions.map((item, index) => (
        <div className="faq-item" key={index}>
          <button
            className="faq-question"
            onClick={() =>
              setOpen(open === index ? -1 : index)
            }
          >
            {item.q}
          </button>

          {open === index && (
            <div className="faq-answer">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

export default FAQ;