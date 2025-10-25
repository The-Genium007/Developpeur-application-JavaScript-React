import { useState } from "react";
import "../styles/components/_dropdown.scss";


function Dropdown({question, answer}) {
    const [open, setOpen] = useState(false);
  const cleaned = answer;


  return (
    <div className="dropdown">
      <button className="question" onClick={() => setOpen(!open)}>
        {question}
        <span>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div className="answer">
          {Array.isArray(cleaned) ? (
            <ul>
              {cleaned.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>{cleaned}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
