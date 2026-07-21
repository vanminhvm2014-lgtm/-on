export interface SuitSpecs {
  power: number; // 0-100
  armor: number; // 0-100
  speed: number; // 0-100
  weapons: number; // 0-100
}

export interface Suit {
  id: string;
  mark: string;
  name: string;
  codename: string;
  era: string; // e.g. "Thời kỳ đầu", "Thời kỳ hoàng kim", "Hợp kỷ Nano"
  year: string;
  description: string;
  material: string;
  powerSource: string;
  weapons: string[];
  features: string[];
  specs: SuitSpecs;
  colorTheme: {
    primary: string; // Hex or tailwind class
    secondary: string;
    accent: string;
    glow: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: "user" | "jarvis";
  text: string;
  timestamp: string;
  status?: string;
}

export interface ReactorSystem {
  repulsors: number; // power allocated 0-100
  shields: number;
  thrusters: number;
  weapons: number;
  lifeSupport: number;
  reactorOutput: number; // current output target
  frequency: number; // hz
  stability: number; // 0-100%
}
