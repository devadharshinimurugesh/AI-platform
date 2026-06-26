import { useState } from "react";

function AIChat() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! I'm your AI assistant. How can I help you today?"
    }
  ]);

  const [input, setInput] = useState("");

  const replies = {
    hello: "Hello 👋 How can I help you?",
    pricing: "We offer Basic, Pro and Enterprise plans.",
    feature: "We provide AI Automation, Analytics and Cloud Security.",
    demo: "Click the 'Watch Demo' button to explore the platform.",
    default: "That's a great question! Our AI platform can automate many business tasks."
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input
    };

    let answer = replies.default;

    const text = input.toLowerCase();

    if (text.includes("hello")) answer = replies.hello;
    else if (text.includes("price")) answer = replies.pricing;
    else if (text.includes("feature")) answer = replies.feature;
    else if (text.includes("demo")) answer = replies.demo;

    const aiMessage = {
      sender: "ai",
      text: answer
    };

    setMessages([...messages, userMessage, aiMessage]);
    setInput("");
  };

  return (
    <section className="chat-section">

      <div className="section-title">
        <h2>AI Assistant Demo</h2>
        <p>Experience our intelligent AI assistant.</p>
      </div>

      <div className="chat-box">

        <div className="chat-messages">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={
                msg.sender === "user"
                  ? "message user"
                  : "message ai"
              }
            >
              {msg.text}
            </div>

          ))}

        </div>

        <div className="chat-input">

          <input
            type="text"
            placeholder="Ask something..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={sendMessage}>
            Send
          </button>

        </div>

      </div>

    </section>
  );
}

export default AIChat;