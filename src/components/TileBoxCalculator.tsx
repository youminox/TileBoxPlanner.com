"use client";

import { useEffect, useMemo, useState } from "react";
import {
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { triggerOpenChat } from "@/lib/chat-constants";

type UnitMode = "imperial" | "metric";

interface Zone {
  id: number;
  label: string;
  length: number;
  width: number;
}

interface ProductInput {
  name: string;
  inputMode: "coverage" | "tileCount";
  boxCoverage: number; // sq ft or m2 depending on unitMode
  tileLengthIn: number;
  tileWidthIn: number;
  piecesPerBox: number;
  pricePerBox: number;
  wasteOverride: number | null;
}

const WASTE_PRESETS = [
  { pct: 10, label: "10% Straight", desc: "Square grid, simple walls" },
  { pct: 12, label: "12% Brick / 1/3", desc: "Offset subway or 12×24" },
  { pct: 15, label: "15% Diagonal", desc: "45° lay or tight bathrooms" },
  { pct: 20, label: "20% Herringbone", desc: "Complex niches & angles" },
];

function computeProductMath(
  netArea: number,
  globalWastePct: number,
  atticBox: boolean,
  unitMode: UnitMode,
  p: ProductInput
) {
  const wastePct = p.wasteOverride !== null ? p.wasteOverride : globalWastePct;
  const grossArea = netArea * (1 + wastePct / 100);

  let effectiveBoxCoverage = p.boxCoverage;
  if (p.inputMode === "tileCount") {
    const singleTileSqFt = (Math.max(0.5, p.tileLengthIn) * Math.max(0.5, p.tileWidthIn)) / 144;
    const totalSqFt = singleTileSqFt * Math.max(1, p.piecesPerBox);
    effectiveBoxCoverage = unitMode === "imperial" ? totalSqFt : totalSqFt * 0.092903;
  }
  effectiveBoxCoverage = Math.max(0.1, effectiveBoxCoverage);

  const exactBoxes = grossArea / effectiveBoxCoverage;
  const fullBoxes = Math.ceil(exactBoxes) + (atticBox ? 1 : 0);
  const purchasedCoverage = fullBoxes * effectiveBoxCoverage;
  const leftoverCoverage = Math.max(0, purchasedCoverage - netArea);
  const totalCost = fullBoxes * Math.max(0, p.pricePerBox);
  const listedPerUnit = p.pricePerBox / effectiveBoxCoverage;
  const trueCostPerNetUnit = netArea > 0 ? totalCost / netArea : 0;
  const roundingPenaltyCost = Math.max(0, (fullBoxes - exactBoxes) * p.pricePerBox);

  return {
    wastePct,
    grossArea,
    effectiveBoxCoverage,
    exactBoxes,
    fullBoxes,
    purchasedCoverage,
    leftoverCoverage,
    totalCost,
    listedPerUnit,
    trueCostPerNetUnit,
    roundingPenaltyCost,
  };
}

export default function TileBoxCalculator() {
  const [unitMode, setUnitMode] = useState<UnitMode>("imperial");
  const [zones, setZones] = useState<Zone[]>([
    { id: 1, label: "Main Floor / Wall", length: 12, width: 10 },
  ]);
  const [deductionArea, setDeductionArea] = useState<number>(0);
  const [wastePct, setWastePct] = useState<number>(12);
  const [atticBox, setAtticBox] = useState<boolean>(false);
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  const [productA, setProductA] = useState<ProductInput>({
    name: "Product A · 12×24\" Porcelain",
    inputMode: "coverage",
    boxCoverage: 15.36,
    tileLengthIn: 12,
    tileWidthIn: 24,
    piecesPerBox: 8,
    pricePerBox: 52.0,
    wasteOverride: null,
  });

  const [productB, setProductB] = useState<ProductInput>({
    name: "Product B · 8×8\" Ceramic Box",
    inputMode: "coverage",
    boxCoverage: 10.76,
    tileLengthIn: 8,
    tileWidthIn: 8,
    piecesPerBox: 24,
    pricePerBox: 35.5,
    wasteOverride: null,
  });

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const unitLabel = unitMode === "imperial" ? "sq ft" : "m²";
  const dimLabel = unitMode === "imperial" ? "ft" : "m";

  const netArea = useMemo(() => {
    const raw = zones.reduce((sum, z) => sum + Math.max(0, z.length) * Math.max(0, z.width), 0);
    return Math.max(1, Number((raw - Math.max(0, deductionArea)).toFixed(2)));
  }, [zones, deductionArea]);

  const resA = useMemo(
    () => computeProductMath(netArea, wastePct, atticBox, unitMode, productA),
    [netArea, wastePct, atticBox, unitMode, productA]
  );

  const resB = useMemo(
    () => computeProductMath(netArea, wastePct, atticBox, unitMode, productB),
    [netArea, wastePct, atticBox, unitMode, productB]
  );

  const savings = Math.abs(resA.totalCost - resB.totalCost);
  const winner =
    Math.abs(resA.totalCost - resB.totalCost) < 0.01
      ? "Tie"
      : resA.totalCost < resB.totalCost
        ? productA.name
        : productB.name;

  const boxRoundingTrap =
    (resA.listedPerUnit < resB.listedPerUnit && resA.totalCost > resB.totalCost) ||
    (resB.listedPerUnit < resA.listedPerUnit && resB.totalCost > resA.totalCost);

  const estimatedLevelingClips = Math.ceil((netArea / (unitMode === "imperial" ? 2 : 0.186)) * 4);

  const addZone = () => {
    setZones((prev) => [
      ...prev,
      { id: Date.now(), label: `Zone ${prev.length + 1} (Alcove / Wall)`, length: 5, width: 4 },
    ]);
  };

  const updateZone = (id: number, field: "label" | "length" | "width", val: string | number) => {
    setZones((prev) => prev.map((z) => (z.id === id ? { ...z, [field]: val } : z)));
  };

  const removeZone = (id: number) => {
    if (zones.length <= 1) return;
    setZones((prev) => prev.filter((z) => z.id !== id));
  };

  const switchUnit = (next: UnitMode) => {
    if (next === unitMode) return;
    const dimFactor = next === "metric" ? 0.3048 : 3.28084;
    const areaFactor = next === "metric" ? 0.092903 : 10.7639;
    setZones((prev) =>
      prev.map((z) => ({
        ...z,
        length: Number((z.length * dimFactor).toFixed(2)),
        width: Number((z.width * dimFactor).toFixed(2)),
      }))
    );
    setDeductionArea((d) => Number((d * areaFactor).toFixed(2)));
    setProductA((p) => ({ ...p, boxCoverage: Number((p.boxCoverage * areaFactor).toFixed(2)) }));
    setProductB((p) => ({ ...p, boxCoverage: Number((p.boxCoverage * areaFactor).toFixed(2)) }));
    setUnitMode(next);
  };

  return (
    <section
      id="calculator"
      className="rounded-3xl border border-[#dfd5c7] bg-white p-5 shadow-lg sm:p-8"
      aria-label="Tile Box Calculator and Two-Product Cost Comparison"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#efe9df] pb-5">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#fdf1ec] px-3 py-1 text-xs font-bold tracking-wide text-[#b84a27]">
            Interactive Full-Box Estimator &amp; A/B Cost Comparator
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#16181a] sm:text-3xl">
            Convert Floor or Wall Dimensions into Full Tile Boxes
          </h2>
        </div>

        <div className="flex items-center gap-1 rounded-xl border border-[#e5dfd6] bg-[#f8f6f2] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => switchUnit("imperial")}
            className={`rounded-lg px-3 py-1.5 cursor-pointer ${
              unitMode === "imperial" ? "bg-[#1e293b] text-white" : "text-[#525860]"
            }`}
          >
            Imperial (ft / sq ft)
          </button>
          <button
            type="button"
            onClick={() => switchUnit("metric")}
            className={`rounded-lg px-3 py-1.5 cursor-pointer ${
              unitMode === "metric" ? "bg-[#1e293b] text-white" : "text-[#525860]"
            }`}
          >
            Metric (m / m²)
          </button>
        </div>
      </div>

      {/* Step 1: Room Dimensions & Cut-Waste Margin */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#1e293b]">
              1. Room / Wall Surface Dimensions
            </h3>
            <button
              type="button"
              onClick={addZone}
              className="rounded-lg border border-[#d6cfc4] px-2.5 py-1 text-xs font-semibold text-[#1e293b] hover:border-[#b84a27] hover:text-[#b84a27] cursor-pointer"
            >
              + Add Wall / Alcove
            </button>
          </div>

          <div className="space-y-2.5">
            {zones.map((z) => (
              <div
                key={z.id}
                className="grid grid-cols-12 items-end gap-2 rounded-xl border border-[#efe9df] bg-[#faf8f4] p-3"
              >
                <div className="col-span-12 sm:col-span-5">
                  <label className="block text-[11px] font-semibold text-[#525860]">Section Label</label>
                  <input
                    type="text"
                    value={z.label}
                    onChange={(e) => updateZone(z.id, "label", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#d6cfc4] bg-white px-2.5 py-1.5 text-sm"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-[#525860]">
                    Length ({dimLabel})
                  </label>
                  <input
                    type="number"
                    min="0.5"
                    step="0.25"
                    value={z.length}
                    onChange={(e) => updateZone(z.id, "length", Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded-lg border border-[#d6cfc4] bg-white px-2.5 py-1.5 text-sm font-semibold"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-[#525860]">
                    Width / Height ({dimLabel})
                  </label>
                  <input
                    type="number"
                    min="0.5"
                    step="0.25"
                    value={z.width}
                    onChange={(e) => updateZone(z.id, "width", Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded-lg border border-[#d6cfc4] bg-white px-2.5 py-1.5 text-sm font-semibold"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  {zones.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeZone(z.id)}
                      className="rounded-md px-2 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50 cursor-pointer"
                      aria-label="Remove section"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#efe9df] bg-[#faf8f4] px-4 py-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold text-[#525860]">
                Deduct Openings / Vanity ({unitLabel}):
              </label>
              <input
                type="number"
                min="0"
                step="1"
                value={deductionArea}
                onChange={(e) => setDeductionArea(Math.max(0, Number(e.target.value) || 0))}
                className="w-24 rounded-lg border border-[#d6cfc4] bg-white px-2.5 py-1 text-sm font-semibold"
              />
            </div>
            <div className="text-sm font-bold text-[#1e293b]">
              Net Tiled Area:{" "}
              <span className="text-[#b84a27]">
                {netArea.toFixed(2)} {unitLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Waste Margin Selector */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#1e293b]">
            2. Choose Cut &amp; Breakage Margin
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {WASTE_PRESETS.map((preset) => (
              <button
                key={preset.pct}
                type="button"
                onClick={() => setWastePct(preset.pct)}
                className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                  wastePct === preset.pct
                    ? "border-[#b84a27] bg-[#fdf1ec] ring-1 ring-[#b84a27]"
                    : "border-[#e5dfd6] bg-[#faf8f4] hover:border-[#b84a27]/50"
                }`}
              >
                <div className="text-xs font-bold text-[#16181a]">{preset.label}</div>
                <div className="text-[11px] text-[#525860]">{preset.desc}</div>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-[#efe9df] bg-[#faf8f4] p-3.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Custom Cut-Waste Allowance</span>
              <span className="text-[#b84a27] font-bold">{wastePct}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={wastePct}
              onChange={(e) => setWastePct(Number(e.target.value))}
              className="mt-2 w-full accent-[#b84a27]"
            />
            <label className="mt-2.5 flex items-center gap-2 text-xs text-[#3f454d] cursor-pointer">
              <input
                type="checkbox"
                checked={atticBox}
                onChange={(e) => setAtticBox(e.target.checked)}
                className="accent-[#b84a27]"
              />
              Add <strong>+1 extra attic-stock box</strong> (recommended for future dye-lot repairs)
            </label>
          </div>
        </div>
      </div>

      {/* Step 2: Side-by-Side Two-Product Box Comparison */}
      <div className="mt-8 border-t border-[#efe9df] pt-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#1e293b]">
          3. Compare Two Tile Products Sold in Different Box Presentations
        </h3>

        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {[
            { state: productA, setState: setProductA, res: resA, tag: "Option A" },
            { state: productB, setState: setProductB, res: resB, tag: "Option B" },
          ].map(({ state, setState, res, tag }) => {
            const isWinner = winner === state.name;
            return (
              <div
                key={tag}
                className={`rounded-2xl border p-5 transition-all ${
                  isWinner
                    ? "border-emerald-600/60 bg-emerald-50/40 ring-1 ring-emerald-600/30"
                    : "border-[#dfd5c7] bg-[#faf8f4]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={state.name}
                    onChange={(e) => setState({ ...state, name: e.target.value })}
                    className="w-full rounded-lg border border-transparent bg-transparent font-display text-lg font-bold text-[#16181a] focus:border-[#d6cfc4] focus:bg-white focus:px-2"
                  />
                  {isWinner && (
                    <span className="shrink-0 rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      Lowest Total
                    </span>
                  )}
                </div>

                <div className="mt-3 flex gap-1.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setState({ ...state, inputMode: "coverage" })}
                    className={`rounded-md px-2.5 py-1 cursor-pointer ${
                      state.inputMode === "coverage"
                        ? "bg-[#1e293b] text-white"
                        : "border border-[#d6cfc4] bg-white text-[#525860]"
                    }`}
                  >
                    Coverage / Box ({unitLabel})
                  </button>
                  <button
                    type="button"
                    onClick={() => setState({ ...state, inputMode: "tileCount" })}
                    className={`rounded-md px-2.5 py-1 cursor-pointer ${
                      state.inputMode === "tileCount"
                        ? "bg-[#1e293b] text-white"
                        : "border border-[#d6cfc4] bg-white text-[#525860]"
                    }`}
                  >
                    Tile Size × Pcs/Box
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  {state.inputMode === "coverage" ? (
                    <div>
                      <label className="block text-[11px] font-semibold text-[#525860]">
                        Coverage per Box ({unitLabel})
                      </label>
                      <input
                        type="number"
                        min="0.5"
                        step="0.1"
                        value={state.boxCoverage}
                        onChange={(e) =>
                          setState({ ...state, boxCoverage: Math.max(0.1, Number(e.target.value) || 0.1) })
                        }
                        className="mt-1 w-full rounded-lg border border-[#d6cfc4] bg-white px-3 py-1.5 text-sm font-semibold"
                      />
                    </div>
                  ) : (
                    <div className="col-span-2 grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#525860]">Tile L (in)</label>
                        <input
                          type="number"
                          min="1"
                          step="0.5"
                          value={state.tileLengthIn}
                          onChange={(e) =>
                            setState({ ...state, tileLengthIn: Number(e.target.value) || 1 })
                          }
                          className="mt-1 w-full rounded-lg border border-[#d6cfc4] bg-white px-2 py-1.5 text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#525860]">Tile W (in)</label>
                        <input
                          type="number"
                          min="1"
                          step="0.5"
                          value={state.tileWidthIn}
                          onChange={(e) =>
                            setState({ ...state, tileWidthIn: Number(e.target.value) || 1 })
                          }
                          className="mt-1 w-full rounded-lg border border-[#d6cfc4] bg-white px-2 py-1.5 text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#525860]">Pcs / Box</label>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          value={state.piecesPerBox}
                          onChange={(e) =>
                            setState({ ...state, piecesPerBox: Number(e.target.value) || 1 })
                          }
                          className="mt-1 w-full rounded-lg border border-[#d6cfc4] bg-white px-2 py-1.5 text-sm font-semibold"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-semibold text-[#525860]">
                      Price per Box ($)
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={state.pricePerBox}
                      onChange={(e) =>
                        setState({ ...state, pricePerBox: Math.max(0, Number(e.target.value) || 0) })
                      }
                      className="mt-1 w-full rounded-lg border border-[#d6cfc4] bg-white px-3 py-1.5 text-sm font-semibold"
                    />
                  </div>
                </div>

                {/* Live Box Output */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-white p-3.5 border border-[#e5dfd6]">
                  <div>
                    <div className="text-[11px] font-medium text-[#525860]">Full Boxes to Buy</div>
                    <div className="font-display text-2xl font-bold text-[#16181a]">
                      {res.fullBoxes} <span className="text-xs font-normal text-[#525860]">boxes</span>
                    </div>
                    <div className="text-[11px] text-[#6b7280]">
                      Exact: {res.exactBoxes.toFixed(2)} · {res.effectiveBoxCoverage.toFixed(2)} {unitLabel}/box
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-[#525860]">Total Project Cost</div>
                    <div className="font-display text-2xl font-bold text-[#b84a27]">
                      ${res.totalCost.toFixed(2)}
                    </div>
                    <div className="text-[11px] text-[#6b7280]">
                      Listed ${res.listedPerUnit.toFixed(2)} → Real ${res.trueCostPerNetUnit.toFixed(2)}/{unitLabel}
                    </div>
                  </div>
                  <div className="col-span-2 flex items-center justify-between border-t border-[#f1ece4] pt-2 text-xs text-[#3f454d]">
                    <span>
                      Purchased: <strong>{res.purchasedCoverage.toFixed(1)} {unitLabel}</strong>
                    </span>
                    <span>
                      Spare overage: <strong>{res.leftoverCoverage.toFixed(1)} {unitLabel}</strong>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verdict Banner */}
        <div className="mt-5 rounded-2xl bg-[#1e293b] p-5 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#e07a5f]">
                Side-by-Side Cost Verdict
              </div>
              <p className="mt-1 text-base font-bold sm:text-lg">
                {winner === "Tie"
                  ? `Both tile presentations cost the exact same ($${resA.totalCost.toFixed(2)}) for ${netArea.toFixed(1)} ${unitLabel}.`
                  : `${winner} saves you $${savings.toFixed(2)} to finish this exact ${netArea.toFixed(1)} ${unitLabel} surface.`}
              </p>
              {boxRoundingTrap && (
                <p className="mt-1 text-xs text-amber-200">
                  Box-Rounding Alert: The tile with the lower listed price per {unitLabel} actually costs MORE in
                  full boxes because of its carton coverage rounding up!
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() =>
                triggerOpenChat(
                  `I am tiling ${netArea.toFixed(1)} ${unitLabel} with ${wastePct}% waste. ${productA.name} needs ${resA.fullBoxes} boxes ($${resA.totalCost.toFixed(2)}) vs ${productB.name} needing ${resB.fullBoxes} boxes ($${resB.totalCost.toFixed(2)}). What cutter, leveling clips, and trowel notch should I buy?`
                )
              }
              className="shrink-0 rounded-xl bg-[#b84a27] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#93381b] cursor-pointer"
            >
              Ask AI About This Project →
            </button>
          </div>

          {/* Contextual Tool Estimates for this Surface */}
          <div className="mt-4 grid gap-2.5 border-t border-slate-700 pt-4 sm:grid-cols-3 text-xs">
            <a
              href={buildAmazonSearchUrl("manual porcelain tile cutter 24 inch", region, "cortadora manual azulejos porcelanato")}
              target="_blank"
              rel="nofollow sponsored"
              className="flex items-center justify-between rounded-xl bg-slate-800/80 px-3.5 py-2.5 hover:bg-slate-700 transition-colors"
            >
              <div>
                <div className="font-semibold text-white">Score-and-Snap Cutter</div>
                <div className="text-[11px] text-slate-300">Clean straight cuts · 0 dust</div>
              </div>
              <span className="font-bold text-[#e07a5f]">Amazon →</span>
            </a>
            <a
              href={buildAmazonSearchUrl("tile leveling system clips wedges 1/8 kit", region, "sistema nivelacion azulejos cuñas clips")}
              target="_blank"
              rel="nofollow sponsored"
              className="flex items-center justify-between rounded-xl bg-slate-800/80 px-3.5 py-2.5 hover:bg-slate-700 transition-colors"
            >
              <div>
                <div className="font-semibold text-white">~{estimatedLevelingClips} Leveling Clips</div>
                <div className="text-[11px] text-slate-300">Estimated for {netArea.toFixed(0)} {unitLabel}</div>
              </div>
              <span className="font-bold text-[#e07a5f]">Amazon →</span>
            </a>
            <a
              href={buildAmazonSearchUrl("1/2 x 1/2 stainless notched tile trowel grout float", region, "llana dentada acero inoxidable alicatado")}
              target="_blank"
              rel="nofollow sponsored"
              className="flex items-center justify-between rounded-xl bg-slate-800/80 px-3.5 py-2.5 hover:bg-slate-700 transition-colors"
            >
              <div>
                <div className="font-semibold text-white">Notched Trowel &amp; Float</div>
                <div className="text-[11px] text-slate-300">Proper thinset transfer</div>
              </div>
              <span className="font-bold text-[#e07a5f]">Amazon →</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
