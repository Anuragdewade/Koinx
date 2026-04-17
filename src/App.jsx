import React, { useEffect, useState, useCallback } from "react";
import GainsCard from "./components/GainsCard";
import HoldingsTable from "./components/HoldingsTable";
import { fetchCapitalGains, fetchHoldings } from "./data/mockApi";
import { computeCapitalGains, netGains } from "./utils/calculations";
import "./App.css";

const Spinner = () => (
  <div className="spinner-wrap">
    <div className="spinner" />
    <p>Loading your portfolio...</p>
  </div>
);

export default function App() {
  const [baseGains, setBaseGains] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([fetchCapitalGains(), fetchHoldings()])
      .then(([gainsData, holdingsData]) => {
        setBaseGains(gainsData.capitalGains);
        const tagged = holdingsData.map((h, i) => ({ ...h, _id: `${h.coin}-${i}` }));
        // Sort by absolute stcg gain desc
        tagged.sort((a, b) => Math.abs(b.stcg.gain) - Math.abs(a.stcg.gain));
        setHoldings(tagged);
      })
      .catch(() => setError("Failed to load data. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = useCallback((id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const handleToggleAll = useCallback((ids) => {
    setSelectedIds(new Set(ids));
  }, []);

  if (loading) return <div className="app"><Spinner /></div>;
  if (error) return <div className="app"><div className="error-msg">⚠️ {error}</div></div>;

  const selectedHoldings = holdings.filter((h) => selectedIds.has(h._id));
  const afterGains = computeCapitalGains(baseGains, selectedHoldings);
  const preRealised = netGains(baseGains).realised;
  const postRealised = netGains(afterGains).realised;
  const savings = preRealised > postRealised ? preRealised - postRealised : null;

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-inner">
          <div className="app__logo">
            <span className="app__logo-icon">◈</span>
            <span className="app__logo-text">KoinX</span>
          </div>
          <nav className="app__nav">
            <a href="#tax" className="app__nav-link app__nav-link--active">Tax Harvesting</a>
            <a href="#portfolio" className="app__nav-link">Portfolio</a>
            <a href="#reports" className="app__nav-link">Reports</a>
          </nav>
        </div>
      </header>

      <main className="app__main">
        <div className="page-hero">
          <h1 className="page-hero__title">Tax Loss Harvesting</h1>
          <p className="page-hero__sub">
            Optimise your crypto tax liability by strategically realising losses to offset gains.
          </p>
          <div className="info-banner">
            <span className="info-banner__icon">ℹ</span>
            <span>
              <strong>Important:</strong> Tax loss harvesting involves selling assets at a loss to offset capital gains.
              Repurchasing the same asset immediately may trigger wash-sale rules in some jurisdictions. Consult a tax advisor.
            </span>
          </div>
        </div>

        <div className="cards-grid">
          <GainsCard
            title="Pre Harvesting"
            gains={baseGains}
            savings={null}
            isAfter={false}
          />
          <div className="cards-grid__arrow">→</div>
          <GainsCard
            title="After Harvesting"
            gains={afterGains}
            savings={savings}
            isAfter={true}
          />
        </div>

        <HoldingsTable
          holdings={holdings}
          selectedIds={selectedIds}
          onToggle={handleToggle}
          onToggleAll={handleToggleAll}
        />
      </main>

      <footer className="app__footer">
        <p>© 2024 KoinX. This tool is for informational purposes only. Not financial advice.</p>
      </footer>
    </div>
  );
}
