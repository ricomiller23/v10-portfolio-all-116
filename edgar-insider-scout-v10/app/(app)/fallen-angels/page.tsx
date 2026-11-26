"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingDown,
  Search,
  FileText,
  ExternalLink,
  AlertCircle,
  RefreshCw,
  HelpCircle,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  DollarSign,
  BarChart2,
  Zap,
  ShieldAlert,
  XCircle,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

// ─── DELISTED ABOVE $1 TAB ─────────────────────────────────────────────────

function DelistedAboveDollarTab() {
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("0");
  const [sortBy, setSortBy] = useState("price");
  const [dateRange, setDateRange] = useState("2y");
  const [selected, setSelected] = useState<any | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [contactInfo, setContactInfo] = useState<any | null>(null);
  const [loadingContact, setLoadingContact] = useState(false);

  useEffect(() => {
    if (!selected) {
      setContactInfo(null);
      return;
    }
    setContactInfo(null);
    setLoadingContact(true);
    fetch(
      `/api/signals/fallen-angels/contact-info?cik=${selected.cik || ""}&companyName=${encodeURIComponent(selected.companyName)}&ticker=${encodeURIComponent(selected.ticker || "")}`
    )
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setContactInfo(json.data);
      })
      .catch(console.error)
      .finally(() => setLoadingContact(false));
  }, [selected]);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError("");
    const params = new URLSearchParams({
      dateRange,
      search: search.trim(),
      minPrice,
      sortBy,
    });
    fetch(`/api/signals/fallen-angels/delisted-above-dollar?${params}`)
      .then((r) => r.json())
      .then((json) => {
        if (!active) return;
        if (json.success) setData(json.data || []);
        else setError(json.error || "Failed to load");
      })
      .catch(() => {
        if (active) setError("Error fetching data. Try again.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [dateRange, search, minPrice, sortBy, refreshTrigger]);

  const PriceArrow = ({ pct }: { pct: number | null }) => {
    if (pct === null) return <Minus className="h-3 w-3 text-[#8892A6]" />;
    if (pct > 0) return <ArrowUpRight className="h-3 w-3 text-emerald-400" />;
    if (pct < 0) return <ArrowDownRight className="h-3 w-3 text-rose-400" />;
    return <Minus className="h-3 w-3 text-[#8892A6]" />;
  };

  const pctColor = (pct: number | null) => {
    if (pct === null) return "text-[#8892A6]";
    if (pct > 0) return "text-emerald-400";
    if (pct < 0) return "text-rose-400";
    return "text-[#8892A6]";
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Left: Table */}
      <div className="lg:col-span-2 space-y-4">
        {/* Controls */}
        <motion.div
          variants={item}
          className="rounded-xl border border-[#1B2030] bg-[#0F1218] p-5 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {/* Search */}
          <div className="col-span-2 md:col-span-1">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8892A6]">
              Search
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ticker or company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] pl-9 pr-3 py-2 text-xs text-[#E8ECF4] placeholder-[#8892A6]/40 outline-none focus:border-cyan-400/40"
              />
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8892A6]/40" />
            </div>
          </div>

          {/* Min Price Slider */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#8892A6]">
                Min Price
              </label>
              <span className="text-xs font-mono font-bold text-amber-400">
                {parseFloat(minPrice) === 0 ? "≥ $0.00 (All)" : `≥ $${parseFloat(minPrice).toFixed(2)}`}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="0.5"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full accent-amber-400 h-1.5 bg-[#070a10] rounded-lg cursor-pointer border border-[#1B2030]"
            />
          </div>

          {/* Sort */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8892A6]">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] px-3 py-2 text-xs text-[#E8ECF4] outline-none focus:border-cyan-400/40"
            >
              <option value="price">Price (High→Low)</option>
              <option value="changePct">% Change</option>
              <option value="date">Delist Date</option>
            </select>
          </div>

          {/* Time Horizon */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8892A6]">
              Horizon
            </label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] px-3 py-2 text-xs text-[#E8ECF4] outline-none focus:border-cyan-400/40"
            >
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="1y">Last Year</option>
              <option value="2y">Last 2 Years</option>
            </select>
          </div>
        </motion.div>

        {/* Stats banner */}
        {data.length > 0 && !isLoading && (
          <motion.div
            variants={item}
            className="rounded-xl border border-[#1B2030] bg-[#0F1218] p-4 grid grid-cols-3 gap-4 text-center"
          >
            <div>
              <div className="text-xl font-bold text-cyan-400">{data.length}</div>
              <div className="text-[10px] text-[#8892A6] uppercase tracking-wider mt-0.5">
                Delisted Issuers
              </div>
            </div>
            <div>
              <div className="text-xl font-bold text-emerald-400">
                {data.filter((d) => (d.priceChangePct ?? 0) > 0).length}
              </div>
              <div className="text-[10px] text-[#8892A6] uppercase tracking-wider mt-0.5">
                Up Today
              </div>
            </div>
            <div>
              <div className="text-xl font-bold text-amber-400">
                $
                {data
                  .filter((d) => d.price !== null)
                  .reduce((sum, d) => Math.max(sum, d.price ?? 0), 0)
                  .toFixed(2)}
              </div>
              <div className="text-[10px] text-[#8892A6] uppercase tracking-wider mt-0.5">
                Highest Price
              </div>
            </div>
          </motion.div>
        )}

        {/* Table */}
        <motion.div
          variants={item}
          className="rounded-xl border border-[#1B2030] bg-[#0F1218] overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#1B2030] bg-[#070a10]/50 text-[#8892A6] font-semibold uppercase tracking-wider">
                  <th className="px-5 py-3.5">Company / Ticker</th>
                  <th className="px-5 py-3.5">Delist Date</th>
                  <th className="px-5 py-3.5 text-right">Price</th>
                  <th className="px-5 py-3.5 text-right">Chg %</th>
                  <th className="px-5 py-3.5 text-right">Mkt Cap</th>
                  <th className="px-5 py-3.5">Exchange</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B2030]/40">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-[#8892A6]">
                      <div className="flex items-center justify-center gap-2">
                        <RefreshCw className="h-4 w-4 animate-spin text-cyan-400" />
                        Loading live prices...
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-rose-400 text-xs">
                      {error}
                    </td>
                  </tr>
                ) : data.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-[#8892A6]">
                      No delisted companies above ${minPrice} found.
                    </td>
                  </tr>
                ) : (
                  data.map((entry) => {
                    const isSelected = selected?.ticker === entry.ticker;
                    return (
                      <tr
                        key={entry.ticker}
                        onClick={() => setSelected(entry)}
                        className={`cursor-pointer transition-all hover:bg-[#1B2030]/20 ${
                          isSelected ? "bg-cyan-400/5 font-semibold" : ""
                        }`}
                      >
                        <td className="px-5 py-3">
                          <div className="font-semibold text-[#E8ECF4]">
                            {entry.companyName}
                          </div>
                          <div className="text-[10px] text-cyan-400/70 font-mono mt-0.5">
                            {entry.ticker}
                          </div>
                        </td>
                        <td className="px-5 py-3 font-mono text-[#8892A6]">
                          {entry.delistDate}
                        </td>
                        <td className="px-5 py-3 text-right">
                          {entry.price !== null ? (
                            <span className="font-bold text-[#E8ECF4] font-mono">
                              ${entry.price.toFixed(3)}
                            </span>
                          ) : (
                            <span className="text-[#8892A6] italic">—</span>
                          )}
                        </td>
                        <td className="px-5 py-3 text-right">
                          <span
                            className={`flex items-center justify-end gap-0.5 font-mono font-semibold text-[11px] ${pctColor(
                              entry.priceChangePct
                            )}`}
                          >
                            <PriceArrow pct={entry.priceChangePct} />
                            {entry.priceChangePct !== null
                              ? `${entry.priceChangePct > 0 ? "+" : ""}${entry.priceChangePct.toFixed(2)}%`
                              : "—"}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right text-[#8892A6] font-mono text-[11px]">
                          {entry.marketCap ?? "—"}
                        </td>
                        <td className="px-5 py-3">
                          <span className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium bg-amber-500/10 text-amber-400">
                            {entry.exchange}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Right: Detail panel */}
      <div className="space-y-6">
        <motion.div
          variants={item}
          className="rounded-xl border border-[#1B2030] bg-[#0F1218] p-6 min-h-[600px] flex flex-col"
        >
          <h3 className="text-sm font-semibold text-[#E8ECF4] mb-4 flex items-center gap-2 border-b border-[#1B2030] pb-3 shrink-0">
            <DollarSign className="h-4 w-4 text-amber-400" />
            Delisted Company Detail
          </h3>

          {selected ? (
            <div className="flex-1 flex flex-col space-y-4 overflow-y-auto text-xs">
              {/* Company */}
              <div>
                <h4 className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider mb-1">
                  Company
                </h4>
                <p className="text-sm font-bold text-[#E8ECF4]">
                  {selected.companyName}
                </p>
                <span className="text-[10px] font-mono text-amber-400 px-1.5 py-0.5 rounded bg-amber-400/10">
                  {selected.ticker}
                </span>
              </div>

              {/* Price block */}
              <div className="border border-[#1B2030] bg-[#070a10] rounded-lg p-4 space-y-3">
                <div className="text-[9px] text-amber-400 font-semibold uppercase tracking-wider mb-2">
                  Live Market Data
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[#8892A6] block text-[10px]">Price</span>
                    <strong className="text-[#E8ECF4] font-mono text-sm">
                      {selected.price !== null
                        ? `$${selected.price.toFixed(3)}`
                        : "—"}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#8892A6] block text-[10px]">
                      Day Change
                    </span>
                    <strong
                      className={`font-mono text-sm ${pctColor(
                        selected.priceChangePct
                      )}`}
                    >
                      {selected.priceChangePct !== null
                        ? `${selected.priceChangePct > 0 ? "+" : ""}${selected.priceChangePct.toFixed(2)}%`
                        : "—"}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#8892A6] block text-[10px]">
                      Market Cap
                    </span>
                    <strong className="text-[#E8ECF4] font-mono">
                      {selected.marketCap ?? "—"}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#8892A6] block text-[10px]">
                      Volume
                    </span>
                    <strong className="text-[#E8ECF4] font-mono">
                      {selected.volume
                        ? selected.volume.toLocaleString()
                        : "—"}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Filing meta */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[#8892A6] block text-[10px]">
                    Delist Date
                  </span>
                  <strong className="text-[#E8ECF4] font-mono">
                    {selected.delistDate}
                  </strong>
                </div>
                <div>
                  <span className="text-[#8892A6] block text-[10px]">Form</span>
                  <strong className="text-[#E8ECF4] font-mono">
                    {selected.form}
                  </strong>
                </div>
                <div>
                  <span className="text-[#8892A6] block text-[10px]">CIK</span>
                  <strong className="text-[#E8ECF4] font-mono">
                    {selected.cik}
                  </strong>
                </div>
                <div>
                  <span className="text-[#8892A6] block text-[10px]">
                    Route
                  </span>
                  <strong className="text-amber-400 font-mono">
                    {selected.exchange}
                  </strong>
                </div>
              </div>

              {/* Advisors */}
              <div className="border border-[#1B2030] bg-[#070a10] p-4 rounded-lg space-y-3">
                <div className="flex items-center justify-between border-b border-[#1B2030] pb-2">
                  <span className="text-[9px] text-cyan-400 font-semibold uppercase tracking-wider">Professional Advisors</span>
                  {loadingContact && (
                    <span className="text-[9px] text-cyan-400 flex items-center gap-1">
                      <RefreshCw className="h-2.5 w-2.5 animate-spin" />
                      Loading...
                    </span>
                  )}
                </div>

                {contactInfo ? (
                  <div className="space-y-3.5 text-xs">
                    {/* Legal Representation */}
                    <div className="space-y-1">
                      <div className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider">Legal Representation</div>
                      <div className="font-bold text-[#E8ECF4]">{contactInfo.lawFirm || "Not Disclosed"}</div>
                      {contactInfo.attorneyName !== "Not Disclosed" && (
                        <div className="text-[#8892A6] text-[11px] mt-0.5">
                          Attorney: <span className="text-[#E8ECF4] font-medium">{contactInfo.attorneyName}</span>
                        </div>
                      )}
                      <div className="flex flex-col gap-1 text-cyan-400 mt-1.5 font-medium">
                        {contactInfo.attorneyPhone !== "Not Disclosed" && (
                          <a href={`tel:${contactInfo.attorneyPhone}`} className="hover:underline flex items-center gap-1">
                            📞 {contactInfo.attorneyPhone}
                          </a>
                        )}
                        {contactInfo.attorneyEmail !== "Not Disclosed" && (
                          <a href={`mailto:${contactInfo.attorneyEmail}`} className="hover:underline flex items-center gap-1">
                            ✉️ {contactInfo.attorneyEmail}
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Accounting / Auditor */}
                    {contactInfo.accountingFirm && contactInfo.accountingFirm !== "Not Disclosed" && (
                      <div className="space-y-1 pt-2.5 border-t border-[#1B2030]/60">
                        <div className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider">Accounting / Auditor</div>
                        <div className="font-bold text-[#E8ECF4]">{contactInfo.accountingFirm}</div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3.5 text-xs">
                    <div className="space-y-1">
                      <div className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider">Legal Representation</div>
                      <div className="font-bold text-[#E8ECF4]">{selected.legalCounsel || "Not Disclosed"}</div>
                    </div>
                    <div className="space-y-1 pt-2.5 border-t border-[#1B2030]/60">
                      <div className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider">Accounting / Auditor</div>
                      <div className="font-bold text-[#E8ECF4]">{selected.accountingFirm || "Not Disclosed"}</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={selected.secLandingPage}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 text-[10px] font-bold text-[#070a10] hover:bg-cyan-300 transition-all"
                >
                  SEC Filings <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={`https://www.otcmarkets.com/stock/${selected.ticker}/profile`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 rounded-lg border border-[#1B2030] bg-[#0F1218] px-3 py-1.5 text-[10px] font-bold text-[#E8ECF4] hover:bg-[#1B2030] transition-all"
                >
                  OTCMarkets <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={`https://finance.yahoo.com/quote/${selected.ticker}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 rounded-lg border border-[#1B2030] bg-[#0F1218] px-3 py-1.5 text-[10px] font-bold text-emerald-400 hover:bg-[#1B2030] transition-all"
                >
                  Yahoo Finance <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center border border-[#1B2030] bg-[#070a10] rounded-lg text-xs text-[#8892A6] p-4 text-center space-y-2">
              <DollarSign className="h-8 w-8 text-[#8892A6]/50" />
              <div>
                <p className="font-semibold">No Company Selected</p>
                <p className="text-[10px]">
                  Click a row to see live price data, advisors, and filings.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

// ─── DELIST WARNINGS TAB (original) ────────────────────────────────────────

function DelistWarningsTab() {
  const [eventType, setEventType] = useState<"delist" | "spac">("delist");
  const [dateRange, setDateRange] = useState<"30d" | "90d" | "1y" | "2y">("1y");
  const [exchange, setExchange] = useState<"all" | "Nasdaq" | "NYSE" | "OTC">("Nasdaq");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFiling, setSelectedFiling] = useState<any | null>(null);
  const [filings, setFilings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [fromOffset, setFromOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [contactInfo, setContactInfo] = useState<any | null>(null);
  const [loadingContact, setLoadingContact] = useState(false);

  useEffect(() => {
    if (!selectedFiling) { setContactInfo(null); return; }
    setContactInfo(null);
    setLoadingContact(true);
    const [adsh, docName] = selectedFiling.id.split(":");
    fetch(
      `/api/signals/fallen-angels/contact-info?cik=${selectedFiling.cik}&adsh=${adsh}&docName=${docName || ""}&companyName=${encodeURIComponent(selectedFiling.companyName)}&ticker=${encodeURIComponent(selectedFiling.ticker || "")}`
    )
      .then((r) => r.json())
      .then((json) => { if (json.success) setContactInfo(json.data); })
      .catch(console.error)
      .finally(() => setLoadingContact(false));
  }, [selectedFiling]);

  useEffect(() => {
    setFromOffset(0);
    setFilings([]);
    setHasMore(true);
    setSelectedFiling(null);
  }, [eventType, dateRange, exchange, searchQuery]);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError("");
    const params = new URLSearchParams();
    params.set("type", eventType);
    params.set("dateRange", dateRange);
    params.set("exchange", exchange);
    params.set("from", fromOffset.toString());
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    fetch(`/api/signals/fallen-angels?${params}`)
      .then((r) => { if (!r.ok) throw new Error("Failed"); return r.json(); })
      .then((json) => {
        if (!active) return;
        if (json.success) {
          const newFilings = json.data || [];
          setFilings((prev) => fromOffset === 0 ? newFilings : [...prev, ...newFilings]);
          setHasMore(newFilings.length >= 100);
        } else setError(json.error || "Failed");
      })
      .catch(() => { if (active) setError("Error querying SEC database."); })
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, [eventType, dateRange, exchange, searchQuery, fromOffset, refreshTrigger]);

  return (
    <div>
      {/* Control Panel */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-[#1B2030] bg-[#0F1218] p-5 md:grid-cols-4"
      >
        {/* Event Type Toggle */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8892A6]">
            Event Type
          </label>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#070a10] p-1 border border-[#1B2030]">
            <button
              onClick={() => { setEventType("delist"); setSelectedFiling(null); }}
              className={`rounded-md py-1.5 text-xs font-bold transition-all ${eventType === "delist" ? "bg-cyan-400 text-[#070a10] shadow-sm" : "text-[#8892A6] hover:text-[#E8ECF4]"}`}
            >
              Delist Warnings
            </button>
            <button
              onClick={() => { setEventType("spac"); setSelectedFiling(null); }}
              className={`rounded-md py-1.5 text-xs font-bold transition-all ${eventType === "spac" ? "bg-cyan-400 text-[#070a10] shadow-sm" : "text-[#8892A6] hover:text-[#E8ECF4]"}`}
            >
              SPAC Activity
            </button>
          </div>
        </div>

        {/* Exchange */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8892A6]">Exchange</label>
          <select
            value={exchange}
            onChange={(e: any) => { setExchange(e.target.value); setSelectedFiling(null); }}
            className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] px-3 py-2 text-xs text-[#E8ECF4] outline-none focus:border-cyan-400/40"
          >
            <option value="all">All Exchanges</option>
            <option value="Nasdaq">NASDAQ Vehicles</option>
            <option value="NYSE">NYSE Listings</option>
            <option value="OTC">OTC / Pink Sheets</option>
          </select>
        </div>

        {/* Time Horizon */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8892A6]">Time Horizon</label>
          <select
            value={dateRange}
            onChange={(e: any) => { setDateRange(e.target.value); setSelectedFiling(null); }}
            className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] px-3 py-2 text-xs text-[#E8ECF4] outline-none focus:border-cyan-400/40"
          >
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
            <option value="2y">Last 2 Years</option>
          </select>
        </div>

        {/* Search */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8892A6]">Search Ticker/Company</label>
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. CPRX, Triller..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setSelectedFiling(null); }}
              className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] pl-9 pr-3 py-2 text-xs text-[#E8ECF4] placeholder-[#8892A6]/40 outline-none focus:border-cyan-400/40"
            />
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8892A6]/40" />
          </div>
        </div>
      </motion.div>

      {/* Main Grid */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-3"
      >
        {/* Table */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div variants={item} className="rounded-xl border border-[#1B2030] bg-[#0F1218] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#1B2030] bg-[#070a10]/50 text-[#8892A6] font-semibold uppercase tracking-wider">
                    <th className="px-5 py-3.5">Filing Date</th>
                    <th className="px-5 py-3.5">Company / Ticker</th>
                    <th className="px-5 py-3.5">Event Type</th>
                    <th className="px-5 py-3.5">Form</th>
                    <th className="px-5 py-3.5">SIC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B2030]/40">
                  {isLoading ? (
                    <tr><td colSpan={5} className="px-5 py-12 text-center text-[#8892A6]">
                      <div className="flex items-center justify-center gap-2">
                        <RefreshCw className="h-4 w-4 animate-spin text-cyan-400" />
                        Querying SEC EDGAR database...
                      </div>
                    </td></tr>
                  ) : filings.length === 0 ? (
                    <tr><td colSpan={5} className="px-5 py-12 text-center text-[#8892A6]">
                      No fallen angels or SPAC activity matching selection.
                    </td></tr>
                  ) : (
                    filings.map((filing: any) => {
                      const isSelected = selectedFiling?.id === filing.id;
                      return (
                        <tr
                          key={filing.id}
                          onClick={() => setSelectedFiling(filing)}
                          className={`cursor-pointer transition-all hover:bg-[#1B2030]/20 ${isSelected ? "bg-cyan-400/5 font-semibold text-cyan-400" : ""}`}
                        >
                          <td className="px-5 py-3 text-[#8892A6] font-mono">{filing.fileDate}</td>
                          <td className="px-5 py-3">
                            <div className="font-semibold text-[#E8ECF4]">{filing.companyName}</div>
                            <div className="text-[10px] text-cyan-400/70 font-mono mt-0.5">{filing.ticker}</div>
                          </td>
                          <td className="px-5 py-3">
                            <span className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                              filing.eventType.includes("Warning") || filing.eventType.includes("Liquidation")
                                ? "bg-rose-500/10 text-rose-400"
                                : "bg-cyan-400/10 text-cyan-400"
                            }`}>
                              {filing.eventType}
                            </span>
                          </td>
                          <td className="px-5 py-3 font-mono text-[#8892A6]">{filing.form}</td>
                          <td className="px-5 py-3 font-mono text-[#8892A6]">{filing.sic}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            {hasMore && filings.length > 0 && (
              <div className="border-t border-[#1B2030] p-4 flex justify-center bg-[#070a10]/20">
                <button
                  onClick={() => setFromOffset((prev) => prev + 100)}
                  disabled={isLoading}
                  className="flex items-center gap-2 rounded-lg border border-[#1B2030] bg-[#0F1218] px-6 py-2.5 text-xs font-bold text-cyan-400 hover:bg-[#1B2030] hover:text-[#E8ECF4] transition-all disabled:opacity-50"
                >
                  {isLoading && <RefreshCw className="h-3 w-3 animate-spin" />}
                  {isLoading ? "Loading Next 100 Filings..." : "Load More Filings"}
                </button>
              </div>
            )}
          </motion.div>
        </div>

        {/* Filing Inspector */}
        <div className="space-y-6">
          <motion.div variants={item} className="rounded-xl border border-[#1B2030] bg-[#0F1218] p-6 min-h-[600px] flex flex-col overflow-y-auto max-h-[750px]">
            <h3 className="text-sm font-semibold text-[#E8ECF4] mb-4 flex items-center gap-2 border-b border-[#1B2030] pb-3 shrink-0">
              <FileText className="h-4 w-4 text-cyan-400" />
              Filing Inspector
            </h3>

            {selectedFiling ? (
              <div className="flex-1 flex flex-col overflow-hidden space-y-4">
                <div className="space-y-2.5">
                  <div>
                    <h4 className="text-xs text-[#8892A6] font-medium uppercase tracking-wider">Company</h4>
                    <p className="text-sm font-bold text-[#E8ECF4]">{selectedFiling.companyName}</p>
                    <span className="text-[10px] font-mono text-cyan-400 px-1.5 py-0.5 rounded bg-cyan-400/10">{selectedFiling.ticker}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div><span className="text-[#8892A6] block">CIK</span><strong className="text-[#E8ECF4] font-mono">{selectedFiling.cik}</strong></div>
                    <div><span className="text-[#8892A6] block">SIC Code</span><strong className="text-[#E8ECF4] font-mono">{selectedFiling.sic}</strong></div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div><span className="text-[#8892A6] block">Filing Date</span><strong className="text-[#E8ECF4] font-mono">{selectedFiling.fileDate}</strong></div>
                    <div><span className="text-[#8892A6] block">Filing Form</span><strong className="text-[#E8ECF4] font-mono">{selectedFiling.form}</strong></div>
                  </div>
                  {selectedFiling.items?.length > 0 && (
                    <div>
                      <span className="text-xs text-[#8892A6] block mb-1">Disclosed Items</span>
                      <div className="flex flex-wrap gap-1">
                        {selectedFiling.items.map((it: string) => (
                          <span key={it} className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold ${it === "3.01" ? "bg-rose-500/20 text-rose-300 border border-rose-500/30" : "bg-[#1B2030] text-[#8892A6]"}`}>
                            Item {it}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <span className="text-xs text-[#8892A6] block">Business Location</span>
                    <strong className="text-xs text-[#E8ECF4]">{selectedFiling.location}</strong>
                  </div>
                </div>

                {/* Contact intelligence */}
                <div className="border border-[#1B2030] bg-[#070a10] p-4 rounded-lg space-y-3">
                  <div className="flex items-center justify-between border-b border-[#1B2030] pb-2">
                    <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">Contact Intelligence</span>
                    {loadingContact && <span className="text-[9px] text-cyan-400 flex items-center gap-1"><RefreshCw className="h-2.5 w-2.5 animate-spin" />Analyzing...</span>}
                  </div>
                  {contactInfo ? (
                    <div className="space-y-3.5 text-xs">
                      <div className="space-y-1">
                        <div className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider">CFO / Signatory</div>
                        <div className="font-bold text-[#E8ECF4]">{contactInfo.cfoName}</div>
                        <div className="flex flex-col gap-1 text-cyan-400 mt-1.5 font-medium">
                          {contactInfo.cfoPhone !== "Not Disclosed" && <a href={`tel:${contactInfo.cfoPhone}`} className="hover:underline flex items-center gap-1">📞 {contactInfo.cfoPhone}</a>}
                          {contactInfo.cfoEmail !== "Not Disclosed" && <a href={`mailto:${contactInfo.cfoEmail}`} className="hover:underline flex items-center gap-1">✉️ {contactInfo.cfoEmail}</a>}
                        </div>
                      </div>
                      <div className="space-y-1 pt-2.5 border-t border-[#1B2030]/60">
                        <div className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider">Legal Representation</div>
                        <div className="font-bold text-[#E8ECF4]">{contactInfo.lawFirm}</div>
                        {contactInfo.attorneyName !== "Not Disclosed" && <div className="text-[#8892A6] text-[11px] mt-0.5">Attorney: <span className="text-[#E8ECF4] font-medium">{contactInfo.attorneyName}</span></div>}
                      </div>
                      {contactInfo.accountingFirm && contactInfo.accountingFirm !== "Not Disclosed" && (
                        <div className="space-y-1 pt-2.5 border-t border-[#1B2030]/60">
                          <div className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider">Accounting / Auditor</div>
                          <div className="font-bold text-[#E8ECF4]">{contactInfo.accountingFirm}</div>
                        </div>
                      )}
                    </div>
                  ) : loadingContact ? (
                    <div className="text-center py-6 text-xs text-[#8892A6] animate-pulse">Analyzing Form 8-K signatures & headers...</div>
                  ) : (
                    <div className="text-center py-4 text-xs text-[#8892A6]">No contact details loaded.</div>
                  )}
                </div>

                {/* Links */}
                <div className="border border-[#1B2030] bg-[#070a10] p-4 rounded-lg flex flex-col justify-center items-center text-center text-xs space-y-3">
                  <AlertCircle className="h-8 w-8 text-cyan-400" />
                  <div>
                    <p className="font-semibold text-[#E8ECF4]">Filing Details Available</p>
                    <p className="text-[10px] text-[#8892A6] mt-0.5">Explore the official SEC documents.</p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    <a href={selectedFiling.secLandingPage} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 text-[10px] font-bold text-[#070a10] hover:bg-cyan-300 transition-all cursor-pointer">
                      SEC index <ExternalLink className="h-3 w-3" />
                    </a>
                    <a href={selectedFiling.secFullText} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg border border-[#1B2030] bg-[#0F1218] px-3 py-1.5 text-[10px] font-bold text-[#E8ECF4] hover:bg-[#1B2030] transition-all cursor-pointer">
                      Full Document <ExternalLink className="h-3 w-3" />
                    </a>
                    {selectedFiling.ticker !== "N/A" && (
                      <a href={`https://finance.yahoo.com/quote/${selectedFiling.ticker}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg border border-[#1B2030] bg-[#0F1218] px-3 py-1.5 text-[10px] font-bold text-emerald-400 hover:bg-[#1B2030] transition-all cursor-pointer">
                        Yahoo Finance <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center border border-[#1B2030] bg-[#070a10] rounded-lg text-xs text-[#8892A6] p-4 text-center space-y-2">
                <HelpCircle className="h-8 w-8 text-[#8892A6]/50" />
                <div>
                  <p className="font-semibold">No Filing Selected</p>
                  <p className="text-[10px]">Select a row in the table to inspect details and view documents.</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── DELISTED ISSUERS TAB (Form 25 / Form 15 full delistings) ───────────────

function DelistedIssuersTab() {
  const [data, setData] = useState<any[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState("1y");
  const [exchange, setExchange] = useState("all");
  const [selected, setSelected] = useState<any | null>(null);
  const [fromOffset, setFromOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [contactInfo, setContactInfo] = useState<any | null>(null);
  const [loadingContact, setLoadingContact] = useState(false);

  useEffect(() => {
    if (!selected) {
      setContactInfo(null);
      return;
    }
    setContactInfo(null);
    setLoadingContact(true);
    fetch(
      `/api/signals/fallen-angels/contact-info?cik=${selected.cik || ""}&companyName=${encodeURIComponent(selected.companyName)}&ticker=${encodeURIComponent(selected.ticker || "")}`
    )
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setContactInfo(json.data);
      })
      .catch(console.error)
      .finally(() => setLoadingContact(false));
  }, [selected]);

  useEffect(() => {
    setFromOffset(0);
    setData([]);
    setHasMore(true);
    setSelected(null);
  }, [dateRange, exchange, search]);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError("");
    const params = new URLSearchParams({
      dateRange,
      exchange,
      from: fromOffset.toString(),
    });
    if (search.trim()) params.set("search", search.trim());
    fetch(`/api/signals/fallen-angels/delisted-issuers?${params}`)
      .then((r) => r.json())
      .then((json) => {
        if (!active) return;
        if (json.success) {
          const newData = json.data || [];
          setTotalCount(json.total || 0);
          setData((prev) =>
            fromOffset === 0 ? newData : [...prev, ...newData]
          );
          setHasMore(newData.length > 0 && fromOffset + newData.length < (json.total || 0));
        } else setError(json.error || "Failed to load");
      })
      .catch(() => {
        if (active) setError("Error fetching data. Try again.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [dateRange, exchange, search, fromOffset, refreshTrigger]);

  const formBadgeColor = (form: string) => {
    if (form.startsWith("25")) return "bg-rose-500/10 text-rose-400";
    if (form.startsWith("15")) return "bg-violet-500/10 text-violet-400";
    return "bg-[#1B2030] text-[#8892A6]";
  };

  return (
    <div>
      {/* Control Panel */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-[#1B2030] bg-[#0F1218] p-5 md:grid-cols-4"
      >
        {/* Search */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8892A6]">
            Search Ticker/Company
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. MULN, Triller..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setSelected(null);
              }}
              className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] pl-9 pr-3 py-2 text-xs text-[#E8ECF4] placeholder-[#8892A6]/40 outline-none focus:border-cyan-400/40"
            />
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8892A6]/40" />
          </div>
        </div>

        {/* Exchange */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8892A6]">
            Exchange
          </label>
          <select
            value={exchange}
            onChange={(e) => {
              setExchange(e.target.value);
              setSelected(null);
            }}
            className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] px-3 py-2 text-xs text-[#E8ECF4] outline-none focus:border-cyan-400/40"
          >
            <option value="all">All Exchanges</option>
            <option value="Nasdaq">NASDAQ</option>
            <option value="NYSE">NYSE</option>
            <option value="OTC">OTC / Pink Sheets</option>
          </select>
        </div>

        {/* Time Horizon */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8892A6]">
            Time Horizon
          </label>
          <select
            value={dateRange}
            onChange={(e) => {
              setDateRange(e.target.value);
              setSelected(null);
            }}
            className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] px-3 py-2 text-xs text-[#E8ECF4] outline-none focus:border-cyan-400/40"
          >
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
            <option value="2y">Last 2 Years</option>
          </select>
        </div>

        {/* Refresh */}
        <div className="flex items-end">
          <button
            onClick={() => setRefreshTrigger((p) => p + 1)}
            className="flex items-center gap-2 rounded-lg border border-[#1B2030] bg-[#070a10] px-4 py-2 text-xs font-bold text-[#8892A6] hover:text-cyan-400 hover:border-cyan-400/40 transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
        </div>
      </motion.div>

      {/* Stats Banner */}
      {data.length > 0 && !isLoading && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 rounded-xl border border-[#1B2030] bg-[#0F1218] p-4 grid grid-cols-3 gap-4 text-center"
        >
          <div>
            <div className="text-xl font-bold text-rose-400">{totalCount.toLocaleString() || data.length}</div>
            <div className="text-[10px] text-[#8892A6] uppercase tracking-wider mt-0.5">
              Total Delisted Filings (EDGAR)
            </div>
          </div>
          <div>
            <div className="text-xl font-bold text-violet-400">
              {data.filter((d) => d.form.startsWith("15")).length}
            </div>
            <div className="text-[10px] text-[#8892A6] uppercase tracking-wider mt-0.5">
              Voluntary (Form 15 Loaded)
            </div>
          </div>
          <div>
            <div className="text-xl font-bold text-cyan-400">
              {data.filter((d) => d.form.startsWith("25")).length}
            </div>
            <div className="text-[10px] text-[#8892A6] uppercase tracking-wider mt-0.5">
              Exchange-Initiated (Form 25 Loaded)
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Grid */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.1 } },
        }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-3"
      >
        {/* Table */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div
            variants={item}
            className="rounded-xl border border-[#1B2030] bg-[#0F1218] overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#1B2030] bg-[#070a10]/50 text-[#8892A6] font-semibold uppercase tracking-wider">
                    <th className="px-5 py-3.5">Delist Date</th>
                    <th className="px-5 py-3.5">Company / Ticker</th>
                    <th className="px-5 py-3.5">Form</th>
                    <th className="px-5 py-3.5">Type</th>
                    <th className="px-5 py-3.5">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B2030]/40">
                  {isLoading && data.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-12 text-center text-[#8892A6]"
                      >
                        <div className="flex items-center justify-center gap-2">
                          <RefreshCw className="h-4 w-4 animate-spin text-cyan-400" />
                          Querying SEC EDGAR for delisted issuers...
                        </div>
                      </td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-10 text-center text-rose-400 text-xs"
                      >
                        {error}
                      </td>
                    </tr>
                  ) : data.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-12 text-center text-[#8892A6]"
                      >
                        No delisted issuers found matching your criteria.
                      </td>
                    </tr>
                  ) : (
                    data.map((entry) => {
                      const isSelected = selected?.id === entry.id;
                      return (
                        <tr
                          key={entry.id}
                          onClick={() => setSelected(entry)}
                          className={`cursor-pointer transition-all hover:bg-[#1B2030]/20 ${
                            isSelected
                              ? "bg-cyan-400/5 font-semibold text-cyan-400"
                              : ""
                          }`}
                        >
                          <td className="px-5 py-3 text-[#8892A6] font-mono">
                            {entry.delistDate}
                          </td>
                          <td className="px-5 py-3">
                            <div className="font-semibold text-[#E8ECF4]">
                              {entry.companyName}
                            </div>
                            <div className="text-[10px] text-cyan-400/70 font-mono mt-0.5">
                              {entry.ticker}
                            </div>
                          </td>
                          <td className="px-5 py-3">
                            <span
                              className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold font-mono ${formBadgeColor(
                                entry.form
                              )}`}
                            >
                              {entry.form}
                            </span>
                          </td>
                          <td className="px-5 py-3">
                            <span
                              className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                                entry.form.startsWith("25")
                                  ? "bg-rose-500/10 text-rose-400"
                                  : "bg-violet-500/10 text-violet-400"
                              }`}
                            >
                              {entry.eventType}
                            </span>
                          </td>
                          <td className="px-5 py-3 text-[#8892A6] text-[11px]">
                            {entry.location}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            {hasMore && data.length > 0 && (
              <div className="border-t border-[#1B2030] p-4 flex justify-center bg-[#070a10]/20">
                <button
                  onClick={() => setFromOffset((prev) => prev + 100)}
                  disabled={isLoading}
                  className="flex items-center gap-2 rounded-lg border border-[#1B2030] bg-[#0F1218] px-6 py-2.5 text-xs font-bold text-cyan-400 hover:bg-[#1B2030] hover:text-[#E8ECF4] transition-all disabled:opacity-50"
                >
                  {isLoading && (
                    <RefreshCw className="h-3 w-3 animate-spin" />
                  )}
                  {isLoading
                    ? "Loading Next 100 Filings..."
                    : "Load More Filings"}
                </button>
              </div>
            )}
          </motion.div>
        </div>

        {/* Detail Panel */}
        <div className="space-y-6">
          <motion.div
            variants={item}
            className="rounded-xl border border-[#1B2030] bg-[#0F1218] p-6 min-h-[600px] flex flex-col overflow-y-auto max-h-[750px]"
          >
            <h3 className="text-sm font-semibold text-[#E8ECF4] mb-4 flex items-center gap-2 border-b border-[#1B2030] pb-3 shrink-0">
              <XCircle className="h-4 w-4 text-rose-400" />
              Delisted Issuer Detail
            </h3>

            {selected ? (
              <div className="flex-1 flex flex-col overflow-hidden space-y-4">
                <div className="space-y-2.5">
                  <div>
                    <h4 className="text-xs text-[#8892A6] font-medium uppercase tracking-wider">
                      Company
                    </h4>
                    <p className="text-sm font-bold text-[#E8ECF4]">
                      {selected.companyName}
                    </p>
                    <span className="text-[10px] font-mono text-cyan-400 px-1.5 py-0.5 rounded bg-cyan-400/10">
                      {selected.ticker}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[#8892A6] block">CIK</span>
                      <strong className="text-[#E8ECF4] font-mono">
                        {selected.cik}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#8892A6] block">Form Filed</span>
                      <strong className="text-[#E8ECF4] font-mono">
                        {selected.form}
                      </strong>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[#8892A6] block">Delist Date</span>
                      <strong className="text-[#E8ECF4] font-mono">
                        {selected.delistDate}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#8892A6] block">Exchange</span>
                      <strong className="text-amber-400 font-mono">
                        {selected.exchange}
                      </strong>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-[#8892A6] block">
                      Event Type
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-bold mt-1 ${
                        selected.form.startsWith("25")
                          ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                          : "bg-violet-500/15 text-violet-400 border border-violet-500/30"
                      }`}
                    >
                      {selected.eventType}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#8892A6] block">
                      Location
                    </span>
                    <strong className="text-xs text-[#E8ECF4]">
                      {selected.location}
                    </strong>
                  </div>
                </div>

                {/* Contact Intelligence */}
                <div className="border border-[#1B2030] bg-[#070a10] p-4 rounded-lg space-y-3">
                  <div className="flex items-center justify-between border-b border-[#1B2030] pb-2">
                    <span className="text-[9px] text-cyan-400 font-semibold uppercase tracking-wider">
                      Professional Advisors
                    </span>
                    {loadingContact && (
                      <span className="text-[9px] text-cyan-400 flex items-center gap-1">
                        <RefreshCw className="h-2.5 w-2.5 animate-spin" />
                        Loading...
                      </span>
                    )}
                  </div>

                  {contactInfo ? (
                    <div className="space-y-3.5 text-xs">
                      {/* CFO / Signatory */}
                      <div className="space-y-1">
                        <div className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider">
                          CFO / Signatory
                        </div>
                        <div className="font-bold text-[#E8ECF4]">
                          {contactInfo.cfoName}
                        </div>
                        <div className="flex flex-col gap-1 text-cyan-400 mt-1.5 font-medium">
                          {contactInfo.cfoPhone !== "Not Disclosed" && (
                            <a
                              href={`tel:${contactInfo.cfoPhone}`}
                              className="hover:underline flex items-center gap-1"
                            >
                              📞 {contactInfo.cfoPhone}
                            </a>
                          )}
                          {contactInfo.cfoEmail !== "Not Disclosed" && (
                            <a
                              href={`mailto:${contactInfo.cfoEmail}`}
                              className="hover:underline flex items-center gap-1"
                            >
                              ✉️ {contactInfo.cfoEmail}
                            </a>
                          )}
                        </div>
                      </div>
                      {/* Legal */}
                      <div className="space-y-1 pt-2.5 border-t border-[#1B2030]/60">
                        <div className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider">
                          Legal Representation
                        </div>
                        <div className="font-bold text-[#E8ECF4]">
                          {contactInfo.lawFirm}
                        </div>
                        {contactInfo.attorneyName !== "Not Disclosed" && (
                          <div className="text-[#8892A6] text-[11px] mt-0.5">
                            Attorney:{" "}
                            <span className="text-[#E8ECF4] font-medium">
                              {contactInfo.attorneyName}
                            </span>
                          </div>
                        )}
                      </div>
                      {/* Accounting */}
                      {contactInfo.accountingFirm &&
                        contactInfo.accountingFirm !== "Not Disclosed" && (
                          <div className="space-y-1 pt-2.5 border-t border-[#1B2030]/60">
                            <div className="text-[9px] text-[#8892A6] font-semibold uppercase tracking-wider">
                              Accounting / Auditor
                            </div>
                            <div className="font-bold text-[#E8ECF4]">
                              {contactInfo.accountingFirm}
                            </div>
                          </div>
                        )}
                    </div>
                  ) : loadingContact ? (
                    <div className="text-center py-6 text-xs text-[#8892A6] animate-pulse">
                      Analyzing filing signatures & headers...
                    </div>
                  ) : (
                    <div className="text-center py-4 text-xs text-[#8892A6]">
                      No contact details loaded.
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="border border-[#1B2030] bg-[#070a10] p-4 rounded-lg flex flex-col justify-center items-center text-center text-xs space-y-3">
                  <AlertCircle className="h-8 w-8 text-rose-400" />
                  <div>
                    <p className="font-semibold text-[#E8ECF4]">
                      Filing Details Available
                    </p>
                    <p className="text-[10px] text-[#8892A6] mt-0.5">
                      Explore the official SEC deregistration documents.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    <a
                      href={selected.secLandingPage}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 text-[10px] font-bold text-[#070a10] hover:bg-cyan-300 transition-all cursor-pointer"
                    >
                      SEC Index <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={selected.secFullText}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 rounded-lg border border-[#1B2030] bg-[#0F1218] px-3 py-1.5 text-[10px] font-bold text-[#E8ECF4] hover:bg-[#1B2030] transition-all cursor-pointer"
                    >
                      Full Document <ExternalLink className="h-3 w-3" />
                    </a>
                    {selected.ticker !== "N/A" && (
                      <a
                        href={`https://finance.yahoo.com/quote/${selected.ticker}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 rounded-lg border border-[#1B2030] bg-[#0F1218] px-3 py-1.5 text-[10px] font-bold text-emerald-400 hover:bg-[#1B2030] transition-all cursor-pointer"
                      >
                        Yahoo Finance <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center border border-[#1B2030] bg-[#070a10] rounded-lg text-xs text-[#8892A6] p-4 text-center space-y-2">
                <XCircle className="h-8 w-8 text-[#8892A6]/50" />
                <div>
                  <p className="font-semibold">No Issuer Selected</p>
                  <p className="text-[10px]">
                    Select a row to see deregistration details and filing
                    documents.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── MAIN PAGE ──────────────────────────────────────────────────────────────

type MainTab = "warnings" | "delisted" | "delistedIssuers";

export default function FallenAngelsPage() {
  const [mainTab, setMainTab] = useState<MainTab>("warnings");

  return (
    <div className="p-8 text-[#E8ECF4]">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#E8ECF4] flex items-center gap-2">
            <TrendingDown className="h-6 w-6 text-rose-400" />
            Fallen Angels &amp; SPACs
          </h1>
          <p className="mt-1 text-sm text-[#8892A6]">
            Real-time Nasdaq delist notices, de-registrations, failing SPACs, OTC survivors, and fully delisted issuers.
          </p>
        </div>
      </div>

      {/* Top-level Tab Bar */}
      <div className="mb-6 flex items-center gap-1 rounded-xl border border-[#1B2030] bg-[#0F1218] p-1.5 w-fit flex-wrap">
        <button
          onClick={() => setMainTab("warnings")}
          className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold transition-all ${
            mainTab === "warnings"
              ? "bg-rose-500/20 text-rose-400 shadow-sm border border-rose-500/30"
              : "text-[#8892A6] hover:text-[#E8ECF4] hover:bg-[#1B2030]/50"
          }`}
        >
          <ShieldAlert className="h-3.5 w-3.5" />
          Delist Warnings &amp; SPACs
        </button>
        <button
          onClick={() => setMainTab("delisted")}
          className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold transition-all ${
            mainTab === "delisted"
              ? "bg-amber-500/20 text-amber-400 shadow-sm border border-amber-500/30"
              : "text-[#8892A6] hover:text-[#E8ECF4] hover:bg-[#1B2030]/50"
          }`}
        >
          <DollarSign className="h-3.5 w-3.5" />
          Delisted
          <span className="rounded-full bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-400">
            LIVE
          </span>
        </button>
        <button
          onClick={() => setMainTab("delistedIssuers")}
          className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold transition-all ${
            mainTab === "delistedIssuers"
              ? "bg-violet-500/20 text-violet-400 shadow-sm border border-violet-500/30"
              : "text-[#8892A6] hover:text-[#E8ECF4] hover:bg-[#1B2030]/50"
          }`}
        >
          <XCircle className="h-3.5 w-3.5" />
          Delisted Issuers
        </button>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {mainTab === "warnings" ? (
          <motion.div
            key="warnings"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <DelistWarningsTab />
          </motion.div>
        ) : mainTab === "delisted" ? (
          <motion.div
            key="delisted"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <motion.div initial="hidden" animate="show" variants={container}>
              <DelistedAboveDollarTab />
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="delistedIssuers"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <DelistedIssuersTab />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
