import "./HoldingsTable.css";
import type{ Holding } from "../types";

interface Props {
  holdings: Holding[];
  selected: Holding[];
  setSelected: React.Dispatch<React.SetStateAction<Holding[]>>;
}

const HoldingsTable: React.FC<Props> = ({
  holdings,
  selected,
  setSelected,
}) => {
  const toggleRow = (item: Holding) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item));
    } else {
      setSelected([...selected, item]);
    }
  };

  const toggleAll = () => {
    if (selected.length === holdings.length) {
      setSelected([]);
    } else {
      setSelected(holdings);
    }
  };

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                checked={selected.length === holdings.length}
                onChange={toggleAll}
              />
            </th>
            <th>Asset</th>
            <th>Holdings</th>
            <th>Price</th>
            <th>STCG</th>
            <th>LTCG</th>
          </tr>
        </thead>

        <tbody>
          {holdings.map((h, i) => {
            const isSelected = selected.includes(h);

            return (
              <tr key={i} className={isSelected ? "selected-row" : ""}>
                <td>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleRow(h)}
                  />
                </td>

                <td className="asset">
                  <img src={h.logo} />
                  <div>
                    <div className="coin">{h.coin}</div>
                    <div className="coin-name">{h.coinName}</div>
                  </div>
                </td>

                <td>
                  {h.totalHolding}
                  <div className="sub">
                    Avg ₹{h.averageBuyPrice.toFixed(2)}
                  </div>
                </td>

                <td>₹{h.currentPrice}</td>

                <td className={h.stcg.gain >= 0 ? "profit" : "loss"}>
                  ₹{h.stcg.gain.toFixed(2)}
                </td>

                <td className={h.ltcg.gain >= 0 ? "profit" : "loss"}>
                  ₹{h.ltcg.gain.toFixed(2)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default HoldingsTable;