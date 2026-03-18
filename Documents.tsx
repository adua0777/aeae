import { motion } from "motion/react";
import { Droplets, BookOpen, BarChart3, HelpCircle, FileText, ArrowRight, Settings, Sparkles, FlaskConical, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    title: "Kiến thức chuyên sâu",
    description: "Khám phá các công nghệ và quy trình xử lý nước thải hiện đại nhất.",
    icon: BookOpen,
    path: "/knowledge",
    color: "emerald"
  },
  {
    title: "Phân tích số liệu",
    description: "Theo dõi các chỉ số BOD, COD, pH, TSS qua biểu đồ trực quan.",
    icon: BarChart3,
    path: "/charts",
    color: "purple"
  },
  {
    title: "Ôn tập hiệu quả",
    description: "Hệ thống câu hỏi trắc nghiệm và tự luận bám sát chương trình.",
    icon: HelpCircle,
    path: "/review",
    color: "blue"
  },
  {
    title: "Tài liệu PDF",
    description: "Tải về các tài liệu hướng dẫn và sơ đồ hệ thống chi tiết.",
    icon: FileText,
    path: "/documents",
    color: "orange"
  }
];

export default function Home() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0510]/30 via-[#0a0510]/80 to-[#0a0510] z-10" />
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            transition={{ duration: 2 }}
            className="w-full h-full"
          >
            <img
              src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=1920&h=1080&blur=5"
              alt="Hero Background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          {/* Floating Glow Orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full animate-pulse delay-700" />
        </div>

        <div className="relative z-20 text-center max-w-5xl px-4 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-mono mb-4 backdrop-blur-md">
              <Sparkles className="w-4 h-4" />
              <span className="tracking-widest uppercase">Nền tảng học tập chuyên sâu</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
              <span className="block text-white opacity-90">Hệ Thống</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-purple-400 animate-gradient-x">
                Xử Lý Nước Thải
              </span>
            </h1>
            
            <p className="mt-8 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
              Kiến thức nền tảng và chuyên sâu về kỹ thuật môi trường dành cho sinh viên <span className="text-white font-medium">Đại học Đồng Tháp</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link
              to="/knowledge"
              className="group relative px-10 py-5 bg-emerald-500 text-white font-bold rounded-2xl transition-all hover:bg-emerald-600 hover:shadow-[0_0_40px_rgba(16,185,129,0.4)] flex items-center gap-3 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <span className="relative">Bắt đầu học ngay</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/review"
              className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl backdrop-blur-2xl border border-white/10 transition-all hover:border-purple-500/50 hover:shadow-[0_0_40px_rgba(139,92,246,0.2)]"
            >
              Luyện tập trắc nghiệm
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold">Khám phá</span>
          <div className="w-px h-12 bg-gradient-to-b from-emerald-500 to-transparent" />
        </motion.div>
      </section>

      {/* System Visualization Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        {/* Background Blur Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-emerald-500/5 blur-[150px] rounded-full -z-10" />
        
        <div className="text-center mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <span className="text-emerald-400 font-bold tracking-[0.4em] uppercase text-xs mb-4 block">Process Overview</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white font-display leading-tight">
              Mô hình Hệ thống <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Vận hành Tiêu chuẩn</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent -translate-y-1/2 z-0" />
          
          {[
            { 
              title: "Tiền xử lý", 
              desc: "Loại bỏ rác, cát và dầu mỡ bằng phương pháp cơ học để bảo vệ thiết bị.", 
              icon: Settings, 
              step: "01",
              color: "emerald"
            },
            { 
              title: "Xử lý sinh học", 
              desc: "Sử dụng vi sinh vật hiếu khí phân hủy chất hữu cơ trong bể Aerotank.", 
              icon: FlaskConical, 
              step: "02",
              color: "teal"
            },
            { 
              title: "Lắng & Tách bùn", 
              desc: "Tách bùn hoạt tính ra khỏi nước sạch, tuần hoàn bùn về bể sinh học.", 
              icon: Droplets, 
              step: "03",
              color: "blue"
            },
            { 
              title: "Khử trùng", 
              desc: "Sử dụng Clo hoặc tia UV để tiêu diệt vi khuẩn gây bệnh trước khi xả thải.", 
              icon: Sparkles, 
              step: "04",
              color: "purple"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -15 }}
              className="relative group p-10 bg-[#1a1025]/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] hover:border-emerald-500/30 transition-all duration-500 glow-hover z-10"
            >
              <div className="absolute top-8 right-10 text-6xl font-black text-white/[0.03] font-display group-hover:text-emerald-500/10 transition-colors">
                {item.step}
              </div>
              <div className="w-20 h-20 rounded-[2rem] bg-emerald-500/10 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500 relative">
                <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <item.icon className="w-10 h-10 text-emerald-400 relative z-10" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-display group-hover:text-emerald-400 transition-colors">{item.title}</h3>
              <p className="text-gray-400 text-base leading-relaxed font-sans font-light">
                {item.desc}
              </p>
              
              <div className="mt-8 flex items-center gap-2 text-emerald-500/50 text-xs font-bold tracking-widest uppercase group-hover:text-emerald-400 transition-colors">
                <ShieldCheck className="w-4 h-4" />
                <span>Tiêu chuẩn ISO</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">Chức năng chính</h2>
          <div className="mt-2 w-20 h-1 bg-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 bg-[#1a1025]/40 backdrop-blur-xl border border-emerald-500/10 rounded-3xl hover:border-emerald-500/30 transition-all glow-hover"
              >
                <div className={`w-14 h-14 rounded-2xl bg-${feature.color}-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-8 h-8 text-${feature.color}-400`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {feature.description}
                </p>
                <Link
                  to={feature.path}
                  className="text-emerald-400 text-sm font-semibold flex items-center space-x-1 hover:text-emerald-300 transition-colors"
                >
                  <span>Khám phá</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Info Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-900/20 to-purple-900/20 rounded-[3rem] p-12 border border-white/5 backdrop-blur-xl flex flex-col lg:flex-row items-center gap-12 glow-purple-hover">
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-4xl font-bold text-white leading-tight">
              Tầm quan trọng của <br />
              <span className="text-emerald-400">Xử lý nước thải</span>
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Xử lý nước thải không chỉ là yêu cầu bắt buộc trong bảo vệ môi trường mà còn là trách nhiệm của mỗi cá nhân và doanh nghiệp. Hiểu rõ quy trình giúp sinh viên có cái nhìn tổng quan và áp dụng kiến thức vào thực tiễn hiệu quả hơn.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <span className="text-3xl font-bold text-emerald-400">95%</span>
                <p className="text-sm text-gray-400">Hiệu suất xử lý tối đa</p>
              </div>
              <div className="space-y-2">
                <span className="text-3xl font-bold text-purple-400">24/7</span>
                <p className="text-sm text-gray-400">Giám sát hệ thống</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-emerald-500/10">
              <img
                src="https://picsum.photos/seed/environment/800/600"
                alt="Environment"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-emerald-500/10 mix-blend-overlay" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
