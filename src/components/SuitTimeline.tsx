import React from "react";
import { Suit } from "../types";
import { STARK_SUITS } from "../data";
import { Calendar, Shield, Cpu, ChevronRight, Sparkles } from "lucide-react";

interface SuitTimelineProps {
  selectedSuitId: string;
  onSuitSelect: (suit: Suit) => void;
}

export const SuitTimeline: React.FC<SuitTimelineProps> = ({
  selectedSuitId,
  onSuitSelect,
}) => {
  return (
    <div className="bg-slate-950 border border-cyan-500/30 rounded-xl p-5 text-cyan-400 font-mono h-full flex flex-col shadow-lg shadow-cyan-950/20" id="timeline-root-panel">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-cyan-500/20 pb-3 mb-4 shrink-0">
        <h2 className="text-sm font-bold flex items-center gap-1.5 tracking-wider">
          <Calendar className="w-4 h-4 text-cyan-400" />
          KỶ NGUYÊN TIẾN HÓA CÔNG NGHỆ STARK
        </h2>
        <span className="text-[10px] text-cyan-500 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-500/20">
          6 CỘT MỐC LỊCH SỬ
        </span>
      </div>

      {/* Interactive Suit selection cards arranged in timeline */}
      <div className="flex-grow space-y-3.5 overflow-y-auto max-h-[420px] pr-1.5 scrollbar-thin scrollbar-thumb-cyan-950">
        {STARK_SUITS.map((suit) => {
          const isSelected = suit.id === selectedSuitId;

          return (
            <div
              key={suit.id}
              onClick={() => onSuitSelect(suit)}
              className={`relative p-3 rounded-lg border cursor-pointer transition-all duration-300 flex items-start gap-3 group overflow-hidden ${
                isSelected
                  ? "bg-cyan-950/30 border-cyan-400 shadow-md shadow-cyan-950/40 translate-x-1"
                  : "bg-slate-900/40 border-cyan-500/10 hover:border-cyan-500/40 hover:bg-slate-900/60"
              }`}
            >
              {/* Highlight bar left */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-1 transition-all ${
                  isSelected ? "bg-cyan-400" : "bg-transparent group-hover:bg-cyan-500/30"
                }`}
              />

              {/* Holographic glowing orb on selection */}
              {isSelected && (
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              )}

              {/* Core Badge */}
              <div className="flex flex-col items-center shrink-0">
                <span
                  className={`text-xs font-bold px-2 py-1 rounded font-mono border ${
                    isSelected
                      ? "bg-cyan-500 text-slate-950 border-cyan-300"
                      : "bg-cyan-950/60 text-cyan-400 border-cyan-500/20 group-hover:border-cyan-500/50"
                  }`}
                >
                  {suit.mark}
                </span>
                <span className="text-[9px] text-cyan-500 mt-1 font-bold">{suit.year}</span>
              </div>

              {/* Information description */}
              <div className="flex-grow min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <h3
                    className={`text-xs font-bold truncate transition-colors ${
                      isSelected ? "text-cyan-200" : "text-cyan-400/90 group-hover:text-cyan-300"
                    }`}
                  >
                    {suit.name}
                  </h3>
                  <ChevronRight
                    className={`w-4 h-4 text-cyan-500 shrink-0 transition-transform ${
                      isSelected ? "translate-x-0.5 text-cyan-300" : "group-hover:translate-x-0.5"
                    }`}
                  />
                </div>

                <p className="text-[10px] text-cyan-500 leading-normal line-clamp-2 mb-1">
                  {suit.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-1">
                  <span className="text-[8px] px-1.5 py-0.5 rounded bg-slate-950 text-cyan-500 border border-cyan-500/10">
                    {suit.codename}
                  </span>
                  <span className="text-[8px] px-1.5 py-0.5 rounded bg-slate-950 text-cyan-500 border border-cyan-500/10 truncate max-w-[140px]">
                    {suit.era}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Suit technical details panel */}
      {(() => {
        const selectedSuit = STARK_SUITS.find((s) => s.id === selectedSuitId);
        if (!selectedSuit) return null;

        return (
          <div className="mt-4 pt-4 border-t border-cyan-500/20 bg-cyan-950/10 p-3 rounded-lg border border-cyan-500/10 shrink-0">
            <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              THÔNG SỐ KỸ THUẬT: {selectedSuit.mark}
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1.5 text-[10px]">
              <div>
                <span className="text-cyan-500 block font-semibold">Chất Liệu Khung Giáp:</span>
                <span className="text-cyan-200 block truncate" title={selectedSuit.material}>
                  {selectedSuit.material}
                </span>
              </div>
              <div>
                <span className="text-cyan-500 block font-semibold">Năng Lượng Lõi Core:</span>
                <span className="text-cyan-200 block truncate" title={selectedSuit.powerSource}>
                  {selectedSuit.powerSource}
                </span>
              </div>
              <div className="md:col-span-2 mt-1">
                <span className="text-cyan-500 block font-semibold">Trang Bị Vũ Khí Đặc Trưng:</span>
                <span className="text-cyan-200 block truncate" title={selectedSuit.weapons.join(", ")}>
                  {selectedSuit.weapons.slice(0, 2).join(", ")}
                  {selectedSuit.weapons.length > 2 && " ..."}
                </span>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
