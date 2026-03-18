import { useState } from "react";
import { KNOWLEDGE_DATA } from "../data/mockData";
import KnowledgeCard from "../components/KnowledgeCard";
import SearchInput from "../components/SearchInput";
import { motion } from "motion/react";
import { BookOpen, Settings, FlaskConical, Beaker, GitBranch, LayoutGrid } from "lucide-react";

const categories = [
  { name: "Tất cả", icon: LayoutGrid },
  { name: "Cơ học", icon: Settings },
  { name: "Hóa lý", icon: FlaskConical },
  { name: "Sinh học", icon: Beaker },
  { name: "Quy trình", icon: GitBranch },
];

export default function Knowledge() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");

  const filteredData = KNOWLEDGE_DATA.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Tất cả" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <h1 className="text-5xl font-bold text-white font-display">
            <span className="text-emerald-400">📚</span> Thư Viện Kiến Thức
          </h1>
          <p className="text-gray-400 max-w-xl font-sans">
            Hệ thống hóa các công nghệ, thiết bị và quy trình vận hành xử lý nước thải chuẩn quốc tế.
          </p>
        </motion.div>
        <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Tìm kiếm công nghệ, quy trình..." />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-4">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all duration-300 border glow-hover ${
                selectedCategory === cat.name
                  ? "bg-emerald-500 text-white shadow-2xl shadow-emerald-500/30 border-emerald-400"
                  : "bg-[#1a1025]/60 text-gray-400 hover:text-emerald-400 border-emerald-500/10 hover:border-emerald-500/30"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="font-display">{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
            >
              <KnowledgeCard item={item} />
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-32 text-center bg-[#1a1025]/20 rounded-[3rem] border border-dashed border-white/10">
            <p className="text-gray-500 text-xl font-display italic">Không tìm thấy nội dung phù hợp với từ khóa của bạn.</p>
          </div>
        )}
      </div>

      {/* Diagram Section */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-emerald-900/20 to-purple-900/20 backdrop-blur-2xl border border-white/5 rounded-[4rem] p-10 lg:p-20 shadow-2xl glow-purple-hover"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-2">
              <span className="text-emerald-400 font-bold tracking-widest uppercase text-xs">Technical Overview</span>
              <h2 className="text-4xl font-bold text-white font-display leading-tight">Sơ đồ quy trình công nghệ <br /> <span className="text-emerald-400 italic font-serif">Aerotank truyền thống</span></h2>
            </div>
            <p className="text-gray-400 leading-relaxed font-sans text-lg">
              Quy trình bùn hoạt tính hiếu khí là trái tim của hầu hết các nhà máy xử lý nước thải đô thị. Việc nắm vững sơ đồ này là nền tảng cho mọi kỹ sư môi trường.
            </p>
            <div className="space-y-4">
              {[
                "Tiền xử lý cơ học (Song chắn rác, lắng cát)",
                "Lắng sơ cấp (Tách chất lơ lửng cơ học)",
                "Xử lý sinh học hiếu khí (Bể Aerotank)",
                "Lắng thứ cấp & Tuần hoàn bùn hoạt tính",
                "Khử trùng & Xả thải nguồn tiếp nhận"
              ].map((step, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center space-x-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-emerald-500/20 transition-all glow-hover"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-sm font-bold font-mono">
                    0{i + 1}
                  </div>
                  <span className="text-gray-200 font-medium">{step}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-emerald-500/20 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative aspect-[4/3] bg-black/40 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://picsum.photos/seed/diagram/1200/900"
                alt="System Diagram"
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
                  <p className="text-white font-bold font-display mb-1">Hình 1.2: Sơ đồ khối hệ thống</p>
                  <p className="text-gray-400 text-xs font-sans">Nguồn: Giáo trình Kỹ thuật Xử lý Nước thải - ĐHĐT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
