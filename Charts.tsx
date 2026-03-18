import { motion } from "motion/react";
import { KnowledgeItem } from "../data/mockData";
import { Settings, FlaskConical, Beaker, GitBranch, ArrowRight } from "lucide-react";

interface KnowledgeCardProps {
  item: KnowledgeItem;
}

const categoryIcons: Record<string, any> = {
  "Cơ học": Settings,
  "Hóa lý": FlaskConical,
  "Sinh học": Beaker,
  "Quy trình": GitBranch,
};

export default function KnowledgeCard({ item }: KnowledgeCardProps) {
  const Icon = categoryIcons[item.category] || Settings;

  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-[#1a1025]/40 backdrop-blur-xl border border-emerald-500/10 rounded-[2rem] overflow-hidden shadow-2xl hover:shadow-emerald-500/10 transition-all group glow-hover"
    >
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1025] to-transparent opacity-60" />
        <div className="absolute top-4 left-4 flex items-center space-x-2">
          <div className="p-2 bg-emerald-500/80 backdrop-blur-md rounded-xl">
            <Icon className="w-4 h-4 text-white" />
          </div>
          <span className="px-3 py-1 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-lg border border-white/10">
            {item.category}
          </span>
        </div>
      </div>
      <div className="p-8 space-y-4">
        <h3 className="text-2xl font-bold text-white font-display group-hover:text-emerald-400 transition-colors">
          {item.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 font-sans">
          {item.content}
        </p>
        <div className="pt-4">
          <button className="text-emerald-400 text-sm font-bold hover:text-emerald-300 transition-colors flex items-center space-x-2 group/btn">
            <span className="font-display">Tìm hiểu thêm</span>
            <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
