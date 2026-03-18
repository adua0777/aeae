import { Type } from "@google/genai";

export interface KnowledgeItem {
  id: string;
  title: string;
  category: "Cơ học" | "Hóa lý" | "Sinh học" | "Quy trình";
  content: string;
  image: string;
}

export interface ChartData {
  time: string;
  BOD: number;
  COD: number;
  pH: number;
  TSS: number;
  efficiency: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options?: string[];
  answer: string;
  type: "multiple-choice" | "short-answer";
}

export interface PollutionTrend {
  year: string;
  aqi: number;
  waterPollution: number;
  waste: number;
}

export interface RegionalPollution {
  region: string;
  level: number;
}

export const KNOWLEDGE_DATA: KnowledgeItem[] = [
  {
    id: "1",
    title: "Xử lý cơ học",
    category: "Cơ học",
    content: "Loại bỏ các chất rắn có kích thước lớn, rác thải, cát và dầu mỡ thông qua các thiết bị như song chắn rác, bể lắng cát và bể tách dầu mỡ. Đây là bước đầu tiên quan trọng để bảo vệ các thiết bị phía sau.",
    image: "https://picsum.photos/seed/mechanical/800/600"
  },
  {
    id: "2",
    title: "Xử lý hóa lý",
    category: "Hóa lý",
    content: "Sử dụng các quá trình keo tụ, tạo bông, lắng và tuyển nổi để loại bỏ các chất lơ lửng, kim loại nặng và các chất ô nhiễm không thể xử lý bằng phương pháp cơ học đơn thuần.",
    image: "https://picsum.photos/seed/physicochemical/800/600"
  },
  {
    id: "3",
    title: "Xử lý sinh học",
    category: "Sinh học",
    content: "Dựa trên hoạt động của vi sinh vật để phân hủy các chất hữu cơ hòa tan. Có hai loại chính: hiếu khí (cần oxy) và kỵ khí (không cần oxy). Bể Aerotank là một ví dụ điển hình.",
    image: "https://picsum.photos/seed/biological/800/600"
  },
  {
    id: "4",
    title: "Quy trình xử lý nước thải sinh hoạt",
    category: "Quy trình",
    content: "Bao gồm các giai đoạn: Tiền xử lý (Song chắn rác, lắng cát) -> Xử lý bậc 1 (Lắng sơ cấp) -> Xử lý bậc 2 (Bể sinh học) -> Xử lý bậc 3 (Khử trùng, lọc nâng cao).",
    image: "https://picsum.photos/seed/process/800/600"
  }
];

export const CHART_DATA: ChartData[] = [
  { time: "08:00", BOD: 250, COD: 450, pH: 7.2, TSS: 180, efficiency: 85 },
  { time: "10:00", BOD: 280, COD: 500, pH: 7.1, TSS: 200, efficiency: 82 },
  { time: "12:00", BOD: 300, COD: 550, pH: 7.0, TSS: 220, efficiency: 80 },
  { time: "14:00", BOD: 260, COD: 480, pH: 7.3, TSS: 190, efficiency: 88 },
  { time: "16:00", BOD: 220, COD: 400, pH: 7.4, TSS: 160, efficiency: 92 },
  { time: "18:00", BOD: 200, COD: 380, pH: 7.5, TSS: 150, efficiency: 95 }
];

export const PIE_DATA = [
  { name: "Chất hữu cơ", value: 45, color: "#10b981" },
  { name: "Chất vô cơ", value: 25, color: "#8b5cf6" },
  { name: "Kim loại nặng", value: 15, color: "#3b82f6" },
  { name: "Dầu mỡ", value: 10, color: "#f59e0b" },
  { name: "Khác", value: 5, color: "#ef4444" }
];

