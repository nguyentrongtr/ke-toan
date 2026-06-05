/* eslint-disable no-undef */
"use client";

import { useState, useEffect } from "react";
import "./page.css";

export default function DashboardKeToanVienPage() {
  
    const [timeStr, setTimeStr] = useState("--:--:--");
    const [dateStr, setDateStr] = useState("");
  
    useEffect(() => {
      function tick() {
        const now = new Date();
        const t = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const d = now.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
        setTimeStr(t);
        const cap = d.charAt(0).toUpperCase() + d.slice(1);
        setDateStr(cap + ' · ' + t);
      }
      tick();
      const interval = setInterval(tick, 1000);
      return () => clearInterval(interval);
    }, []);
  
    const [activeNav, setActiveNav] = useState("Dashboard");
    const [activeSidebar, setActiveSidebar] = useState("Sổ quỹ tiền mặt");
  
    useEffect(() => {
      const scriptEl = document.createElement('script');
      scriptEl.textContent = "/* ── Clock ── */\n  function tick() {\n    const now = new Date();\n    const t = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });\n    const d = now.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });\n    const cl = document.getElementById('sb-clock');\n    if (cl) cl.textContent = t;\n    const dd = document.getElementById('date-display');\n    if (dd) {\n      const cap = d.charAt(0).toUpperCase() + d.slice(1);\n      dd.textContent = 'KT Tổng hợp · Nguyễn Thị An · ' + cap + ' · ' + t;\n    }\n  }\n  tick();\n  setInterval(tick, 1000);\n\n  /* ── Animate progress bars ── */\n  window.addEventListener('load', () => {\n    document.querySelectorAll('.pbar-fill[data-target]').forEach(bar => {\n      const target = bar.dataset.target + '%';\n      bar.style.width = '0';\n      setTimeout(() => { bar.style.width = target; }, 150);\n    });\n  });\n\n  /* ── Role tabs ── */\n  document.querySelectorAll('.rtab').forEach(tab => {\n    tab.addEventListener('click', function () {\n      document.querySelectorAll('.rtab').forEach(t => t.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });\n\n  /* ── Nav active ── */\n  document.querySelectorAll('.nav-item').forEach(item => {\n    item.addEventListener('click', function () {\n      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });\n\n  /* ── Sidebar active ── */\n  document.querySelectorAll('.sb-item').forEach(item => {\n    item.addEventListener('click', function () {\n      document.querySelectorAll('.sb-item').forEach(i => i.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });";
      document.body.appendChild(scriptEl);
      return () => {
        document.body.removeChild(scriptEl);
      };
    }, []);
  
  return (
    <>
      
      <div className="h-screen w-screen overflow-hidden flex flex-col bg-bg text-text font-sans">
      
      {/* ═══════════════════════ TOP NAV ═══════════════════════ */}
      <nav className="h-[52px] bg-bg2 border-b border-border flex items-center px-4 gap-1 shrink-0 relative z-[100]">
        <a className="flex items-center gap-2 mr-5 no-underline shrink-0" href="#">
          <div className="w-7 h-7 bg-gradient-to-br from-accent to-purple rounded-[6px] flex items-center justify-center text-[13px] font-extrabold text-white tracking-[-0.5px]">KT</div>
          <div>
            <div className="text-[13px] font-bold text-text line-clamp-1 leading-[1.1]">Kế toán Báo chí</div>
            <div className="text-[9px] font-normal text-text3 tracking-[0.5px]">TT24/2024/TT-BTC</div>
          </div>
        </a>
        <div className="w-px h-6 bg-border mx-2 shrink-0"></div>
      
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-accent/15 text-accent2 shrink-0"><i className="ti ti-layout-dashboard"></i> Dashboard</button>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0"><i className="ti ti-settings"></i> Quản trị <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"}}></i></button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Tham số hệ thống</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Tháng hoạt động &amp; Khóa sổ</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Hệ thống tài khoản</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Quản lý người dùng</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Phân quyền</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Danh mục NCC / KH / NV</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Khai báo tỉ giá</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0"><i className="ti ti-notebook"></i> Kế toán TH <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"}}></i></button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Phiếu hạch toán</div>
            <a href="/but-toan-cuoi-ky" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Bút toán cuối kỳ tự động</a>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Sổ nhật ký chung</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Sổ cái / Sổ chi tiết TK</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Bảng cân đối tài khoản</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0"><i className="ti ti-cash"></i> Vốn bằng tiền <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"}}></i></button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <a href="/phieu-thu" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Phiếu thu</a>
            <a href="/phieu-chi" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Phiếu chi / Ủy nhiệm chi</a>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Tạm ứng &amp; Quyết toán</div>
            <a href="/so-quy-tien-mat" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Sổ quỹ tiền mặt</a>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0"><i className="ti ti-building-store"></i> Mua / Bán <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"}}></i></button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Phiếu mua hàng / Dịch vụ</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Hóa đơn bán hàng</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Công nợ phải trả</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Công nợ phải thu</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0"><i className="ti ti-box"></i> Kho / TSCĐ <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"}}></i></button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--cyan)"}}></span>Phiếu nhập / xuất kho</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--cyan)"}}></span>Tồn kho hiện tại</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--cyan)"}}></span>Danh mục TSCĐ</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--cyan)"}}></span>Tính &amp; Kết chuyển khấu hao</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0"><i className="ti ti-news"></i> Báo chí <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"}}></i></button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--yellow)"}}></span>Nhập báo in — Phát hành</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--yellow)"}}></span>Doanh thu quảng cáo</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--yellow)"}}></span>Quỹ công đoàn</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0"><i className="ti ti-chart-bar"></i> Báo cáo <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"}}></i></button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>B01/BCTC — Tình hình tài chính</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>B02/BCTC — Kết quả hoạt động</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Thuế GTGT — Mẫu 01/GTGT</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Phân tích chi phí / lãi lỗ</div>
          </div>
        </div>
      
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0"><i className="ti ti-tool"></i> Tiện ích <span className="bg-red text-white text-[9px] font-bold rounded-lg px-1.5 min-w-[16px] text-center">3</span></button>
      
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-bg3 border border-border rounded-md px-2.5 h-[30px] text-xs text-text2 cursor-pointer hover:border-border2 hover:text-text shrink-0"><i className="ti ti-calendar" style={{"fontSize":"13px"}}></i> T6/2025 ▾</div>
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0"><i className="ti ti-bell"></i><div className="absolute top-[5px] right-[5px] w-1.5 h-1.5 rounded-full bg-red border-[1.5px] border-bg2"></div></div>
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0"><i className="ti ti-search"></i></div>
          <div className="relative group shrink-0" style={{ marginLeft: "auto", position: "relative" }}>
            <div className="flex items-center gap-1.5 px-2 h-[30px] bg-bg3 border border-border rounded-md cursor-pointer hover:border-border2 shrink-0" style={{ marginLeft: 0 }}>
              
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-accent to-purple flex items-center justify-center text-[9px] font-bold text-white">NTA</div>
            <div>
              <div className="text-xs font-medium text-text2">Nguyễn Thị An</div>
              <div className="text-[10px] text-text3 font-mono tracking-[0.3px]">KT Tổng hợp</div>
            </div>
          
            </div>
            <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2" style={{ right: 0, left: "auto" }}>
              <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }}></span>Hồ sơ cá nhân</div>
              <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--yellow)" }}></span>Cài đặt</div>
              <div style={{ height: "1px", background: "var(--border)", margin: "4px 0" }}></div>
              <a href="/" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--red)" }}></span>Đăng xuất
              </a>
            </div>
          </div>
          </div>
          </nav>
      
      {/* ═══════════════════════ BODY ═══════════════════════ */}
      <div className="flex-1 grid grid-cols-[224px_1fr] overflow-hidden">
      
        {/* ── SIDEBAR ── */}
        <aside className="flex flex-col gap-3">
      
          <div className="p-[10px_0] border-b border-border last:border-none">
            <div className="p-[4px_14px_6px] font-mono text-[9px] font-semibold tracking-widest text-text3 uppercase">Việc của tôi</div>
            <div className="flex items-center gap-2 p-[8px_12px] rounded-md text-[12.5px] cursor-pointer transition-all duration-100 bg-accent/12 text-accent2 font-semibold no-underline"><i className="ti ti-inbox"></i> Worklist hôm nay <span className="ml-auto font-mono text-[10px] font-bold p-[1px_6px] rounded-lg min-w-[20px] text-center bg-red/15 text-red2 border border-red/25">7</span></div>
            <div className="flex items-center gap-2 p-[8px_12px] rounded-md text-[12.5px] text-text2 cursor-pointer transition-all duration-100 hover:bg-bg3 hover:text-text no-underline"><i className="ti ti-edit"></i> Phiếu hạch toán <span className="ml-auto font-mono text-[10px] font-bold p-[1px_6px] rounded-lg min-w-[20px] text-center bg-yellow/12 text-yellow border border-yellow/25">3</span></div>
            <div className="flex items-center gap-2 p-[8px_12px] rounded-md text-[12.5px] text-text2 cursor-pointer transition-all duration-100 hover:bg-bg3 hover:text-text no-underline"><i className="ti ti-checklist"></i> Chờ duyệt <span className="ml-auto font-mono text-[10px] font-bold p-[1px_6px] rounded-lg min-w-[20px] text-center bg-red/15 text-red2 border border-red/25">2</span></div>
            <div className="flex items-center gap-2 p-[8px_12px] rounded-md text-[12.5px] text-text2 cursor-pointer transition-all duration-100 hover:bg-bg3 hover:text-text no-underline"><i className="ti ti-history"></i> Đã xử lý hôm nay <span className="ml-auto font-mono text-[10px] font-bold p-[1px_6px] rounded-lg min-w-[20px] text-center bg-green/10 text-green2 border-green/20">9</span></div>
          </div>
      
          <div className="p-[10px_0] border-b border-border last:border-none">
            <div className="p-[4px_14px_6px] font-mono text-[9px] font-semibold tracking-widest text-text3 uppercase">Số dư tức thời</div>
            <div className="p-[8px_14px_10px] flex flex-col gap-2.5">
              <div className="flex flex-col gap-0.75 p-[8px_10px] bg-bg3 border border-border rounded-md">
                <div className="font-mono text-[9px] font-semibold tracking-wider text-text3 uppercase">Quỹ TM VND</div>
                <div className="font-mono text-[15px] font-semibold leading-none" style={{"color":"var(--green2)"}}>56,320,000</div>
                <div className="text-[10px] text-text3">Cập nhật 08:47 · Khớp sổ ✓</div>
              </div>
              <div className="flex flex-col gap-0.75 p-[8px_10px] bg-bg3 border border-border rounded-md">
                <div className="font-mono text-[9px] font-semibold tracking-wider text-text3 uppercase">TK MB Bank VND</div>
                <div className="font-mono text-[15px] font-semibold leading-none" style={{"color":"var(--accent2)"}}>354,870,000</div>
                <div className="text-[10px] text-text3">1234xxxx · 28 GD chờ đối chiếu</div>
              </div>
              <div className="flex flex-col gap-0.75 p-[8px_10px] bg-bg3 border border-border rounded-md" style={{"background":"rgba(16,185,129,0.05)","borderColor":"rgba(16,185,129,0.15)"}}>
                <div className="font-mono text-[9px] font-semibold tracking-wider text-text3 uppercase">Tổng tiền tồn</div>
                <div className="font-mono text-[15px] font-semibold leading-none" style={{"color":"var(--text)"}}>411,190,000</div>
                <div className="text-[10px] text-text3" style={{"color":"var(--green2)"}}>✓ Cân bằng TK 111/112</div>
              </div>
            </div>
          </div>
      
          <div className="p-[10px_0] border-b border-border last:border-none">
            <div className="p-[4px_14px_6px] font-mono text-[9px] font-semibold tracking-widest text-text3 uppercase">Cảnh báo</div>
            <div className="p-[7px_14px] flex items-start gap-2 text-[11.5px] cursor-pointer transition-colors duration-100 hover:bg-bg3">
              <i className="ti ti-alert-circle" style={{"color":"var(--red2)"}}></i>
              <div className="flex-1">
                <div className="text-[11.5px] font-semibold text-text mb-px">NCC quá hạn 35 ngày</div>
                <div className="text-[10px] text-text3 leading-tight">Nhà in Tiến Bộ · 42,100,000 VND</div>
              </div>
              <span className="ml-auto font-mono text-[10px] font-bold p-[1px_6px] rounded-lg min-w-[20px] text-center bg-red/15 text-red2 border border-red/25" style={{"marginLeft":"auto","alignSelf":"flex-start","marginTop":"1px"}}>!</span>
            </div>
            <div className="h-px bg-border m-[2px_14px]"></div>
            <div className="p-[7px_14px] flex items-start gap-2 text-[11.5px] cursor-pointer transition-colors duration-100 hover:bg-bg3">
              <i className="ti ti-clock" style={{"color":"var(--yellow2)"}}></i>
              <div className="flex-1">
                <div className="text-[11.5px] font-semibold text-text mb-px">Tạm ứng chưa quyết toán</div>
                <div className="text-[10px] text-text3 leading-tight">NV002, NV004 · 4,300,000 VND</div>
              </div>
              <span className="ml-auto font-mono text-[10px] font-bold p-[1px_6px] rounded-lg min-w-[20px] text-center bg-yellow/12 text-yellow border border-yellow/25" style={{"marginLeft":"auto","alignSelf":"flex-start","marginTop":"1px"}}>2</span>
            </div>
            <div className="h-px bg-border m-[2px_14px]"></div>
            <div className="p-[7px_14px] flex items-start gap-2 text-[11.5px] cursor-pointer transition-colors duration-100 hover:bg-bg3">
              <i className="ti ti-file-invoice" style={{"color":"var(--accent2)"}}></i>
              <div className="flex-1">
                <div className="text-[11.5px] font-semibold text-text mb-px">Sao kê NH chưa đối chiếu</div>
                <div className="text-[10px] text-text3 leading-tight">MB Bank · 28 giao dịch</div>
              </div>
              <span className="ml-auto font-mono text-[10px] font-bold p-[1px_6px] rounded-lg min-w-[20px] text-center bg-accent/12 text-accent2 border border-accent/20" style={{"marginLeft":"auto","alignSelf":"flex-start","marginTop":"1px"}}>28</span>
            </div>
            <div className="h-px bg-border m-[2px_14px]"></div>
            <div className="p-[7px_14px] flex items-start gap-2 text-[11.5px] cursor-pointer transition-colors duration-100 hover:bg-bg3">
              <i className="ti ti-building" style={{"color":"var(--text3)"}}></i>
              <div className="flex-1">
                <div className="text-[11.5px] font-semibold text-text mb-px">TSCĐ chưa tính KH</div>
                <div className="text-[10px] text-text3 leading-tight">3 tài sản · Tháng 6/2025</div>
              </div>
              <span className="ml-auto font-mono text-[10px] font-bold p-[1px_6px] rounded-lg min-w-[20px] text-center bg-yellow/12 text-yellow border border-yellow/25" style={{"marginLeft":"auto","alignSelf":"flex-start","marginTop":"1px"}}>3</span>
            </div>
          </div>
      
          <div className="p-[10px_0] border-b border-border last:border-none">
            <div className="p-[4px_14px_6px] font-mono text-[9px] font-semibold tracking-widest text-text3 uppercase">Truy cập nhanh</div>
            <div className="flex items-center gap-2 p-[8px_12px] rounded-md text-[12.5px] text-text2 cursor-pointer transition-all duration-100 hover:bg-bg3 hover:text-text no-underline"><i className="ti ti-plus"></i> Lập phiếu hạch toán</div>
            <a href="/phieu-thu" className="flex items-center gap-2 p-[8px_12px] rounded-md text-[12.5px] text-text2 cursor-pointer transition-all duration-100 hover:bg-bg3 hover:text-text no-underline" style={{ textDecoration: "none" }}><i className="ti ti-receipt"></i> Lập phiếu thu</a>
            <a href="/phieu-chi" className="flex items-center gap-2 p-[8px_12px] rounded-md text-[12.5px] text-text2 cursor-pointer transition-all duration-100 hover:bg-bg3 hover:text-text no-underline" style={{ textDecoration: "none" }}><i className="ti ti-receipt-2"></i> Lập phiếu chi</a>
            <div className="flex items-center gap-2 p-[8px_12px] rounded-md text-[12.5px] text-text2 cursor-pointer transition-all duration-100 hover:bg-bg3 hover:text-text no-underline"><i className="ti ti-book"></i> Sổ nhật ký chung</div>
            <div className="flex items-center gap-2 p-[8px_12px] rounded-md text-[12.5px] text-text2 cursor-pointer transition-all duration-100 hover:bg-bg3 hover:text-text no-underline"><i className="ti ti-scale"></i> Bảng cân đối TK</div>
          </div>
      
        </aside>
      
        {/* ── MAIN CONTENT ── */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-[18px_20px_20px] scrollbar-thin scrollbar-thumb-bg4 scrollbar-track-transparent">
      
          {/* Page Header */}
          <div className="flex items-start justify-between pb-3 border-b border-border">
            <div>
              <div className="text-lg font-bold text-text flex items-center gap-2">
                WORKLIST HÔM NAY
                <span className="text-[9.5px] font-semibold tracking-[0.8px] bg-accent/15 text-accent2 border border-accent/30 px-[7px] py-[2px] rounded font-mono">G2 · DASHBOARD</span>
              </div>
              <div className="text-xs text-text3 mt-0.5" id="date-display">KT Tổng hợp · Nguyễn Thị An · {dateStr}</div>
            </div>
            <div className="flex gap-2 items-center">
              <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150"><i className="ti ti-refresh" style={{"fontSize":"13px"}}></i> Làm mới</button>
              <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150"><i className="ti ti-printer" style={{"fontSize":"13px"}}></i> In</button>
            </div>
          </div>
      
          {/* Role Tabs */}
          <div className="flex gap-1.25">
            <button className="p-[4px_14px] rounded-[5px] border font-mono text-[11px] font-medium cursor-pointer transition-all duration-120 text-accent2 border-accent/40 bg-accent/8" data-role="kth">KT Tổng hợp</button>
            <button className="p-[4px_14px] rounded-[5px] border border-border font-mono text-[11px] font-medium text-text3 cursor-pointer transition-all duration-120 hover:text-text2 hover:border-border2" data-role="tq">Thủ quỹ</button>
            <button className="p-[4px_14px] rounded-[5px] border border-border font-mono text-[11px] font-medium text-text3 cursor-pointer transition-all duration-120 hover:text-text2 hover:border-border2" data-role="cn">KT Công nợ</button>
            <button className="p-[4px_14px] rounded-[5px] border border-border font-mono text-[11px] font-medium text-text3 cursor-pointer transition-all duration-120 hover:text-text2 hover:border-border2" data-role="ktt">KT trưởng</button>
          </div>
      
          {/* ROW 1: 4 KPI nhanh */}
          <div className="grid grid-cols-4 gap-2.5">
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent border-t-2 border-t-red">
              <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5"><i className="ti ti-urgent" style={{"fontSize":"11px"}}></i> Việc cần xử lý</div>
              <div className="font-mono text-2xl font-bold text-red2 leading-none mb-1.25">7</div>
              <div className="text-[11px] text-text3 flex items-center gap-1.5"><span className="text-red2">3 quá hạn</span> · 4 hôm nay</div>
            </div>
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent border-t-2 border-t-yellow">
              <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5"><i className="ti ti-clock-pause" style={{"fontSize":"11px"}}></i> Chờ duyệt</div>
              <div className="font-mono text-2xl font-bold text-yellow leading-none mb-1.25">2</div>
              <div className="text-[11px] text-text3 flex items-center gap-1.5"><span className="text-yellow2">PC-0312 · PT-0044</span></div>
            </div>
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent border-t-2 border-t-accent">
              <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5"><i className="ti ti-file-check" style={{"fontSize":"11px"}}></i> CT nhập hôm nay</div>
              <div className="font-mono text-2xl font-bold text-text leading-none mb-1.25">12</div>
              <div className="text-[11px] text-text3 flex items-center gap-1.5">9 đã duyệt · <span className="text-yellow2">3 nháp</span></div>
            </div>
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent border-t-2 border-t-green">
              <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5"><i className="ti ti-calendar-check" style={{"fontSize":"11px"}}></i> Tháng đang mở</div>
              <div className="font-mono text-2xl font-bold text-green2 leading-none mb-1.25" style={{"fontSize":"18px","paddingTop":"3px"}}>T6/2025</div>
              <div className="text-[11px] text-text3 flex items-center gap-1.5" style={{"marginTop":"3px"}}><span className="text-green2">● ĐANG MỞ</span> · Deadline 15/07</div>
            </div>
          </div>
      
          {/* ROW 2: Worklist + Sidebar phải */}
          <div className="grid grid-cols-[2fr_1fr] gap-3.5 mb-3.5">
      
            {/* Worklist chính */}
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
              <div className="flex items-center justify-between mb-2.5">
                <h3>Worklist cá nhân — cần xử lý hôm nay</h3>
                <a href="#">Xem tất cả →</a>
              </div>
              <div className="flex flex-col gap-2">
      
                <div className="flex items-center justify-between p-3 bg-bg3 border border-border border-l-[3px] border-l-red rounded-lg cursor-pointer transition-all duration-100 hover:bg-bg4 hover:border-border2">
                  <div className="font-mono text-xs font-semibold text-red2">PC-0312</div>
                  <div className="flex-1 mx-3">
                    <div className="text-xs font-semibold text-text mb-[2px]">Phiếu chi chờ duyệt cấp 2 — GĐ Lê Quốc Minh</div>
                    <div className="text-[10.5px] text-text3">Chi phí sản xuất báo T6 · 35,000,000 VND · Đã chờ 2 ngày</div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-text3 mb-[3px]">hôm qua</span>
                    <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full bg-red/15 text-red2">Quá hạn</span>
                  </div>
                </div>
      
                <div className="flex items-center justify-between p-3 bg-bg3 border border-border border-l-[3px] border-l-red rounded-lg cursor-pointer transition-all duration-100 hover:bg-bg4 hover:border-border2">
                  <div className="font-mono text-xs font-semibold text-red2">TU-NV002</div>
                  <div className="flex-1 mx-3">
                    <div className="text-xs font-semibold text-text mb-[2px]">Tạm ứng chưa quyết toán — Trần Văn B</div>
                    <div className="text-[10.5px] text-text3">Tạm ứng từ 12/05 · 2,800,000 VND · 24 ngày chưa quyết toán</div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-text3 mb-[3px]">24 ngày</span>
                    <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full bg-red/15 text-red2">Nhắc nhở</span>
                  </div>
                </div>
      
                <div className="flex items-center justify-between p-3 bg-bg3 border border-border border-l-[3px] border-l-border rounded-lg cursor-pointer transition-all duration-100 hover:bg-bg4 hover:border-border2 border-l-[3px] border-l-yellow">
                  <div className="font-mono text-xs font-semibold text-yellow">HT-0158</div>
                  <div className="flex-1 mx-3">
                    <div className="text-xs font-semibold text-text mb-[2px]">Phiếu hạch toán nháp — Chi phí điện nước T6</div>
                    <div className="text-[10.5px] text-text3">Thiếu hóa đơn đầu vào · Cần bổ sung trước khi duyệt</div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-text3 mb-[3px]">hôm nay</span>
                    <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full bg-yellow/15 text-yellow">Nháp</span>
                  </div>
                </div>
      
                <div className="flex items-center justify-between p-3 bg-bg3 border border-border border-l-[3px] border-l-border rounded-lg cursor-pointer transition-all duration-100 hover:bg-bg4 hover:border-border2 border-l-[3px] border-l-yellow">
                  <div className="font-mono text-xs font-semibold text-yellow">NH-T6</div>
                  <div className="flex-1 mx-3">
                    <div className="text-xs font-semibold text-text mb-[2px]">Đối chiếu sao kê ngân hàng tháng 6</div>
                    <div className="text-[10.5px] text-text3">MB Bank · 28 giao dịch chưa ghép · Import ngày 31/05</div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-text3 mb-[3px]">09:00</span>
                    <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full bg-yellow/15 text-yellow">Chờ xử lý</span>
                  </div>
                </div>
      
                <div className="flex items-center justify-between p-3 bg-bg3 border border-border border-l-[3px] border-l-border rounded-lg cursor-pointer transition-all duration-100 hover:bg-bg4 hover:border-border2 border-l-[3px] border-l-accent">
                  <div className="font-mono text-xs font-semibold text-text text-accent2">KH-T6</div>
                  <div className="flex-1 mx-3">
                    <div className="text-xs font-semibold text-text mb-[2px]">Khấu hao TSCĐ tháng 6 chưa tính</div>
                    <div className="text-[10.5px] text-text3">3 tài sản · TS001, TS008, TS014 · Cần tạo bút toán kết chuyển</div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-text3 mb-[3px]">hôm nay</span>
                    <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full bg-accent/12 text-accent2 border border-accent/20">Định kỳ</span>
                  </div>
                </div>
      
                <div className="flex items-center justify-between p-3 bg-bg3 border border-border border-l-[3px] border-l-border rounded-lg cursor-pointer transition-all duration-100 hover:bg-bg4 hover:border-border2 border-l-[3px] border-l-accent">
                  <div className="font-mono text-xs font-semibold text-text text-accent2">PT-0044</div>
                  <div className="flex-1 mx-3">
                    <div className="text-xs font-semibold text-text mb-[2px]">Phiếu thu chờ xác nhận — Cty XYZ Truyền thông</div>
                    <div className="text-[10.5px] text-text3">Thu QC tháng 6 · 22,000,000 VND · Đã nhận TK, chờ lập phiếu</div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-text3 mb-[3px]">08:15</span>
                    <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full bg-accent/12 text-accent2 border border-accent/20">Nhắc</span>
                  </div>
                </div>
      
                <div className="flex items-center justify-between p-3 bg-bg3 border border-border border-l-[3px] border-l-border rounded-lg cursor-pointer transition-all duration-100 hover:bg-bg4 hover:border-border2 bg-green/10 text-green2 border border-green/25">
                  <div className="font-mono text-xs font-semibold text-text text-text3">BTK-T5</div>
                  <div className="flex-1 mx-3">
                    <div className="text-xs font-semibold text-text mb-[2px]">Bút toán cuối kỳ tháng 5 — Kiểm tra chênh lệch</div>
                    <div className="text-[10.5px] text-text3">KC doanh thu / chi phí · Chênh lệch +2,300 VND đã xử lý</div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-text3 mb-[3px]">hôm qua</span>
                    <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full bg-text3/12 text-text3 border border-text3/20">Đã xong</span>
                  </div>
                </div>
      
              </div>
            </div>
      
            {/* Cột phải: Tiền tồn + Công nợ */}
            <div style={{"display":"flex","flexDirection":"column","gap":"10px"}}>
      
              <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
                <div className="flex items-center justify-between mb-2.5">
                  <h3>Quỹ &amp; Ngân hàng</h3>
                  <a href="#">Sổ quỹ →</a>
                </div>
                <div className="p-[9px_11px] bg-bg3 border border-border rounded-md mb-1.5 last:mb-0">
                  <div className="font-mono text-[9px] font-semibold tracking-wider uppercase text-text3 mb-1">Quỹ TM VND</div>
                  <div className="font-mono text-base font-bold leading-none" style={{"color":"var(--green2)"}}>56,320,000</div>
                  <div className="text-[10px] text-text3 mt-0.75">Thu hôm nay: +0 · Chi: -0</div>
                </div>
                <div className="p-[9px_11px] bg-bg3 border border-border rounded-md mb-1.5 last:mb-0">
                  <div className="font-mono text-[9px] font-semibold tracking-wider uppercase text-text3 mb-1">TK MB Bank VND</div>
                  <div className="font-mono text-base font-bold leading-none" style={{"color":"var(--accent2)"}}>354,870,000</div>
                  <div className="text-[10px] text-text3 mt-0.75">28 GD chưa đối chiếu</div>
                </div>
                <div className="p-[9px_11px] border rounded-md mb-1.5 last:mb-0 bg-green/5 border-green/15">
                  <div className="font-mono text-[9px] font-semibold tracking-wider uppercase text-text3 mb-1">Tổng tiền tồn</div>
                  <div className="font-mono text-base font-bold leading-none" style={{"color":"var(--text)"}}>411,190,000</div>
                  <div className="text-[10px] text-text3 mt-0.75" style={{"color":"var(--green2)"}}>✓ Khớp sổ cái TK 111/112</div>
                </div>
              </div>
      
              <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
                <div className="flex items-center justify-between mb-2.5">
                  <h3>Công nợ phải thu</h3>
                  <a href="#">Chi tiết →</a>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center justify-between py-1.5 border-b border-border text-xs">
                    <span className="text-text2">Tổng phải thu</span>
                    <span className="font-mono text-xs font-semibold text-text">89,400,000</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-border text-xs">
                    <span className="text-text2" style={{"color":"var(--red2)"}}>Quá hạn</span>
                    <span className="font-mono text-xs font-semibold text-text" style={{"color":"var(--red2)"}}>12 HĐ</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-border text-xs">
                    <span className="text-text2">Đến hạn tuần này</span>
                    <span className="font-mono text-xs font-semibold text-text" style={{"color":"var(--yellow2)"}}>3 HĐ</span>
                  </div>
                </div>
                <div className="mt-2.5">
                  <div className="h-[3px] bg-bg4 rounded-[3px] overflow-hidden mb-1"><div className="h-full rounded-[3px] transition-all duration-[900ms] ease-out bg-gradient-to-r from-accent to-cyan" style={{"width":"0%"}} data-target="60"></div></div>
                  <div className="flex justify-between font-mono text-[10px] text-text3"><span>5 khách hàng</span><span className="text-yellow2">60% tổng phải thu</span></div>
                </div>
              </div>
      
            </div>
          </div>
      
          {/* ROW 3: Tháng kế toán + Queue duyệt */}
          <div className="grid grid-cols-2 gap-2.5">
      
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
              <div className="flex items-center justify-between mb-2.5">
                <h3>Trạng thái tháng kế toán 2025</h3>
                <a href="#">Quản lý →</a>
              </div>
              <div className="grid grid-cols-6 gap-1.25">
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] cursor-pointer transition-all duration-[120ms] hover:border-border2 bg-green/4"><div className="font-mono text-[9.5px] text-text3 mb-1">T1</div><div className="text-[10px] font-semibold">Đã khóa</div></div>
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] cursor-pointer transition-all duration-[120ms] hover:border-border2 bg-green/4"><div className="font-mono text-[9.5px] text-text3 mb-1">T2</div><div className="text-[10px] font-semibold">Đã khóa</div></div>
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] cursor-pointer transition-all duration-[120ms] hover:border-border2 bg-green/4"><div className="font-mono text-[9.5px] text-text3 mb-1">T3</div><div className="text-[10px] font-semibold">Đã khóa</div></div>
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] cursor-pointer transition-all duration-[120ms] hover:border-border2 bg-green/4"><div className="font-mono text-[9.5px] text-text3 mb-1">T4</div><div className="text-[10px] font-semibold">Đã khóa</div></div>
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] cursor-pointer transition-all duration-[120ms] hover:border-border2 bg-green/4"><div className="font-mono text-[9.5px] text-text3 mb-1">T5</div><div className="text-[10px] font-semibold">Đã khóa</div></div>
                <div className="p-[8px_5px] text-center rounded-[5px] cursor-pointer transition-all duration-[120ms] bg-accent/7 border border-accent/30 text-accent2"><div className="font-mono text-[9.5px] text-text3 mb-1">T6 ◀</div><div className="text-[10px] font-semibold">Đang mở</div></div>
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] transition-all duration-[120ms] opacity-30 cursor-default"><div className="font-mono text-[9.5px] text-text3 mb-1">T7</div><div className="text-[10px] font-semibold">—</div></div>
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] transition-all duration-[120ms] opacity-30 cursor-default"><div className="font-mono text-[9.5px] text-text3 mb-1">T8</div><div className="text-[10px] font-semibold">—</div></div>
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] transition-all duration-[120ms] opacity-30 cursor-default"><div className="font-mono text-[9.5px] text-text3 mb-1">T9</div><div className="text-[10px] font-semibold">—</div></div>
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] transition-all duration-[120ms] opacity-30 cursor-default"><div className="font-mono text-[9.5px] text-text3 mb-1">T10</div><div className="text-[10px] font-semibold">—</div></div>
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] transition-all duration-[120ms] opacity-30 cursor-default"><div className="font-mono text-[9.5px] text-text3 mb-1">T11</div><div className="text-[10px] font-semibold">—</div></div>
                <div className="p-[8px_5px] text-center border border-border rounded-[5px] transition-all duration-[120ms] opacity-30 cursor-default"><div className="font-mono text-[9.5px] text-text3 mb-1">T12</div><div className="text-[10px] font-semibold">—</div></div>
              </div>
              <div style={{"marginTop":"10px","display":"flex","gap":"18px","fontFamily":"var(--mono)","fontSize":"10px","color":"var(--text3)"}}>
                <span><span style={{"color":"var(--green2)"}}>●</span> Đã khóa: 5</span>
                <span><span style={{"color":"var(--accent2)"}}>●</span> Đang mở: T6/2025</span>
                <span><span style={{"color":"var(--text3)"}}>●</span> Chưa mở: 6</span>
                <span style={{"marginLeft":"auto","color":"var(--text3)"}}>Năm tài chính 2025</span>
              </div>
            </div>
      
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
              <div className="flex items-center justify-between mb-2.5">
                <h3>Phiếu đang chờ duyệt</h3>
                <a href="#">Xem queue →</a>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 py-2 border-b border-border text-xs cursor-pointer transition-colors duration-100 hover:bg-white/[0.02] hover:rounded hover:pl-1.5">
                  <div className="font-mono text-[11px] min-width-[68px] shrink-0" style={{"color":"var(--red2)"}}>PC-0312</div>
                  <div className="flex-1 text-text2 truncate">Chi CP sản xuất báo T6</div>
                  <div className="font-mono text-[11.5px] font-semibold text-text text-right min-w-[82px]">35,000,000</div>
                  <div className="font-mono text-[10px] text-text3 min-w-[44px] text-right" style={{"color":"var(--red2)"}}>2 ngày</div>
                </div>
                <div className="flex items-center gap-2 py-2 border-b border-border text-xs cursor-pointer transition-colors duration-100 hover:bg-white/[0.02] hover:rounded hover:pl-1.5">
                  <div className="font-mono text-[11px] min-width-[68px] shrink-0" style={{"color":"var(--yellow2)"}}>PT-0044</div>
                  <div className="flex-1 text-text2 truncate">Thu QC — Cty XYZ Truyền thông</div>
                  <div className="font-mono text-[11.5px] font-semibold text-text text-right min-w-[82px]">22,000,000</div>
                  <div className="font-mono text-[10px] text-text3 min-w-[44px] text-right">hôm nay</div>
                </div>
                <div className="flex items-center gap-2 py-2 border-b border-border text-xs cursor-pointer transition-colors duration-100 hover:bg-white/[0.02] hover:rounded hover:pl-1.5">
                  <div className="font-mono text-[11px] min-width-[68px] shrink-0" style={{"color":"var(--text2)"}}>UNC-018</div>
                  <div className="flex-1 text-text2 truncate">Chuyển khoản NCC Nhà in Tiến Bộ</div>
                  <div className="font-mono text-[11.5px] font-semibold text-text text-right min-w-[82px]">18,500,000</div>
                  <div className="font-mono text-[10px] text-text3 min-w-[44px] text-right">hôm nay</div>
                </div>
              </div>
              <div style={{"marginTop":"10px","paddingTop":"8px","borderTop":"1px solid var(--border)","fontFamily":"var(--mono)","fontSize":"10.5px","color":"var(--text3)"}}>
                Tổng: <span style={{"color":"var(--yellow2)","fontWeight":"600"}}>75,500,000 VND</span>
                 ·  Người ký: <span style={{"color":"var(--text2)"}}>GĐ Lê Quốc Minh</span>
              </div>
            </div>
      
          </div>
      
        </main>
      </div>
      
      {/* ═══════════════════════ STATUS BAR ═══════════════════════ */}
      <div className="h-7 bg-bg2 border-t border-border flex items-center px-4 gap-0 shrink-0 relative z-[100]">
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0"><span className="text-text2">KT Tổng hợp</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0">Tháng: <span className="text-accent2">T6/2025 ĐANG MỞ</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0">TK 111/112: <span className="text-green2">Cân bằng ✓</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0">CT hôm nay: <span className="text-text2">12</span> · Nháp: <span className="text-yellow">3</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0">Chờ duyệt: <span className="text-red2">2 phiếu</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0">Phải trả quá hạn: <span className="text-red2">42.1 Tr</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0">USD/VND: <span className="text-accent2">25,840</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="w-[7px] h-[7px] rounded-full bg-green animate-pulse"></div>
          <span id="sb-clock">{timeStr}</span>
        </div>
      </div>
      
      </div>{/* .shell */}
      
      
      
    </>
  );
}
