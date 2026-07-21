import React, { useState, useEffect } from "react";
import { Suit, ReactorSystem } from "./types";
import { STARK_SUITS, SYSTEM_ALERTS } from "./data";
import { Suit3DModel } from "./components/Suit3DModel";
import { ArcReactor } from "./components/ArcReactor";
import { JarvisTerminal } from "./components/JarvisTerminal";
import { SuitTimeline } from "./components/SuitTimeline";
import {
  Shield,
  Zap,
  Volume2,
  VolumeX,
  Crosshair,
  Settings,
  HelpCircle,
  Eye,
  Sliders,
  Sparkles,
  Info,
  Clock,
  Radio,
} from "lucide-react";

export default function App() {
  // Application state
  const [selectedSuit, setSelectedSuit] = useState<Suit>(STARK_SUITS[1]); // Default to Mark III
  const [weaponsDeployed, setWeaponsDeployed] = useState(false);
  const [flightMode, setFlightMode] = useState(false);
  const [skin, setSkin] = useState<"default" | "wireframe" | "blueprint" | "hologram">("default");
  const [tickerIndex, setTickerIndex] = useState(0);
  const [isAudioMuted, setIsAudioMuted] = useState(true);

  // Deep scanning modal state
  const [scanModal, setScanModal] = useState<{ isOpen: boolean; partName: string; detail: string }>({
    isOpen: false,
    partName: "",
    detail: "",
  });

  // Reactor power simulator state
  const [reactorSystem, setReactorSystem] = useState<ReactorSystem>({
    repulsors: 20,
    shields: 20,
    thrusters: 20,
    weapons: 20,
    lifeSupport: 20,
    reactorOutput: 100,
    frequency: 240,
    stability: 100,
  });

  // System real-time metrics
  const [currentClock, setCurrentClock] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    // Clock updates
    const clockTimer = setInterval(() => {
      setCurrentClock(new Date().toLocaleTimeString());
    }, 1000);

    // Ticker log rotations
    const tickerTimer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % SYSTEM_ALERTS.length);
    }, 4500);

    return () => {
      clearInterval(clockTimer);
      clearInterval(tickerTimer);
    };
  }, []);

  // Sync reactor stats to suit specs dynamically
  useEffect(() => {
    // If reactor output increases, boost stats slightly
    const scale = reactorSystem.reactorOutput / 100;
    setSelectedSuit((prev) => {
      const baseSuit = STARK_SUITS.find((s) => s.id === prev.id);
      if (!baseSuit) return prev;

      const targetPower = Math.min(100, Math.round(baseSuit.specs.power * scale));
      const targetArmor = Math.min(100, Math.round(baseSuit.specs.armor * (reactorSystem.stability / 100)));
      const targetSpeed = Math.min(100, Math.round(baseSuit.specs.speed * (reactorSystem.thrusters > 0 ? 1.1 : 0.8)));
      const targetWeapons = Math.min(100, Math.round(baseSuit.specs.weapons * (weaponsDeployed ? 1.25 : 1.0)));

      // Avoid updating state if the values are exactly the same
      if (
        prev.specs.power === targetPower &&
        prev.specs.armor === targetArmor &&
        prev.specs.speed === targetSpeed &&
        prev.specs.weapons === targetWeapons
      ) {
        return prev;
      }

      return {
        ...prev,
        specs: {
          power: targetPower,
          armor: targetArmor,
          speed: targetSpeed,
          weapons: targetWeapons,
        },
      };
    });
  }, [reactorSystem, weaponsDeployed, selectedSuit.id]);

  // Command parser from Jarvis terminal suggestions
  const handleSuitCommand = (command: string) => {
    if (command.includes("bay")) {
      setFlightMode(true);
      setWeaponsDeployed(false);
    } else if (command.includes("vũ khí")) {
      setWeaponsDeployed(true);
      setFlightMode(false);
    } else if (command.includes("khởi động giáp")) {
      setFlightMode(false);
      setWeaponsDeployed(false);
      setReactorSystem((prev) => ({ ...prev, reactorOutput: 100, stability: 100 }));
    }
  };

  // Suit click part inspector
  const handlePartsClick = (partName: string, detail: string) => {
    setScanModal({
      isOpen: true,
      partName,
      detail,
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-mono relative overflow-x-hidden select-none" id="main-terminal-body">
      {/* BACKGROUND SCI-FI SCANLINES */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.1)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute inset-0 bg-radial from-transparent via-transparent to-slate-950 pointer-events-none" />

      {/* TOP FUTURISTIC HEADS-UP DISPLAY BAR */}
      <header className="sticky top-0 z-40 bg-slate-950/95 border-b border-cyan-500/30 backdrop-blur-md px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center space-x-3">
          {/* Glowing Arc logo */}
          <div className="w-9 h-9 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.6)]">
            <Zap className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-widest text-cyan-200 flex items-center gap-2">
              STARK INDUSTRIES <span className="text-[10px] bg-cyan-900/50 text-cyan-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-normal border border-cyan-500/20">Armor Hub v42.0</span>
            </h1>
            <p className="text-[9px] text-cyan-500 tracking-wider">HỆ THỐNG TRỰC QUAN HÓA GIÁP PHÁN KÍCH & LỊCH SỬ CÔNG NGHỆ</p>
          </div>
        </div>

        {/* Real-time system monitoring panel */}
        <div className="flex flex-wrap items-center gap-3.5 text-[11px]">
          {/* Reactor Status */}
          <div className="flex items-center space-x-1.5 bg-slate-900 px-2.5 py-1.5 rounded border border-cyan-500/10">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span className="text-cyan-500">MẠNG JARVIS:</span>
            <span className="text-cyan-200 font-bold">KẾT NỐI</span>
          </div>

          {/* Clock */}
          <div className="flex items-center space-x-1.5 bg-slate-900 px-2.5 py-1.5 rounded border border-cyan-500/10">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-cyan-500">THỜI GIAN HỆ THỐNG:</span>
            <span className="text-cyan-200 font-bold">{currentClock}</span>
          </div>

          {/* Mute button */}
          <button
            onClick={() => setIsAudioMuted(!isAudioMuted)}
            className="p-1.5 rounded bg-slate-900 border border-cyan-500/15 hover:border-cyan-400 hover:text-cyan-300 cursor-pointer text-cyan-500 transition-colors"
            title={isAudioMuted ? "Bật âm báo JARVIS" : "Tắt âm báo"}
          >
            {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-bounce" />}
          </button>
        </div>
      </header>

      {/* MAIN BENTO GRID WORKSPACE */}
      <main className="max-w-7xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-5 mb-16">
        
        {/* LEFT COLUMN (COL-SPAN 7): INTERACTIVE 3D ARMOR VIEWPORT */}
        <section className="lg:col-span-7 flex flex-col space-y-4" id="section-3d-model">
          <div className="bg-slate-950 border border-cyan-500/30 rounded-xl overflow-hidden flex flex-col flex-grow shadow-lg shadow-cyan-950/10">
            {/* Viewport Control Bar */}
            <div className="flex flex-wrap justify-between items-center bg-slate-900/90 border-b border-cyan-500/20 px-4 py-2.5 text-xs">
              <span className="font-bold flex items-center gap-1.5 tracking-wider text-cyan-400">
                <Crosshair className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                MÔ PHỎNG QUET QUỸ ĐẠO 3D: {selectedSuit.mark}
              </span>

              {/* Skin Swapper */}
              <div className="flex items-center space-x-1 mt-2 sm:mt-0">
                <span className="text-[10px] text-cyan-500 mr-1">CHẾ ĐỘ HIỂN THỊ:</span>
                {(["default", "wireframe", "blueprint", "hologram"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSkin(s)}
                    className={`text-[9px] px-2 py-1 rounded cursor-pointer border uppercase tracking-wider font-semibold transition-all ${
                      skin === s
                        ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-sm shadow-cyan-400/20"
                        : "bg-slate-950 hover:bg-cyan-950/60 text-cyan-400/80 border-cyan-500/15 hover:border-cyan-400/40"
                    }`}
                  >
                    {s === "default" ? "Classic" : s}
                  </button>
                ))}
              </div>
            </div>

            {/* Render 3D Model Canvas Frame */}
            <div className="h-[360px] md:h-[460px] relative flex-grow">
              <Suit3DModel
                selectedSuit={selectedSuit}
                weaponsDeployed={weaponsDeployed}
                flightMode={flightMode}
                reactorPower={reactorSystem.reactorOutput}
                skin={skin}
                onPartsClick={handlePartsClick}
              />
            </div>

            {/* Quick action HUD trigger controls */}
            <div className="p-4 bg-slate-950 border-t border-cyan-500/20 grid grid-cols-2 md:grid-cols-3 gap-3">
              <button
                onClick={() => {
                  setFlightMode(!flightMode);
                  if (!flightMode) setWeaponsDeployed(false);
                }}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg border cursor-pointer font-bold transition-all duration-300 text-xs tracking-wider ${
                  flightMode
                    ? "bg-cyan-500 text-slate-950 border-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.5)] scale-102"
                    : "bg-cyan-950/30 border-cyan-500/40 text-cyan-300 hover:bg-cyan-950/60 hover:border-cyan-400"
                }`}
              >
                <Sliders className="w-4 h-4 shrink-0" />
                {flightMode ? "DỪNG CHẾ ĐỘ BAY [ON]" : "KÍCH HOẠT CHẾ ĐỘ BAY"}
              </button>

              <button
                onClick={() => {
                  setWeaponsDeployed(!weaponsDeployed);
                  if (!weaponsDeployed) setFlightMode(false);
                }}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg border cursor-pointer font-bold transition-all duration-300 text-xs tracking-wider ${
                  weaponsDeployed
                    ? "bg-red-600 text-white border-red-400 shadow-[0_0_15px_rgba(239,68,68,0.6)] scale-102"
                    : "bg-red-950/30 border-red-500/30 text-red-400 hover:bg-red-950/60 hover:border-red-400"
                }`}
              >
                <Crosshair className="w-4 h-4 shrink-0 animate-pulse" />
                {weaponsDeployed ? "HẠ VŨ KHÍ [ON]" : "KÍCH HOẠT VŨ KHÍ TAY"}
              </button>

              <button
                onClick={() => {
                  setReactorSystem((prev) => {
                    const nextOutput = prev.reactorOutput >= 100 ? 50 : 100;
                    return {
                      ...prev,
                      reactorOutput: nextOutput,
                      stability: nextOutput === 100 ? 100 : 78,
                    };
                  });
                }}
                className="col-span-2 md:col-span-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-cyan-500/30 bg-slate-900 text-cyan-400 hover:bg-cyan-950/50 hover:border-cyan-400 font-bold cursor-pointer transition-all text-xs tracking-wider"
              >
                <Zap className="w-4 h-4 shrink-0" />
                SẠC NHANH LÕI ARC
              </button>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN (COL-SPAN 5): CHAT WITH JARVIS & SUIT TIMELINE */}
        <section className="lg:col-span-5 flex flex-col space-y-5" id="section-timeline-chat">
          
          {/* Suit selection and technology timeline history */}
          <div className="h-[340px] md:h-[380px] lg:h-auto">
            <SuitTimeline selectedSuitId={selectedSuit.id} onSuitSelect={setSelectedSuit} />
          </div>

          {/* JARVIS terminal assistant chat */}
          <div className="h-[360px] md:h-[420px] lg:h-auto">
            <JarvisTerminal currentSuitMark={selectedSuit.mark} onSuitCommand={handleSuitCommand} />
          </div>
        </section>

        {/* BOTTOM ROW (COL-SPAN 12): ARC REACTOR POWER ALLOCATOR */}
        <section className="col-span-12" id="section-reactor-core">
          <ArcReactor
            system={reactorSystem}
            onSystemUpdate={setReactorSystem}
            colorTheme={selectedSuit.colorTheme.glow}
          />
        </section>
      </main>

      {/* FLOATING INSPECTOR SCAN DETAILS MODAL */}
      {scanModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border-2 border-cyan-400 p-5 rounded-xl max-w-md w-full font-mono text-cyan-300 relative shadow-2xl shadow-cyan-950">
            {/* Holographic scanner active bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-cyan-400 animate-pulse" />

            <div className="flex items-center space-x-2 border-b border-cyan-500/30 pb-3 mb-4">
              <Info className="w-5 h-5 text-cyan-400 animate-bounce" />
              <h3 className="text-sm font-black uppercase tracking-widest text-cyan-200">
                QUÉT CHUYÊN SÂU: {scanModal.partName.toUpperCase()}_SYSTEM
              </h3>
            </div>

            <div className="space-y-4 text-xs leading-relaxed">
              <p className="text-cyan-100">{scanModal.detail}</p>

              {/* Dynamic technical metrics */}
              <div className="bg-slate-950/80 p-3 rounded border border-cyan-500/20 text-[11px] space-y-1">
                <div className="flex justify-between">
                  <span className="text-cyan-500">Mã Lắp Đặt:</span>
                  <span className="text-cyan-300">STARK-{selectedSuit.mark.replace(" ", "")}-RE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cyan-500">Phân Phối Năng Lượng:</span>
                  <span className="text-cyan-300">TỐI ƯU HÓA HẠT NANO</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cyan-500">Tải Trọng Vật Lý:</span>
                  <span className="text-cyan-300">AN TOÀN HÀN LƯỢNG KÝ</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cyan-500">Hệ Trợ Lý Liên Kết:</span>
                  <span className="text-cyan-300 font-bold text-cyan-400">
                    {selectedSuit.id === "mark-85" ? "F.R.I.D.A.Y." : "J.A.R.V.I.S."}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setScanModal({ isOpen: false, partName: "", detail: "" })}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2 rounded font-bold cursor-pointer text-xs transition-colors"
              >
                ĐÓNG BAN GIAO DIỆN
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SYSTEM DIAGNOSTICS BOTTOM TICKER TAPE BAR */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950 border-t border-cyan-500/30 px-4 py-1.5 flex justify-between items-center text-[10px] text-cyan-500/80 font-mono">
        <div className="flex items-center space-x-2 overflow-hidden truncate">
          <span className="bg-cyan-950 px-1.5 py-0.5 rounded font-bold text-cyan-400 shrink-0">DIAG_LOG</span>
          <span className="animate-pulse tracking-wide truncate">{SYSTEM_ALERTS[tickerIndex]}</span>
        </div>
        <div className="hidden md:flex items-center space-x-4 font-semibold shrink-0">
          <span>STARK_INDUSTRIES_ARCHIVE</span>
          <span>● CORE_ONLINE</span>
        </div>
      </footer>
    </div>
  );
}