export const POLLUTION_TRENDS: PollutionTrend[] = [
  { year: "2019", aqi: 120, waterPollution: 65, waste: 450 },
  { year: "2020", aqi: 95, waterPollution: 58, waste: 420 },
  { year: "2021", aqi: 110, waterPollution: 62, waste: 480 },
  { year: "2022", aqi: 135, waterPollution: 75, waste: 550 },
  { year: "2023", aqi: 150, waterPollution: 88, waste: 620 },
  { year: "2024", aqi: 142, waterPollution: 82, waste: 590 }
];

export const REGIONAL_DATA: RegionalPollution[] = [
  { region: "Miền Bắc", level: 85 },
  { region: "Miền Trung", level: 45 },
  { region: "Miền Nam", level: 92 },
  { region: "Tây Nguyên", level: 30 }
];

export const QUIZ_DATA: QuizQuestion[] = [
  {
    id: "q1",
    type: "multiple-choice",
    question: "BOD là viết tắt của cụm từ nào?",
    options: ["Biological Oxygen Demand", "Biochemical Oxygen Demand", "Basic Oxygen Demand", "Bio-Organic Demand"],
    answer: "Biochemical Oxygen Demand"
  },
  {
    id: "q2",
    type: "multiple-choice",
    question: "COD dùng để đo lường yếu tố nào trong nước thải?",
    options: ["Lượng oxy cần thiết để oxy hóa các chất hữu cơ bằng hóa chất", "Lượng vi sinh vật trong nước", "Độ pH của nước", "Lượng chất rắn lơ lửng"],
    answer: "Lượng oxy cần thiết để oxy hóa các chất hữu cơ bằng hóa chất"
  },
  {
    id: "q3",
    type: "multiple-choice",
    question: "Bể Aerotank thuộc giai đoạn xử lý nào?",
    options: ["Xử lý cơ học", "Xử lý hóa lý", "Xử lý sinh học hiếu khí", "Xử lý kỵ khí"],
    answer: "Xử lý sinh học hiếu khí"
  },
  {
    id: "q4",
    type: "multiple-choice",
    question: "Độ pH tối ưu cho hầu hết các quá trình xử lý sinh học là bao nhiêu?",
    options: ["4.0 - 5.0", "6.5 - 8.5", "9.0 - 10.0", "2.0 - 3.0"],
    answer: "6.5 - 8.5"
  },
  {
    id: "q5",
    type: "multiple-choice",
    question: "TSS là viết tắt của?",
    options: ["Total Soluble Solids", "Total Suspended Solids", "Total Sediment Solids", "Total Surface Solids"],
    answer: "Total Suspended Solids"
  },
  {
    id: "q6",
    type: "multiple-choice",
    question: "Phương pháp keo tụ - tạo bông thường được sử dụng trong giai đoạn nào?",
    options: ["Xử lý cơ học", "Xử lý hóa lý", "Xử lý sinh học", "Khử trùng"],
    answer: "Xử lý hóa lý"
  },
  {
    id: "q7",
    type: "multiple-choice",
    question: "Vi sinh vật trong bể Aerotank sử dụng nguồn năng lượng từ đâu?",
    options: ["Ánh sáng mặt trời", "Các chất hữu cơ trong nước thải", "Hóa chất keo tụ", "Nước tinh khiết"],
    answer: "Các chất hữu cơ trong nước thải"
  },
  {
    id: "q8",
    type: "multiple-choice",
    question: "Bể lắng cát có nhiệm vụ gì?",
    options: ["Loại bỏ vi khuẩn", "Loại bỏ các hạt vô cơ có kích thước lớn", "Phân hủy chất hữu cơ", "Điều chỉnh pH"],
    answer: "Loại bỏ các hạt vô cơ có kích thước lớn"
  },
  {
    id: "q9",
    type: "multiple-choice",
    question: "Quá trình Nitrat hóa xảy ra trong điều kiện nào?",
    options: ["Kỵ khí", "Thiếu khí", "Hiếu khí", "Tất cả đều sai"],
    answer: "Hiếu khí"
  },
  {
    id: "q10",
    type: "multiple-choice",
    question: "Mục đích chính của việc khử trùng nước thải là gì?",
    options: ["Loại bỏ rác", "Tiêu diệt vi sinh vật gây bệnh", "Giảm BOD", "Tăng pH"],
    answer: "Tiêu diệt vi sinh vật gây bệnh"
  },
  {
    id: "q11",
    type: "short-answer",
    question: "Trình bày tóm tắt quy trình xử lý nước thải sinh hoạt điển hình.",
    answer: "Quy trình điển hình gồm: Song chắn rác -> Bể lắng cát -> Bể lắng sơ cấp -> Bể Aerotank (Sinh học) -> Bể lắng thứ cấp -> Khử trùng -> Xả thải."
  },
  {
    id: "q12",
    type: "short-answer",
    question: "So sánh sự khác biệt cơ bản giữa BOD và COD.",
    answer: "BOD là lượng oxy cần thiết để vi sinh vật phân hủy chất hữu cơ (sinh học), còn COD là lượng oxy cần thiết để oxy hóa chất hữu cơ bằng tác nhân hóa học (hóa học). COD luôn lớn hơn hoặc bằng BOD."
  },
  {
    id: "q13",
    type: "short-answer",
    question: "Bùn hoạt tính là gì?",
    answer: "Bùn hoạt tính là tập hợp các vi sinh vật (vi khuẩn, nấm, động vật nguyên sinh...) kết dính với nhau thành các bông bùn có khả năng phân hủy chất hữu cơ trong nước thải."
  },
  {
    id: "q14",
    type: "short-answer",
    question: "Tại sao cần phải điều chỉnh pH trước khi vào bể xử lý sinh học?",
    answer: "Vì vi sinh vật rất nhạy cảm với pH. pH quá cao hoặc quá thấp sẽ ức chế hoạt động hoặc tiêu diệt vi sinh vật, làm giảm hiệu quả xử lý."
  },
  {
    id: "q15",
    type: "short-answer",
    question: "Kể tên 3 loại công nghệ xử lý nước thải phổ biến hiện nay.",
    answer: "Công nghệ bùn hoạt tính (Aerotank), Công nghệ màng sinh học (MBR), Công nghệ SBR (Sequencing Batch Reactor)."
  },
  {
    id: "q16",
    type: "multiple-choice",
    question: "Nguyên nhân chính gây ra hiện tượng phú dưỡng (eutrophication) là gì?",
    options: ["Dư thừa Nitơ và Phốt pho", "Thiếu oxy", "Nhiệt độ nước quá cao", "Độ mặn tăng"],
    answer: "Dư thừa Nitơ và Phốt pho"
  },
  {
    id: "q17",
    type: "multiple-choice",
    question: "Loại khí nào sau đây là khí nhà kính chính gây biến đổi khí hậu?",
    options: ["Oxy", "Nitơ", "Cacbon đioxit (CO2)", "Argon"],
    answer: "Cacbon đioxit (CO2)"
  },
  {
    id: "q18",
    type: "multiple-choice",
    question: "Chỉ số AQI dùng để đo lường yếu tố nào?",
    options: ["Chất lượng nước", "Chất lượng không khí", "Độ phì nhiêu của đất", "Mức độ tiếng ồn"],
    answer: "Chất lượng không khí"
  },
  {
    id: "q19",
    type: "short-answer",
    question: "Hiệu ứng nhà kính là gì?",
    answer: "Là hiện tượng nhiệt độ của tầng thấp khí quyển trái đất tăng lên do các khí nhà kính hấp thụ bức xạ nhiệt từ mặt đất và tỏa ngược lại, giữ nhiệt trong khí quyển."
  },
  {
    id: "q20",
    type: "short-answer",
    question: "Nêu 3 biện pháp giảm thiểu ô nhiễm nhựa.",
    answer: "1. Hạn chế sử dụng đồ nhựa dùng một lần. 2. Tăng cường tái chế và tái sử dụng. 3. Sử dụng các vật liệu thay thế thân thiện với môi trường."
  }
];
