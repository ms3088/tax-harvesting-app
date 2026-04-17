import { useState } from "react";
import "./ImportantNotes.css";

const ImportantNotes = () => {
  const [open, setOpen] = useState(true);

  return (
    <div className="notesWrapper">
      <div className="notesHeader">
        <h3>Tax Harvesting</h3>

        <button className="linkBtn" onClick={() => setOpen(!open)}>
          How it works?
        </button>
      </div>

      {open && (
        <div className="notesBox">
          <div className="notesTitle">Important Notes & Disclaimers</div>

          <ul>
            <li>Tax-loss harvesting is not allowed under Indian tax regulations. Consult advisor.</li>
            <li>Applies only to realized gains/losses.</li>
            <li>Derivatives and futures are excluded from this calculation.</li>
            <li>Prices are fetched from exchange data and may vary slightly.</li>
            <li>Only realized losses are considered for harvesting.</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default ImportantNotes;