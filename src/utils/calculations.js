export const formatCurrency = (value, decimals = 2) => {
  const num = parseFloat(value) || 0;
  if (Math.abs(num) < 0.01 && num !== 0) return `₹${num.toExponential(2)}`;
  return `₹${num.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
};

export const formatNumber = (value, decimals = 6) => {
  const num = parseFloat(value) || 0;
  if (Math.abs(num) < 1e-6 && num !== 0) return num.toExponential(2);
  return num.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: decimals });
};

export const computeCapitalGains = (base, selectedHoldings) => {
  let stcgProfits = base.stcg.profits;
  let stcgLosses = base.stcg.losses;
  let ltcgProfits = base.ltcg.profits;
  let ltcgLosses = base.ltcg.losses;

  for (const h of selectedHoldings) {
    const stcgGain = h.stcg.gain || 0;
    const ltcgGain = h.ltcg.gain || 0;
    if (stcgGain > 0) stcgProfits += stcgGain;
    else stcgLosses += Math.abs(stcgGain);
    if (ltcgGain > 0) ltcgProfits += ltcgGain;
    else ltcgLosses += Math.abs(ltcgGain);
  }

  return { stcg: { profits: stcgProfits, losses: stcgLosses }, ltcg: { profits: ltcgProfits, losses: ltcgLosses } };
};

export const netGains = (gains) => {
  const stcgNet = gains.stcg.profits - gains.stcg.losses;
  const ltcgNet = gains.ltcg.profits - gains.ltcg.losses;
  return { stcgNet, ltcgNet, realised: stcgNet + ltcgNet };
};
