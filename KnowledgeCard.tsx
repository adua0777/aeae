import { Link, useLocation } from "react-router-dom";
import { Droplets, BookOpen, BarChart3, HelpCircle, FileText, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: "Trang chủ", path: "/", icon: Droplets },
  { name: "Kiến thức", path: "/knowledge", icon: BookOpen },
  { name: "Biểu đồ", path: "/charts", icon: BarChart3 },
  { name: "Ôn tập", path: "/review", icon: HelpCircle },
  { name: "Tài liệu", path: "/documents", icon: FileText },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#0a0510]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-all duration-300">
                <Droplets className="w-7 h-7 text-emerald-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 via-emerald-200 to-purple-400 bg-clip-text text-transparent hidden sm:block font-display tracking-tight">
                  ĐHĐT - Môi Trường
                </span>
                <span className="text-[10px] text-gray-500 font-mono uppercase tracking-[0.2em] hidden sm:block">
                  Wastewater System
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      "flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 font-sans relative group glow-hover",
                      isActive
                        ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <Icon className={cn("w-4 h-4 transition-transform duration-300 group-hover:scale-110", isActive ? "text-emerald-400" : "text-gray-500 group-hover:text-emerald-400")} />
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-400 rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 focus:outline-none transition-all border border-transparent hover:border-emerald-500/20"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#0a0510]/95 backdrop-blur-2xl border-b border-white/5 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center space-x-4 px-4 py-4 rounded-2xl text-base font-medium transition-all",
                      isActive
                        ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <div className={cn("p-2 rounded-lg", isActive ? "bg-emerald-500/20" : "bg-white/5")}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
