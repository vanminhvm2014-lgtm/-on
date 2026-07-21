import { Suit } from "./types";

export const STARK_SUITS: Suit[] = [
  {
    id: "mark-1",
    mark: "Mark I",
    name: "Giáp Nguyên Bản (The Cave Built)",
    codename: "Prototype",
    era: "Thời Kỳ Đầu (Sáng tạo trong hiểm cảnh)",
    year: "2008",
    description: "Bộ giáp đầu tiên được Tony Stark chế tạo thủ công trong hang động tại Afghanistan cùng với Giáo sư Ho Yinsen. Được dựng từ sắt vụn, động cơ thô sơ và lò phản ứng ARC thế hệ đầu.",
    material: "Thép vụn thu gom, sắt đúc phế liệu và hợp kim sắt thô từ tên lửa Jericho.",
    powerSource: "Lò phản ứng ARC Palladium thế hệ đầu (Công suất: 3 gigajoule/giây).",
    weapons: [
      "Súng phun lửa áp lực cao (hai bên cánh tay)",
      "Tên lửa mini tầm ngắn bắn thủ công",
      "Khả năng cận chiến hạng nặng vật lý"
    ],
    features: [
      "Động cơ phản lực thô sơ cho phép bay nhảy tầm cực ngắn (khoảng vài giây)",
      "Hệ thống định vị analog thô sơ",
      "Khả năng chống đạn bộ binh cơ bản nhờ lớp giáp thép dày"
    ],
    specs: {
      power: 35,
      armor: 85,
      speed: 15,
      weapons: 40
    },
    colorTheme: {
      primary: "#78716c", // stone-500
      secondary: "#a8a29e", // stone-400
      accent: "#ea580c", // orange-600
      glow: "rgba(147, 197, 253, 0.6)", // ice blue
    }
  },
  {
    id: "mark-3",
    mark: "Mark III",
    name: "Giáp Đỏ & Vàng Kinh Điển",
    codename: "Classic",
    era: "Thời Kỳ Thiết Lập (Kỷ nguyên Vàng - Đỏ)",
    year: "2008",
    description: "Biểu tượng kinh điển của Iron Man. Bộ giáp đầu tiên khắc phục triệt để lỗi đóng băng ở độ cao lớn bằng cách thay đổi cấu trúc vật liệu và sử dụng màu sơn đỏ-vàng lấy cảm hứng từ những chiếc xe thể thao cổ điển của Stark.",
    material: "Hợp kim Vàng - Titan chống đóng băng siêu nhẹ, siêu chịu lực.",
    powerSource: "Lò phản ứng ARC Palladium nâng cấp hoàn chỉnh.",
    weapons: [
      "Tia Repulsor xung lực từ lòng bàn tay",
      "Tia Unibeam cực mạnh từ lõi ngực",
      "Hệ thống tên lửa mini tự động định vị trên vai",
      "Súng laser hồng ngoại công suất nhỏ ở cổ tay"
    ],
    features: [
      "Hệ thống lái tự động thông minh J.A.R.V.I.S. hỗ trợ ngắm bắn",
      "Cánh lướt gió khí động học tăng tốc độ cơ động khi bay",
      "Độ bền áp suất và nhiệt độ cao vượt trội"
    ],
    specs: {
      power: 65,
      armor: 70,
      speed: 75,
      weapons: 68
    },
    colorTheme: {
      primary: "#dc2626", // red-600
      secondary: "#eab308", // yellow-500
      accent: "#06b6d4", // cyan-500
      glow: "rgba(6, 182, 212, 0.8)", // bright cyan
    }
  },
  {
    id: "mark-5",
    mark: "Mark V",
    name: "Giáp Vali Di Động",
    codename: "Suitcase Suit",
    era: "Thời Kỳ Di Động (Ứng biến khẩn cấp)",
    year: "2010",
    description: "Bộ giáp được thiết kế để xếp gọn thành một chiếc vali xách tay gọn nhẹ, cho phép Tony Stark mang theo bên mình và mặc vào chỉ trong vòng chưa đầy 20 giây khi gặp trường hợp khẩn cấp (như cuộc tấn công tại giải đua Monaco GP).",
    material: "Hợp kim nhôm-titan dạng tấm xếp chồng đa lớp, tối ưu độ mỏng.",
    powerSource: "Lò phản ứng ARC thế hệ mới tích hợp sẵn trong vali.",
    weapons: [
      "Tia Repulsor tầm gần ở lòng bàn tay",
      "Tia Unibeam cơ bản từ ngực"
    ],
    features: [
      "Gập gọn linh hoạt thành vali thông thường nặng 15kg",
      "Cơ chế bám dính tự động bọc quanh cơ thể sếp",
      "Lớp bảo vệ cơ học chịu lực cắt cao từ roi điện Roi Da (Whiplash)"
    ],
    specs: {
      power: 50,
      armor: 45,
      speed: 60,
      weapons: 42
    },
    colorTheme: {
      primary: "#ef4444", // red-500
      secondary: "#cbd5e1", // slate-300 (silver)
      accent: "#38bdf8", // sky-400
      glow: "rgba(56, 189, 248, 0.8)",
    }
  },
  {
    id: "mark-42",
    mark: "Mark XLII",
    name: "Giáp Kết Nối Thần Kinh Cảm Ứng",
    codename: "Prodigal Son",
    era: "Thời Kỳ Thử Nghiệm (Kết nối không dây tự động)",
    year: "2013",
    description: "Bộ giáp thử nghiệm thông minh có thể phân tách thành từng mảnh riêng biệt, tự động định vị và bay đến bọc quanh cơ thể Tony Stark nhờ vào các chip cảm biến thần kinh cấy dưới da.",
    material: "Hợp kim chịu nhiệt titan và sợi carbon dẻo cường lực.",
    powerSource: "Lò phản ứng ARC lõi Vibranium không độc hại.",
    weapons: [
      "Tia Repulsor đa năng tầm xa",
      "Tia Unibeam tập trung năng lượng cao",
      "Tên lửa xuyên phá mini gắn dọc cổ tay"
    ],
    features: [
      "Khả năng tự động lắp ráp từ khoảng cách địa lý hàng ngàn dặm",
      "Điều khiển từ xa hoàn toàn bằng ý nghĩ thông qua kính holographic",
      "Sạc năng lượng khẩn cấp từ nguồn điện lưới dân dụng"
    ],
    specs: {
      power: 80,
      armor: 68,
      speed: 85,
      weapons: 75
    },
    colorTheme: {
      primary: "#fef08a", // gold-light (yellow-200 dominant)
      secondary: "#b91c1c", // red-700
      accent: "#22d3ee", // cyan-400
      glow: "rgba(34, 211, 238, 0.8)",
    }
  },
  {
    id: "mark-50",
    mark: "Mark L",
    name: "Giáp Hạt Nano (Thế hệ Chiến tranh Vô cực)",
    codename: "Bleeding Edge",
    era: "Kỷ Nguyên Hạt Nano (Khởi nguyên chuyển hóa)",
    year: "2018",
    description: "Bộ giáp đột phá vượt bậc sử dụng công nghệ Nano tiên tiến nhất từ Wakanda. Toàn bộ giáp được lưu trữ trong lò phản ứng ARC trên ngực, có khả năng tái cấu trúc vật chất thành bất kỳ vũ khí hay công cụ nào theo ý nghĩ của Stark.",
    material: "Hạt nano kim loại lỏng thông minh, tự tái tạo khi bị hủy hoại.",
    powerSource: "Lò phản ứng ARC hạt nhân Nano đa hướng, tự sạc bằng hấp thụ năng lượng ngoài.",
    weapons: [
      "Súng pháo năng lượng mặt trăng lớn (Nano Cannons)",
      "Kiếm hạt nano, búa tạ và lá chắn dẻo",
      "Cánh đẩy tăng cường phản lực (Thruster wings) để bay vượt tầng khí quyển",
      "Tia laser hội tụ đa điểm"
    ],
    features: [
      "Khả năng tự sửa chữa và tái sinh lập tức chỉ bằng cách sắp xếp lại hạt nano",
      "Chế độ hỗ trợ sinh tồn ngoài không gian vũ trụ sâu thẳm",
      "Tạo hình vũ khí tức thì tùy biến theo mọi tình huống chiến đấu"
    ],
    specs: {
      power: 95,
      armor: 92,
      speed: 98,
      weapons: 95
    },
    colorTheme: {
      primary: "#be123c", // rose-700
      secondary: "#ca8a04", // yellow-600
      accent: "#a5f3fc", // cyan-200
      glow: "rgba(165, 243, 252, 0.9)",
    }
  },
  {
    id: "mark-85",
    mark: "Mark LXXXV",
    name: "Giáp Đỉnh Cao Cực Hạn (Thế hệ Endgame)",
    codename: "The Ultimate Armor",
    era: "Kỷ Nguyên Nano Đỉnh Cao (Hội tụ và hy sinh)",
    year: "2023",
    description: "Bộ giáp cuối cùng và tối tân nhất của Tony Stark. Kết hợp giữa sự dẻo dai linh hoạt của công nghệ nano và lớp phòng ngự chắc chắn cứng cáp của hợp kim cổ điển. Tích hợp trực tiếp hệ thống thu nhận đá vô cực cứu rỗi vũ trụ.",
    material: "Sợi nano vàng-titan đan xen cấu trúc phân tử siêu chịu lực và hấp thụ rung động.",
    powerSource: "Lò phản ứng ARC lượng tử đỉnh cao liên kết hạt nano.",
    weapons: [
      "Hệ thống súng pháo phản lực hội tụ năng lượng sáu hướng ở lưng (Lightning Refocuser)",
      "Kiếm lưỡi kép năng lượng năng lượng cao",
      "Lá chắn khiên chắn năng lượng plasma khổng lồ",
      "Găng tay Nano Vô cực tích hợp sẵn trong cấu trúc cánh tay phải"
    ],
    features: [
      "Khả năng tích hợp hấp thụ trực tiếp dòng điện cực đại từ Thor (để sạc Unibeam lên 500% công suất)",
      "Tự động cách ly sinh học chống lại tác động phóng xạ lượng tử từ các viên đá Vô cực",
      "Liên kết thần kinh trực tiếp với trí tuệ nhân tạo F.R.I.D.A.Y. thế hệ tối tân nhất"
    ],
    specs: {
      power: 100,
      armor: 98,
      speed: 100,
      weapons: 100
    },
    colorTheme: {
      primary: "#991b1b", // red-800
      secondary: "#ca8a04", // yellow-600
      accent: "#22d3ee", // cyan-400
      glow: "rgba(34, 211, 238, 1)",
    }
  }
];

export const SYSTEM_ALERTS = [
  "HỆ THỐNG: Mạng thần kinh liên kết J.A.R.V.I.S đang trực tuyến.",
  "CẢNH BÁO: Lò phản ứng ARC đạt 100% công suất tải định mức.",
  "HƯỚNG DẪN: Nhấp và giữ chuột trên mô hình để xoay kiểm tra giáp.",
  "THÔNG BÁO: Đã nạp đầy tia Repulsor lòng bàn tay và Unibeam ngực.",
  "DỮ LIỆU: Đã đồng bộ kho lưu trữ Stark Industries bảo mật cao.",
];
