import "./GainCard.css";
import type{ CapitalGains } from "../types";
import { calculateNet, calculateRealised } from "../utils/calculations";

interface Props {
  data: CapitalGains;
  title: string;
  type: "dark" | "blue";
}

const GainCard: React.FC<Props> = ({ data, title, type }) => {
  const stNet = calculateNet(data.stcg.profits, data.stcg.losses);
  const ltNet = calculateNet(data.ltcg.profits, data.ltcg.losses);
  const realised = calculateRealised(data.stcg, data.ltcg);

  return (
    <div className={`card ${type}`}>
      <h3 className="card-title">{title}</h3>

      <div className="row">
        <span>Short Term</span>
        <span className={stNet >= 0 ? "profit" : "loss"}>
          ₹{stNet.toFixed(2)}
        </span>
      </div>

      <div className="row">
        <span>Long Term</span>
        <span className={ltNet >= 0 ? "profit" : "loss"}>
          ₹{ltNet.toFixed(2)}
        </span>
      </div>

      <div className="divider" />

      <div className="total">
        Realised Gains
        <span>₹{realised.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default GainCard;