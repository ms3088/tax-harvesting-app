import "./styles/global.css";
import { useEffect, useState } from "react";
import GainCard from "./components/GainCard";
import HoldingsTable from "./components/HoldingsTable";
import { fetchHoldings, fetchCapitalGains } from "./services/api";
import { applyHarvesting, calculateRealised } from "./utils/calculations";
import type { Holding, CapitalGains } from "./types";
import ImportantNotes from "./ImportantNotes/ImportantNotes";

function App() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [baseGains, setBaseGains] = useState<CapitalGains | null>(null);
  const [selected, setSelected] = useState<Holding[]>([]);

  useEffect(() => {
    fetchHoldings().then(setHoldings);
    fetchCapitalGains().then((res) => setBaseGains(res.capitalGains));
  }, []);

  if (!baseGains) return <div className="container">Loading...</div>;

  const afterHarvest = applyHarvesting(baseGains, selected);

  const before = calculateRealised(baseGains.stcg, baseGains.ltcg);
  const after = calculateRealised(afterHarvest.stcg, afterHarvest.ltcg);

  const savings = before - after;

  return (
    <div className="container">

      {/* IMPORTANT NOTES */}
      <ImportantNotes />

      {/* PRE vs AFTER CARDS (ONLY ONCE) */}
      <div className="grid">
        <GainCard data={baseGains} title="Pre Harvesting" type="dark" />
        <GainCard data={afterHarvest} title="After Harvesting" type="blue" />
      </div>

      {/* SAVINGS */}
      {savings > 0 && (
        <div className="savings">
          💰 You are going to save ₹{savings.toFixed(2)}
        </div>
      )}

      {/* HOLDINGS TABLE */}
      <HoldingsTable
        holdings={holdings}
        selected={selected}
        setSelected={setSelected}
      />

    </div>
  );
}

export default App;