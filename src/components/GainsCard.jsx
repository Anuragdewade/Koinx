import React from "react";
import { formatCurrency, netGains } from "../utils/calculations";

const GainsCard = ({ title, gains, savings, isAfter }) => {
  const { stcgNet, ltcgNet, realised } = netGains(gains);

  return (
    <div className={`gains-card ${isAfter ? "gains-card--after" : "gains-card--before"}`}>
      <h2 className="gains-card__title">{title}</h2>

      <div className="gains-card__section">
        <p className="gains-card__label">Short-Term Capital Gains</p>
        <div className="gains-card__row">
          <span>Profits</span>
          <span className="gains-card__value gains-card__value--profit">{formatCurrency(gains.stcg.profits)}</span>
        </div>
        <div className="gains-card__row">
          <span>Losses</span>
          <span className="gains-card__value gains-card__value--loss">-{formatCurrency(gains.stcg.losses)}</span>
        </div>
        <div className="gains-card__row gains-card__row--net">
          <span>Net Capital Gains</span>
          <span className={`gains-card__value ${stcgNet >= 0 ? "gains-card__value--profit" : "gains-card__value--loss"}`}>
            {stcgNet < 0 ? `-${formatCurrency(Math.abs(stcgNet))}` : formatCurrency(stcgNet)}
          </span>
        </div>
      </div>

      <div className="gains-card__divider" />

      <div className="gains-card__section">
        <p className="gains-card__label">Long-Term Capital Gains</p>
        <div className="gains-card__row">
          <span>Profits</span>
          <span className="gains-card__value gains-card__value--profit">{formatCurrency(gains.ltcg.profits)}</span>
        </div>
        <div className="gains-card__row">
          <span>Losses</span>
          <span className="gains-card__value gains-card__value--loss">-{formatCurrency(gains.ltcg.losses)}</span>
        </div>
        <div className="gains-card__row gains-card__row--net">
          <span>Net Capital Gains</span>
          <span className={`gains-card__value ${ltcgNet >= 0 ? "gains-card__value--profit" : "gains-card__value--loss"}`}>
            {ltcgNet < 0 ? `-${formatCurrency(Math.abs(ltcgNet))}` : formatCurrency(ltcgNet)}
          </span>
        </div>
      </div>

      <div className="gains-card__divider" />

      <div className="gains-card__realised">
        <span>Realised Capital Gains</span>
        <span className={`gains-card__realised-value ${realised >= 0 ? "gains-card__value--profit" : "gains-card__value--loss"}`}>
          {realised < 0 ? `-${formatCurrency(Math.abs(realised))}` : formatCurrency(realised)}
        </span>
      </div>

      {savings !== null && savings > 0 && (
        <div className="gains-card__savings">
          <span>🎉 You're going to save</span>
          <strong>{formatCurrency(savings)}</strong>
        </div>
      )}
    </div>
  );
};

export default GainsCard;
