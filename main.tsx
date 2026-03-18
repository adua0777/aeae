import { useState } from "react";
import { QUIZ_DATA } from "../data/mockData";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, XCircle, HelpCircle, Trophy, RefreshCcw, Send, Sparkles, BrainCircuit, ClipboardCheck } from "lucide-react";

export default function Review() {
  const [currentStep, setCurrentStep] = useState<"intro" | "multiple-choice" | "short-answer" | "result">("intro");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const multipleChoiceQuestions = QUIZ_DATA.filter(q => q.type === "multiple-choice");
  const shortAnswerQuestions = QUIZ_DATA.filter(q => q.type === "short-answer");

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const calculateScore = () => {
    let correct = 0;
    multipleChoiceQuestions.forEach(q => {
      if (answers[q.id] === q.answer) correct++;
    });
    return correct;
  };

  const resetQuiz = () => {
    setAnswers({});
    setShowResults(false);
    setCurrentStep("intro");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-16">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-5xl font-bold text-white font-display">
          <span className="text-emerald-400">❓</span> Ôn Tập Kiến Thức
        </h1>
        <p className="text-gray-400 font-sans text-lg">Hệ thống câu hỏi được thiết kế để củng cố kiến thức chuyên môn của bạn.</p>
      </motion.div>

      <AnimatePresence mode="wait">
        {currentStep === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="bg-[#1a1025]/40 backdrop-blur-2xl border border-emerald-500/10 rounded-[4rem] p-12 lg:p-20 text-center space-y-10 shadow-2xl relative overflow-hidden glow-purple-hover"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 via-purple-500 to-blue-500" />
            <div className="w-24 h-24 bg-emerald-500/10 rounded-3xl flex items-center justify-center mx-auto transform rotate-12">
              <BrainCircuit className="w-12 h-12 text-emerald-400" />
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-white font-display">Sẵn sàng thử thách?</h2>
              <p className="text-gray-400 text-lg max-w-md mx-auto">
                Bài kiểm tra bao gồm <span className="text-emerald-400 font-bold">{multipleChoiceQuestions.length} câu trắc nghiệm</span> và <span className="text-purple-400 font-bold">{shortAnswerQuestions.length} câu tự luận</span> chuyên sâu.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setCurrentStep("multiple-choice")}
                className="px-12 py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl transition-all shadow-2xl shadow-emerald-500/40 transform hover:scale-105 flex items-center gap-3 glow-hover"
              >
                <Sparkles className="w-5 h-5" />
                <span>Bắt đầu ngay</span>
              </button>
            </div>
          </motion.div>
        )}

        {currentStep === "multiple-choice" && (
          <motion.div
            key="multiple-choice"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-10"
          >
            <div className="flex items-center justify-between bg-white/5 p-6 rounded-3xl border border-white/5 backdrop-blur-xl glow-hover">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/20 rounded-xl">
                  <ClipboardCheck className="text-emerald-400 w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white font-display">Phần 1: Trắc nghiệm</h2>
                  <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">Lựa chọn đáp án đúng nhất</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-emerald-400 font-mono">{multipleChoiceQuestions.length} / {multipleChoiceQuestions.length}</span>
            </div>

            <div className="space-y-8">
              {multipleChoiceQuestions.map((q, index) => (
                <motion.div 
                  key={q.id} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-[#1a1025]/40 backdrop-blur-2xl border border-emerald-500/10 rounded-[2.5rem] p-10 space-y-8 shadow-xl glow-hover"
                >
                  <h3 className="text-xl font-bold text-white font-display leading-relaxed">
                    <span className="text-emerald-500 mr-3 font-mono">Q{index + 1}.</span>
                    {q.question}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {q.options?.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleAnswerChange(q.id, option)}
                        className={`p-6 rounded-2xl text-left transition-all duration-300 border-2 flex items-center justify-between group glow-hover ${
                          answers[q.id] === option
                            ? "bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-lg shadow-emerald-500/10"
                            : "bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:border-white/10"
                        }`}
                      >
                        <span className="font-medium">{option}</span>
                        {answers[q.id] === option && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-end pt-8">
              <button
                onClick={() => setCurrentStep("short-answer")}
                className="px-12 py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-3 transform hover:scale-105 glow-hover"
              >
                <span>Tiếp tục phần tự luận</span>
                <Send className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {currentStep === "short-answer" && (
          <motion.div
            key="short-answer"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-10"
          >
            <div className="flex items-center justify-between bg-white/5 p-6 rounded-3xl border border-white/5 backdrop-blur-xl glow-purple-hover">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-500/20 rounded-xl">
                  <Sparkles className="text-purple-400 w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white font-display">Phần 2: Tự luận</h2>
                  <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">Trình bày ý kiến chuyên môn</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-purple-400 font-mono">{String(shortAnswerQuestions.length).padStart(2, '0')} / {String(shortAnswerQuestions.length).padStart(2, '0')}</span>
            </div>

            <div className="space-y-8">
              {shortAnswerQuestions.map((q, index) => (
                <motion.div 
                  key={q.id} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#1a1025]/40 backdrop-blur-2xl border border-emerald-500/10 rounded-[2.5rem] p-10 space-y-6 shadow-xl glow-purple-hover"
                >
                  <h3 className="text-xl font-bold text-white font-display leading-relaxed">
                    <span className="text-purple-500 mr-3 font-mono">Q{index + 11}.</span>
                    {q.question}
                  </h3>
                  <textarea
                    rows={5}
                    value={answers[q.id] || ""}
                    onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    placeholder="Viết câu trả lời chi tiết của bạn tại đây..."
                    className="w-full p-6 bg-white/5 border border-white/10 rounded-3xl text-gray-200 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all font-sans text-lg backdrop-blur-xl glow-hover"
                  />
                  {showResults && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-6 p-6 bg-emerald-500/10 rounded-3xl border border-emerald-500/20"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Gợi ý đáp án chuẩn:</p>
                      </div>
                      <p className="text-gray-300 italic leading-relaxed">{q.answer}</p>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="flex justify-between pt-8">
              <button
                onClick={() => setCurrentStep("multiple-choice")}
                className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl transition-all border border-white/10"
              >
                Quay lại trắc nghiệm
              </button>
              <button
                onClick={() => {
                  setShowResults(true);
                  setCurrentStep("result");
                }}
                className="px-12 py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl transition-all shadow-xl shadow-emerald-500/40 flex items-center gap-3 transform hover:scale-105 glow-hover"
              >
                <span>Nộp bài & Xem kết quả</span>
                <Trophy className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {currentStep === "result" && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1a1025]/40 backdrop-blur-2xl border border-emerald-500/10 rounded-[4rem] p-16 lg:p-24 text-center space-y-12 shadow-2xl relative overflow-hidden glow-purple-hover"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-purple-500/5" />
            <div className="relative z-10 space-y-8">
              <div className="w-32 h-32 bg-emerald-500/10 rounded-[2.5rem] flex items-center justify-center mx-auto transform -rotate-6 shadow-inner">
                <Trophy className="w-16 h-16 text-emerald-400" />
              </div>
              <div className="space-y-4">
                <h2 className="text-5xl font-bold text-white font-display">Chúc mừng bạn!</h2>
                <p className="text-gray-400 text-xl">Bạn đã hoàn thành xuất sắc bài ôn tập chuyên sâu.</p>
              </div>
              
              <div className="bg-white/5 rounded-[2rem] p-8 max-w-sm mx-auto border border-white/5">
                <p className="text-sm text-gray-500 font-mono uppercase tracking-widest mb-2">Điểm trắc nghiệm</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-6xl font-bold text-emerald-400 font-display">{calculateScore()}</span>
                  <span className="text-2xl text-gray-600 font-display">/ {multipleChoiceQuestions.length}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                <button
                  onClick={() => setCurrentStep("short-answer")}
                  className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl transition-all border border-white/10"
                >
                  Xem lại đáp án tự luận
                </button>
                <button
                  onClick={resetQuiz}
                  className="w-full sm:w-auto px-10 py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/20 glow-hover"
                >
                  <RefreshCcw className="w-5 h-5" />
                  <span>Làm lại bài mới</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
