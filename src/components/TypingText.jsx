import { useEffect, useState } from "react";

const words = [
  "Build Smarter.",
  "Automate Faster.",
  "Grow With AI.",
  "Scale Your Business."
];

function TypingText() {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const currentWord = words[wordIndex];

    let timer;

    if (typing) {
      if (text.length < currentWord.length) {
        timer = setTimeout(() => {
          setText(currentWord.slice(0, text.length + 1));
        }, 100);
      } else {
        timer = setTimeout(() => {
          setTyping(false);
        }, 1500);
      }
    } else {
      if (text.length > 0) {
        timer = setTimeout(() => {
          setText(currentWord.slice(0, text.length - 1));
        }, 50);
      } else {
        setTyping(true);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [text, typing, wordIndex]);

  return (
    <h1 className="typing-text">
      {text}
      <span className="cursor">|</span>
    </h1>
  );
}

export default TypingText;