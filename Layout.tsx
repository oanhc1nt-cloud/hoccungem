
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col max-w-4xl mx-auto bg-white shadow-xl overflow-hidden md:my-8 md:rounded-[40px] border-[6px] border-blue-50">
      <header className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 p-8 text-white shadow-lg relative">
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl border border-white/30 shadow-inner">
              <span className="text-4xl drop-shadow-md">✨</span>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight leading-none">Hành Trình Tri Thức 5</h1>
              <p className="text-blue-100 text-[10px] font-black uppercase tracking-[0.3em] mt-1 opacity-80">EduSpark Core Foundation</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="bg-yellow-400 text-yellow-950 px-5 py-1.5 rounded-full text-[10px] font-black border-2 border-yellow-200 shadow-lg uppercase tracking-wider">
              Khối 5 🇻🇳
            </div>
            <span className="text-[8px] font-bold text-white/50 uppercase italic">Kết nối tri thức</span>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-400/10 rounded-full -ml-12 -mb-12 blur-2xl"></div>
      </header>
      <main className="flex-1 overflow-y-auto p-5 md:p-10 no-scrollbar bg-[#fdfdff]">
        {children}
      </main>
      <footer className="bg-white p-6 text-center border-t border-gray-50 space-y-3">
        <div className="flex justify-center gap-4">
          <span className="text-gray-200 text-sm">✦</span>
          <span className="text-gray-200 text-sm">✦</span>
          <span className="text-gray-200 text-sm">✦</span>
        </div>
        
        <div className="bg-blue-50/30 py-2.5 px-5 rounded-2xl border border-blue-50 max-w-sm mx-auto">
          <p className="text-sm font-bold text-gray-800">GV: Hà Thị Nguyệt Oanh</p>
          <p className="text-[11px] text-gray-500 font-medium mt-0.5">
            Trường TH Nguyễn Trãi • <a href="tel:0387376928" className="font-black text-blue-600 hover:underline">0387 376 928</a>
          </p>
        </div>

        <p className="text-[8px] font-black text-gray-300 uppercase tracking-[0.2em] pt-1">
          © 2024 EduSpark 5.0 • Chương trình phổ thông 2018
        </p>
      </footer>
    </div>
  );
};
