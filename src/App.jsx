import React from "react";
import { useState } from "react";

function App() {
  const [color, setColor] = useState("Skyblue");
  return (
    <>
      <div
        className="w-screen h-screen duration-200"
        style={{ backgroundColor: color }}
      >
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 border-2 gap-3 rounded-xl px-3 py-2 border-amber-100">
          <button
            className="rounded-lg border-2 px-3"
            style={{ backgroundColor: "Skyblue", color: "Blue" }}
            onClick={() => setColor("Skyblue")}
          >
            Skyblue
          </button>

          <button
            className="rounded-lg border-2 px-3"
            style={{ backgroundColor: "Violet", color: "Black" }}
            onClick={() => setColor("Violet")}
          >
            Violet
          </button>

          <button
            className="rounded-lg border-2 px-3"
            style={{ backgroundColor: "Indigo", color: "Lavender" }}
            onClick={() => setColor("Indigo")}
          >
            Indigo
          </button>

          <button
            className="rounded-lg border-2 px-3"
            style={{ backgroundColor: "Blue", color: "Yellow" }}
            onClick={() => setColor("Blue")}
          >
            Blue
          </button>

          <button
            className="rounded-lg border-2 px-3"
            style={{ backgroundColor: "Green", color: "White" }}
            onClick={() => setColor("Green")}
          >
            Green
          </button>

          <button
            className="rounded-lg border-2 px-3"
            style={{ backgroundColor: "Yellow", color: "Blue" }}
            onClick={() => setColor("Yellow")}
          >
            Yellow
          </button>

          <button
            className="rounded-lg border-2 px-3"
            style={{ backgroundColor: "Orange", color: "Navy" }}
            onClick={() => setColor("Orange")}
          >
            Orange
          </button>

          <button
            className="rounded-lg border-2 px-3"
            style={{ backgroundColor: "Red", color: "Yellow" }}
            onClick={() => setColor("Red")}
          >
            Red
          </button>

          <button
            className="rounded-lg border-2 px-3"
            style={{ backgroundColor: "Lavender", color: "Purple" }}
            onClick={() => setColor("Lavender")}
          >
            Lavender
          </button>

          <button
            className="rounded-lg border-2 px-3"
            style={{ backgroundColor: "Navy", color: "White" }}
            onClick={() => setColor("Navy")}
          >
            Navy
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
