import React, { useState } from "react";
import { formatCurrency, formatNumber } from "../utils/calculations";

const INITIAL_VISIBLE = 5;

const HoldingsTable = ({ holdings, selectedIds, onToggle, onToggleAll }) => {
  const [showAll, setShowAll] = useState(false);
  const allSelected = holdings.length > 0 && holdings.every((h) => selectedIds.has(h._id));
  const someSelected = holdings.some((h) => selectedIds.has(h._id));
  const visible = showAll ? holdings : holdings.slice(0, INITIAL_VISIBLE);

  return (
    <div className="holdings">
      <div className="holdings__header">
        <h2 className="holdings__title">Holdings</h2>
        <p className="holdings__subtitle">Select assets to harvest losses and optimise your taxes</p>
      </div>

      <div className="holdings__table-wrap">
        <table className="holdings__table">
          <thead>
            <tr>
              <th>
                <label className="checkbox-wrap">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(el) => { if (el) el.indeterminate = someSelected && !allSelected; }}
                    onChange={() => onToggleAll(allSelected ? [] : holdings.map((h) => h._id))}
                  />
                  <span className="checkbox-custom" />
                </label>
              </th>
              <th>Asset</th>
              <th>Holdings / Avg Buy Price</th>
              <th>Current Price</th>
              <th>Short-Term Gain</th>
              <th>Long-Term Gain</th>
              <th>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((h) => {
              const isSelected = selectedIds.has(h._id);
              return (
                <tr key={h._id} className={isSelected ? "holdings__row--selected" : ""} onClick={() => onToggle(h._id)}>
                  <td onClick={(e) => e.stopPropagation()}>
                    <label className="checkbox-wrap">
                      <input type="checkbox" checked={isSelected} onChange={() => onToggle(h._id)} />
                      <span className="checkbox-custom" />
                    </label>
                  </td>
                  <td>
                    <div className="asset-cell">
                      <img
                        src={h.logo}
                        alt={h.coin}
                        className="asset-cell__logo"
                        onError={(e) => { e.target.src = "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg"; }}
                      />
                      <div>
                        <div className="asset-cell__coin">{h.coin}</div>
                        <div className="asset-cell__name">{h.coinName}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="td-primary">{formatNumber(h.totalHolding)} {h.coin}</div>
                    <div className="td-secondary">Avg: {formatCurrency(h.averageBuyPrice)}</div>
                  </td>
                  <td className="td-primary">{formatCurrency(h.currentPrice)}</td>
                  <td>
                    <div className={`gain-badge ${h.stcg.gain >= 0 ? "gain-badge--pos" : "gain-badge--neg"}`}>
                      {h.stcg.gain >= 0 ? "+" : ""}{formatCurrency(h.stcg.gain)}
                    </div>
                    <div className="td-secondary">{formatNumber(h.stcg.balance)} {h.coin}</div>
                  </td>
                  <td>
                    {h.ltcg.gain !== 0 || h.ltcg.balance !== 0 ? (
                      <>
                        <div className={`gain-badge ${h.ltcg.gain >= 0 ? "gain-badge--pos" : "gain-badge--neg"}`}>
                          {h.ltcg.gain >= 0 ? "+" : ""}{formatCurrency(h.ltcg.gain)}
                        </div>
                        <div className="td-secondary">{formatNumber(h.ltcg.balance)} {h.coin}</div>
                      </>
                    ) : (
                      <span className="td-secondary">—</span>
                    )}
                  </td>
                  <td className="td-primary">
                    {isSelected ? `${formatNumber(h.totalHolding)} ${h.coin}` : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {holdings.length > INITIAL_VISIBLE && (
        <button className="holdings__view-all" onClick={() => setShowAll((v) => !v)}>
          {showAll ? `Show Less ▲` : `View All ${holdings.length} Assets ▼`}
        </button>
      )}
    </div>
  );
};

export default HoldingsTable;
