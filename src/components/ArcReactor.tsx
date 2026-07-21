import React, { useState, useEffect } from "react";
import { ReactorSystem } from "../types";
import { Zap, ShieldAlert, Wifi, BatteryCharging, Shield, Activity } from "lucide-react";

interface ArcReactorProps {
  system: ReactorSystem;
  onSystemUpdate: (updated: ReactorSystem) => void;
  colorTheme: string; // hex or css color
}

export const ArcReactor: React.FC<ArcReactorProps> = ({
  system,
  onSystemUpdate,
  colorTheme,
}) => {
  const [totalPower, setTotalPower] = useState(100);
  const [overload, setOverload] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);

  // Rotate circles for high-tech effect
  useEffect(() => {
    const interval = setInterval(() => {
      setRotationAngle((prev) => (prev + 1.2) % 360);
    }, 20);
    return () => clearInterval(interval);
  }, []);

  const calculateStability = (allocatedTotal: number) => {
    // Stability decreases if power is overloaded or underpowered
    const diff = Math.abs(100 - allocatedTotal);
    let baseStability = 100 - diff * 1.8;
    if (allocatedTotal > 100) {
      baseStability -= (allocatedTotal - 100) * 2.5; // heavy penalty for overload
    }
    return Math.max(12, Math.min(100, Math.round(baseStability)));
  };

  const handleSliderChange = (key: keyof ReactorSystem, value: number) => {
    const updated = { ...system };
    (updated[key] as number) = value;

    // Recalculate total power allocated
    const sum =
      updated.repulsors +
      updated.shields +
      updated.thrusters +
      updated.weapons +
      updated.lifeSupport;

    updated.reactorOutput = sum;
    updated.stability = calculateStability(sum);

    if (sum > 100) {
      setOverload(true);
    } else {
      setOverload(false);
    }

    onSystemUpdate(updated);
  };

  // Auto stabilize utility
  const autoStabilize = () => {
    const perfectSplit = {
      repulsors: 20,
      shields: 20,
      thrusters: 20,
      weapons: 20,
      lifeSupport: 20,
      reactorOutput: 100,
      frequency: 240,
      stability: 100,
    };
    onSystemUpdate(perfectSplit);
    setOverload(false);
  };

  return (
    <div className="bg-slate-950 border border-cyan-500/30 rounded-xl p-5 text-cyan-400 font-mono flex flex-col h-full shadow-lg shadow-cyan-950/20" id="reactor-root-panel">
      <div className="flex justify-between items-center border-b border-cyan-500/20 pb-3 mb-4">
        <h2 className="text-sm font-bold flex items-center gap-1.5 tracking-wider">
          <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
          MÔ PHỎNG LÒ PHẢN ỨNG ARC CORE
        </h2>
        <span className="text-[10px] text-cyan-500 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/20 flex items-center gap-1">
          <Wifi className="w-3 h-3 text-cyan-400" />
          DÒNG PHẢN HẠT NHÂN: 240Hz
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center flex-grow">
        {/* Visual Animated Concentric Reactor SVG */}
        <div className="flex flex-col items-center justify-center p-3">
          <div className="relative w-48 h-48 flex items-center justify-center">
            {/* Background rotating glow effect */}
            <div
              className="absolute inset-0 rounded-full blur-3xl opacity-30 transition-all duration-500"
              style={{
                backgroundColor: colorTheme,
                transform: `scale(${0.8 + (system.reactorOutput / 100) * 0.4})`,
              }}
            />

            {/* Concentric Circle SVG */}
            <svg className="w-full h-full drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]" viewBox="0 0 100 100">
              {/* Outer boundary ring */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(34, 211, 238, 0.15)"
                strokeWidth="1"
              />

              {/* Rotating outer brackets */}
              <g transform={`rotate(${rotationAngle}, 50, 50)`}>
                {/* Dash segments */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="rgba(34, 211, 238, 0.4)"
                  strokeWidth="2"
                  strokeDasharray="15, 5, 25, 5, 10, 10"
                />
              </g>

              {/* Reverse rotating inner elements */}
              <g transform={`rotate(${-rotationAngle * 1.5}, 50, 50)`}>
                <circle
                  cx="50"
                  cy="50"
                  r="32"
                  fill="none"
                  stroke="rgba(34, 211, 238, 0.6)"
                  strokeWidth="1.5"
                  strokeDasharray="4, 12, 10, 6"
                />

                {/* Reactor Pillars/Spokes */}
                {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle, i) => (
                  <line
                    key={i}
                    x1="50"
                    y1="18"
                    x2="50"
                    y2="28"
                    stroke={overload ? "#ef4444" : "rgba(34, 211, 238, 0.85)"}
                    strokeWidth="2.5"
                    transform={`rotate(${angle}, 50, 50)`}
                  />
                ))}
              </g>

              {/* Core central glowing chamber */}
              <circle
                cx="50"
                cy="50"
                r="13"
                fill="url(#reactorCoreGlow)"
                stroke="#ffffff"
                strokeWidth="1"
              />

              {/* Center triangular power core if nano, or circle */}
              <polygon
                points="50,42 57,54 43,54"
                fill="#ffffff"
                className="animate-pulse"
                style={{ transformOrigin: "50% 50%" }}
              />

              {/* Color Gradient Definition */}
              <defs>
                <radialGradient id="reactorCoreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="40%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#09333f" />
                </radialGradient>
              </defs>
            </svg>

            {/* Inner text indicators */}
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-[20px] font-bold text-white tracking-tighter">
                {system.reactorOutput}%
              </span>
              <span className="text-[8px] text-cyan-300 tracking-wider uppercase font-semibold">
                NĂNG LƯỢNG tải
              </span>
            </div>
          </div>

          {/* Quick core status badge */}
          <div className="mt-4 flex gap-4 w-full justify-around text-center">
            <div>
              <span className="block text-[10px] text-cyan-500 uppercase font-semibold">Ổn định</span>
              <span
                className={`text-sm font-bold ${
                  system.stability > 75
                    ? "text-emerald-400"
                    : system.stability > 45
                    ? "text-amber-400 animate-pulse"
                    : "text-red-500 animate-ping"
                }`}
              >
                {system.stability}%
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-cyan-500 uppercase font-semibold">Trạng thái</span>
              <span className={`text-sm font-bold uppercase ${overload ? "text-red-500" : "text-cyan-400"}`}>
                {overload ? "QUÁ TẢI LÕI" : "TỐI ƯU HÓA"}
              </span>
            </div>
          </div>
        </div>

        {/* Sliders to manage power allocation */}
        <div className="space-y-3.5 bg-slate-900/40 p-4 rounded-lg border border-cyan-500/10">
          <div className="flex justify-between items-center text-xs">
            <span className="text-cyan-300 font-bold">HỆ THỐNG PHÂN BỔ TẢI</span>
            <button
              onClick={autoStabilize}
              className="text-[10px] bg-cyan-950 border border-cyan-500/50 hover:bg-cyan-900 text-white px-2 py-0.5 rounded cursor-pointer transition-colors"
            >
              Cân Bằng Tự Động
            </button>
          </div>

          {/* Slider Repulsors */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-cyan-500">
              <span className="flex items-center gap-1">
                <BatteryCharging className="w-3.5 h-3.5 text-cyan-400" />
                Pháo Repulsors Tay
              </span>
              <span>{system.repulsors}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={system.repulsors}
              onChange={(e) => handleSliderChange("repulsors", parseInt(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-950 h-1.5 rounded cursor-pointer"
            />
          </div>

          {/* Slider Shields */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-cyan-500">
              <span className="flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                Khiên Phòng Ngự Plasma
              </span>
              <span>{system.shields}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={system.shields}
              onChange={(e) => handleSliderChange("shields", parseInt(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-950 h-1.5 rounded cursor-pointer"
            />
          </div>

          {/* Slider Thrusters */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-cyan-500">
              <span className="flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                Phản Lực Động Cơ Bay
              </span>
              <span>{system.thrusters}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={system.thrusters}
              onChange={(e) => handleSliderChange("thrusters", parseInt(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-950 h-1.5 rounded cursor-pointer"
            />
          </div>

          {/* Slider Weapons */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-cyan-500">
              <span className="flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                Vũ Khí Vai & Unibeam Ngực
              </span>
              <span>{system.weapons}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={system.weapons}
              onChange={(e) => handleSliderChange("weapons", parseInt(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-950 h-1.5 rounded cursor-pointer"
            />
          </div>

          {/* Slider Life Support */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-cyan-500">
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
                Duy Trì Sự Sống & HUD
              </span>
              <span>{system.lifeSupport}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={system.lifeSupport}
              onChange={(e) => handleSliderChange("lifeSupport", parseInt(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-950 h-1.5 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Warning Alert Strip */}
      {overload && (
        <div className="mt-4 p-2 bg-red-950/50 border border-red-500/40 rounded flex items-center space-x-2 text-[11px] text-red-300 animate-bounce">
          <ShieldAlert className="w-4 h-4 text-red-500 shrink-0 animate-ping" />
          <span>
            <strong>CẢNH BÁO QUÁ TẢI PHÂN PHỐI:</strong> Năng lượng lò phản ứng vượt quá 100%. Sự ổn định hạt nhân sụt giảm cực nghiêm trọng! Sếp cần điều tiết cân bằng lại!
          </span>
        </div>
      )}
    </div>
  );
};
