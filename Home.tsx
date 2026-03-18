import { Droplets, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0510] border-t border-emerald-500/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Droplets className="w-6 h-6 text-emerald-400" />
              <span className="text-xl font-bold text-white">ĐHĐT - Môi Trường</span>
            </div>
            <p className="text-gray-400 text-sm">
              Hỗ trợ sinh viên ngành Khoa học Môi trường - Trường Đại học Đồng Tháp ôn tập kiến thức xử lý nước thải.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Liên hệ</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>783 Phạm Hữu Lầu, Phường 6, TP. Cao Lãnh, Đồng Tháp</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>+84 (0277) 3881 518</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>moitruong@dthu.edu.vn</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Bản quyền</h3>
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Khoa Khoa học Tự nhiên - Trường Đại học Đồng Tháp.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center hover:bg-emerald-500/20 transition-colors cursor-pointer">
                <span className="text-emerald-400 font-bold">f</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center hover:bg-emerald-500/20 transition-colors cursor-pointer">
                <span className="text-emerald-400 font-bold">in</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
