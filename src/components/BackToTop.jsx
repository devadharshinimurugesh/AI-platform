import { useEffect, useState } from "react";

function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const scroll = () => {
      setShow(window.scrollY > 400);
    };

    window.addEventListener("scroll", scroll);

    return () => window.removeEventListener("scroll", scroll);
  }, []);

  return (
    <>
      {show && (
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          style={{
            position: "fixed",
            bottom: "30px",
            right: "30px",
            width: "55px",
            height: "55px",
            borderRadius: "50%",
            border: "none",
            background: "#FFC801",
            fontSize: "24px",
            cursor: "pointer",
            boxShadow: "0 10px 20px rgba(0,0,0,.2)",
            zIndex: 999,
          }}
        >
          ↑
        </button>
      )}
    </>
  );
}

export default BackToTop;