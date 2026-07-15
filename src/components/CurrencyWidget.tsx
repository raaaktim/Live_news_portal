/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { TrendingUp, RefreshCw, DollarSign, Calculator, Loader2 } from "lucide-react";
import { CurrencyData } from "../types";

export default function CurrencyWidget() {
  const [ratesData, setRatesData] = useState<CurrencyData | null>(null);
  const [amount, setAmount] = useState<number>(1);
  const [currency, setCurrency] = useState<string>("USD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchRates = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/widgets/currency");
      if (!res.ok) throw new Error("Currency fetch failed");
      const data = await res.json();
      setRatesData(data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  const bdtRate = ratesData?.rates?.BDT || 118.25;

  const getConversion = () => {
    if (!ratesData) return 0;
    // Base is USD.
    let usdAmount = amount;
    if (currency === "EUR") usdAmount = amount / ratesData.rates.EUR;
    if (currency === "GBP") usdAmount = amount / ratesData.rates.GBP;
    if (currency === "INR") usdAmount = amount / ratesData.rates.INR;
    if (currency === "BDT") return amount;
    
    return usdAmount * bdtRate;
  };

  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-300" id="currency-widget-container">
      {/* Translucent header strip */}
      <div className="bg-brand-green/8 px-5 py-4 border-b border-black/5 flex items-center justify-between" id="currency-widget-header">
        <h3 className="font-sans font-extrabold text-brand-dark text-xs uppercase tracking-widest flex items-center gap-2.5">
          <TrendingUp className="w-5 h-5 text-brand-green flex-shrink-0" /> BDT Exchange Rates
        </h3>
        <button
          onClick={fetchRates}
          disabled={loading}
          className="text-brand-dark/40 hover:text-brand-green hover:rotate-180 transition-all duration-500 p-1 cursor-pointer disabled:opacity-50"
          title="Refresh exchange rates"
          id="currency-refresh-btn"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="p-5 md:p-6" id="currency-body">
        {loading && !ratesData ? (
          <div className="flex flex-col items-center justify-center py-8 text-brand-dark/50 text-xs" id="currency-loading-state">
            <Loader2 className="w-6 h-6 animate-spin text-brand-green mb-2" />
            <span className="font-bold uppercase tracking-wider text-[10px]">Syncing financial indices...</span>
          </div>
        ) : error ? (
          <div className="text-center py-6 text-xs text-brand-red font-bold uppercase tracking-wider" id="currency-error-state">
            Currency rates sync unavailable.
          </div>
        ) : ratesData ? (
          <div className="space-y-4" id="currency-widget-body">
            {/* Ticker rates */}
            <div className="grid grid-cols-2 gap-2.5 text-xs" id="currency-ticker-grid">
              <div className="bg-brand-alt p-3 rounded-xl border border-black/5 shadow-xs transition-transform duration-200 hover:scale-[1.02]" id="rate-usd">
                <span className="text-brand-dark/50 text-[9px] block font-bold uppercase tracking-wider mb-0.5">1 USD</span>
                <span className="font-serif font-black text-brand-dark text-sm">{ratesData.rates.BDT.toFixed(2)} ৳</span>
              </div>
              <div className="bg-brand-alt p-3 rounded-xl border border-black/5 shadow-xs transition-transform duration-200 hover:scale-[1.02]" id="rate-eur">
                <span className="text-brand-dark/50 text-[9px] block font-bold uppercase tracking-wider mb-0.5">1 EUR</span>
                <span className="font-serif font-black text-brand-dark text-sm">{(ratesData.rates.BDT / ratesData.rates.EUR).toFixed(2)} ৳</span>
              </div>
              <div className="bg-brand-alt p-3 rounded-xl border border-black/5 shadow-xs transition-transform duration-200 hover:scale-[1.02]" id="rate-gbp">
                <span className="text-brand-dark/50 text-[9px] block font-bold uppercase tracking-wider mb-0.5">1 GBP</span>
                <span className="font-serif font-black text-brand-dark text-sm">{(ratesData.rates.BDT / ratesData.rates.GBP).toFixed(2)} ৳</span>
              </div>
              <div className="bg-brand-alt p-3 rounded-xl border border-black/5 shadow-xs transition-transform duration-200 hover:scale-[1.02]" id="rate-inr">
                <span className="text-brand-dark/50 text-[9px] block font-bold uppercase tracking-wider mb-0.5">1 INR</span>
                <span className="font-serif font-black text-brand-dark text-sm">{(ratesData.rates.BDT / ratesData.rates.INR).toFixed(2)} ৳</span>
              </div>
            </div>

            {/* Quick converter */}
            <div className="border-t border-black/5 pt-4" id="currency-calculator-wrapper">
              <div className="text-[10px] font-sans font-black text-brand-dark/50 mb-2.5 flex items-center gap-1.5 uppercase tracking-widest">
                <Calculator className="w-4 h-4 text-brand-green/70" /> Convert to BDT (৳)
              </div>
              <div className="flex gap-2" id="converter-controls">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full text-xs bg-brand-alt border border-black/10 focus:border-brand-green/50 focus:ring-1 focus:ring-brand-green/50 focus:outline-hidden rounded-lg p-2 font-bold text-brand-dark transition-all shadow-xs"
                  placeholder="Amount"
                  id="converter-amount-input"
                />
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="text-xs bg-brand-alt border border-black/10 focus:border-brand-green/50 focus:outline-hidden rounded-lg p-2 font-black text-brand-dark cursor-pointer transition-all shadow-xs"
                  id="converter-currency-select"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="INR">INR</option>
                </select>
              </div>
              <div className="mt-3 bg-brand-green/8 text-center py-2.5 px-3 rounded-xl border border-brand-green/5 shadow-xs" id="converter-result-display">
                <span className="text-[9px] text-brand-green font-extrabold uppercase tracking-widest block mb-0.5">Bangladeshi Taka Output</span>
                <span className="text-base font-serif font-black text-brand-green">
                  {getConversion().toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ৳
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
