/* eslint-disable no-undef */
"use client";

import { useState, useEffect } from "react";
import "./page.css";

export default function DashboardKeToanTongHopPage() {
  
    useEffect(() => {
      const scriptEl = document.createElement('script');
      scriptEl.textContent = "function tick() {\n    const now = new Date();\n    document.getElementById('clock').textContent =\n      now.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});\n    document.getElementById('upd-time').textContent =\n      now.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});\n  }\n  tick(); setInterval(tick, 1000);\n\n  document.querySelectorAll('.ctab').forEach(tab => {\n    tab.addEventListener('click', function() {\n      this.closest('.card').querySelectorAll('.ctab').forEach(t => t.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });\n\n  window.addEventListener('load', () => {\n    document.querySelectorAll('.prog-f').forEach(bar => {\n      const target = bar.style.width;\n      bar.style.width = '0';\n      setTimeout(() => { bar.style.width = target; }, 150);\n    });\n  });";
      document.body.appendChild(scriptEl);
      return () => {
        document.body.removeChild(scriptEl);
      };
    }, []);
  
  return (
    <>
      
      
      {/* NAV */}
      <nav className="h-[52px] bg-bg2 border-b border-border flex items-center px-4 gap-1 shrink-0 relative z-[100]">
        <a className="flex items-center gap-2 mr-5 no-underline shrink-0" href="#">
          <div className="w-7 h-7 bg-gradient-to-br from-accent to-purple rounded-[6px] flex items-center justify-center text-[13px] font-extrabold text-white tracking-[-0.5px]">KT</div>
          <div>
            <div className="text-[13px] font-bold text-text line-clamp-1 leading-[1.1]">Kế toán Báo chí</div>
            <div className="text-[9px] font-normal text-text3 tracking-[0.5px]">TT24/2024/TT-BTC</div>
          </div>
        </a>
        <div className="w-px h-6 bg-border mx-2 shrink-0"></div>
      
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-accent/15 text-accent2 shrink-0">⊞ Dashboard</button>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">🗂 Quản trị ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Tham số hệ thống</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Tháng hoạt động & Khóa sổ</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Hệ thống tài khoản</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Quản lý người dùng</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Phân quyền chức năng</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Khai báo tỉ giá</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">📒 Kế toán TH ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Phiếu hạch toán</div>
            <a href="/but-toan-cuoi-ky" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Bút toán cuối kỳ</a>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Sổ nhật ký chung</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Sổ cái / Chi tiết TK</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Bảng cân đối TK</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">💵 Vốn bằng tiền ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <a href="/phieu-thu" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Phiếu thu</a>
            <a href="/phieu-chi" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Phiếu chi / UNC</a>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Tạm ứng</div>
            <a href="/so-quy-tien-mat" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Sổ quỹ</a>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">🛒 Mua / Bán ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Phiếu mua hàng</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Hóa đơn bán hàng</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Công nợ phải trả</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Công nợ phải thu</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">📦 Kho / TSCĐ ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--cyan)"}}></span>Phiếu nhập / xuất kho</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--cyan)"}}></span>Tồn kho hiện tại</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--cyan)"}}></span>Danh mục TSCĐ</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--cyan)"}}></span>Tính khấu hao</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">🗞 Báo chí ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--yellow)"}}></span>Nhập báo in — Phát hành</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--yellow)"}}></span>Doanh thu quảng cáo</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--yellow)"}}></span>Quỹ công đoàn</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">📊 Báo cáo ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>BCTC — B01/B02</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Thuế GTGT</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Phân tích chi phí</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Phân tích lãi lỗ</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Dashboard KPI</div>
          </div>
        </div>
      
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">⚙ Tiện ích <span className="bg-red text-white text-[9px] font-bold rounded-lg px-1.5 min-w-[16px] text-center">2</span></button>
      
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-bg3 border border-border rounded-md px-2.5 h-[30px] text-xs text-text2 cursor-pointer hover:border-border2 hover:text-text shrink-0">📅 Tháng 5/2025 ▾</div>
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0">🔔 <div className="absolute top-[5px] right-[5px] w-1.5 h-1.5 rounded-full bg-red border-[1.5px] border-bg2"></div></div>
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0">🔍</div>
          <div className="relative group shrink-0" style={{ marginLeft: "auto", position: "relative" }}>
            <div className="flex items-center gap-1.5 px-2 h-[30px] bg-bg3 border border-border rounded-md cursor-pointer hover:border-border2 shrink-0" style={{ marginLeft: 0 }}>
              
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-accent to-purple flex items-center justify-center text-[9px] font-bold text-white">NG</div>
            <span className="text-xs font-medium text-text2">Nguyễn Thị An — KT Tổng hợp</span>
          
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
      
      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-[18px_20px_20px] scrollbar-thin scrollbar-thumb-bg4 scrollbar-track-transparent">
      
        {/* HEADER */}
        <div className="flex items-start justify-between mb-[18px]">
          <div>
            <div className="text-lg font-bold text-text flex items-center gap-2">
              Trang Chủ — Kế Toán Tổng Hợp
              <span className="text-[10px] font-semibold tracking-[0.8px] bg-accent/15 text-accent2 border border-accent/30 px-2 py-0.5 rounded font-mono">HOME</span>
            </div>
            <div className="text-xs text-text3 mt-0.5">Thứ Tư, 04/06/2025 · Tháng kỳ 5/2025 · Cập nhật <span id="upd-time">--:--</span> · TT24/2024/TT-BTC</div>
          </div>
          <div className="flex gap-2 items-center">
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150">↻ Làm mới</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150">📅 Đổi kỳ</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none bg-accent text-white hover:bg-blue-600 transition-all duration-150">+ Phiếu hạch toán</button>
          </div>
        </div>
      
        {/* ══ BLOCK 1: TỒN QUỸ & NGÂN HÀNG ══ */}
        {/* Row: 5 KPI mini */}
        <div className="grid grid-cols-5 gap-3.5 mb-3.5">
          {/* Tiền mặt */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--cyan)"}}>
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-1.5 flex items-center justify-between">Tiền Mặt VND (111)</div>
            <div className="text-[22px] font-extrabold font-mono text-text leading-none mb-1">56.3<span className="text-[10px] text-text3 font-normal ml-0.25">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5"><span className="text-red2">▼ 3.1Tr</span> so hôm qua</div>
            <div className="flex items-end gap-[2px] h-7 mt-2">
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col bg-green/35" style={{"height":"50%"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col bg-green/35" style={{"height":"65%"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col bg-green/35" style={{"height":"58%"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col bg-green/35" style={{"height":"72%"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col bg-green/35" style={{"height":"80%"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col bg-green" style={{"height":"70%"}}></div>
            </div>
          </div>
          {/* NH NSNN */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--accent)"}}>
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-1.5 flex items-center justify-between">TK NH — NSNN (1121)</div>
            <div className="text-[22px] font-extrabold font-mono text-text leading-none mb-1">198.4<span className="text-[10px] text-text3 font-normal ml-0.25">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5"><span className="text-green2">▲ 45Tr</span> nhận từ NS hôm qua</div>
            <div className="flex items-end gap-[2px] h-7 mt-2">
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col" style={{"height":"45%"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col" style={{"height":"52%"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col" style={{"height":"48%"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col" style={{"height":"60%"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col bg-accent" style={{"height":"95%"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col bg-accent" style={{"height":"88%"}}></div>
            </div>
          </div>
          {/* NH HĐ */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--purple)"}}>
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-1.5 flex items-center justify-between">TK NH — Hoạt động (1122)</div>
            <div className="text-[22px] font-extrabold font-mono text-text leading-none mb-1">156.5<span className="text-[10px] text-text3 font-normal ml-0.25">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5" style={{"color":"var(--text3)"}}>Ổn định · hôm qua: 159.2Tr</div>
            <div className="flex items-end gap-[2px] h-7 mt-2">
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col" style={{"height":"80%","background":"rgba(139,92,246,0.35)"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col" style={{"height":"75%","background":"rgba(139,92,246,0.35)"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col" style={{"height":"82%","background":"rgba(139,92,246,0.35)"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col" style={{"height":"79%","background":"rgba(139,92,246,0.35)"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col" style={{"height":"85%","background":"rgba(139,92,246,0.35)"}}></div>
              <div className="w-[220px] bg-bg2 border-r border-border shrink-0 flex flex-col" style={{"height":"78%","background":"var(--purple)"}}></div>
            </div>
          </div>
          {/* Tổng tồn */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--green)","background":"linear-gradient(135deg,rgba(16,185,129,0.06),transparent)"}}>
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-1.5 flex items-center justify-between">Tổng Tồn Quỹ (TM + NH)</div>
            <div className="text-[22px] font-extrabold font-mono text-text leading-none mb-1" style={{"color":"var(--green2)"}}>411.2<span className="text-[10px] text-text3 font-normal ml-0.25">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5"><span className="text-green2">▲ 41.9Tr</span> so hôm qua</div>
            <div style={{"marginTop":"9px","display":"flex","gap":"4px","alignItems":"center"}}>
              <div style={{"flex":"56","height":"5px","background":"var(--cyan)","borderRadius":"3px 0 0 3px"}}></div>
              <div style={{"flex":"198","height":"5px","background":"var(--accent)"}}></div>
              <div style={{"flex":"156","height":"5px","background":"var(--purple)","borderRadius":"0 3px 3px 0"}}></div>
            </div>
            <div style={{"display":"flex","justifyContent":"space-between","marginTop":"3px","fontSize":"9px","color":"var(--text3)"}}>
              <span>TM 13.7%</span><span>NH-NS 48.3%</span><span>NH-HĐ 38.0%</span>
            </div>
          </div>
          {/* Tỉ giá */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--yellow)"}}>
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-1.5 flex items-center justify-between">Tỉ Giá USD/VND</div>
            <div className="text-[22px] font-extrabold font-mono text-text leading-none mb-1" style={{"color":"var(--yellow2)"}}>25,840</div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5"><span className="text-green2">▲ 120</span> so ngày trước</div>
            <div style={{"marginTop":"10px","fontSize":"11px","color":"var(--text3)"}}>
              <div style={{"display":"flex","justifyContent":"space-between","marginBottom":"3px"}}>
                <span>EUR/VND</span><span style={{"color":"var(--text2)","fontFamily":"var(--mono)"}}>27,450</span>
              </div>
              <div style={{"display":"flex","justifyContent":"space-between"}}>
                <span>TM NT tồn</span><span style={{"color":"var(--yellow2)","fontFamily":"var(--mono)"}}>12,500 USD</span>
              </div>
            </div>
          </div>
        </div>
      
        {/* ══ BLOCK 2 + 3 + 4: INBOX | KH vs TH | DEADLINE ══ */}
        <div className="grid grid-cols-[2fr_1fr_1fr] gap-3.5 mb-3.5">
      
          {/* BLOCK 2: VIỆC CẦN LÀM HÔM NAY (inbox) */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5">
              <h3 style={{"-Accent":"var(--red)"}}>Việc Cần Làm Hôm Nay</h3>
              <div className="flex gap-2 items-center">
                <span style={{"fontSize":"10px","padding":"2px 8px","borderRadius":"10px","background":"rgba(239,68,68,0.15)","color":"var(--red2)","fontWeight":"700"}}>7 việc</span>
                <a>Tất cả →</a>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-start gap-2.5 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-red cursor-pointer transition-colors duration-150 hover:bg-bg4">
                <span className="text-sm shrink-0 mt-[1px]">🔴</span>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-text leading-tight">Phê duyệt phiếu chi PC-0314 — 42,000,000 VND</div>
                  <div className="text-[11px] text-text2 mt-0.5 leading-normal">NCC Nhà in Tiến Bộ · Thanh toán tiền in ấn T4 còn nợ · GĐ Lê Quốc Minh chờ ký</div>
                  <div className="text-[10px] text-text3 mt-0.75 font-mono">Chờ 2 ngày · Hết hạn: 05/06/2025</div>
                </div>
                <span className="shrink-0 text-[9.5px] font-bold tracking-[0.4px] p-[2px_7px] rounded-xl whitespace-nowrap self-center bg-red/15 text-red2">QUÁ HẠN</span>
              </div>
              <div className="flex items-start gap-2.5 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-yellow cursor-pointer transition-colors duration-150 hover:bg-bg4">
                <span className="text-sm shrink-0 mt-[1px]">🟡</span>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-text leading-tight">3 phiếu thu chờ duyệt cấp 2</div>
                  <div className="text-[11px] text-text2 mt-0.5 leading-normal">PT-0041 (15Tr), PT-0044 (22Tr), PT-0045 (8Tr) · Tổng: 45,000,000 VND</div>
                  <div className="text-[10px] text-text3 mt-0.75 font-mono">Nhập sáng nay · Duyệt trước 17:00</div>
                </div>
                <span className="shrink-0 text-[9.5px] font-bold tracking-[0.4px] p-[2px_7px] rounded-xl whitespace-nowrap self-center bg-yellow/15 text-yellow2">CHỜ DUYỆT</span>
              </div>
              <div className="flex items-start gap-2.5 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-yellow cursor-pointer transition-colors duration-150 hover:bg-bg4">
                <span className="text-sm shrink-0 mt-[1px]">🟡</span>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-text leading-tight">28 giao dịch NH chưa đối chiếu — MB Bank</div>
                  <div className="text-[11px] text-text2 mt-0.5 leading-normal">Sao kê ngày 03/06/2025 · Chưa import & hạch toán</div>
                  <div className="text-[10px] text-text3 mt-0.75 font-mono">Import sáng nay lúc 09:15</div>
                </div>
                <span className="shrink-0 text-[9.5px] font-bold tracking-[0.4px] p-[2px_7px] rounded-xl whitespace-nowrap self-center bg-yellow/15 text-yellow2">CẦN XỬ LÝ</span>
              </div>
              <div className="flex items-start gap-2.5 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-accent cursor-pointer transition-colors duration-150 hover:bg-bg4">
                <span className="text-sm shrink-0 mt-[1px]">🔵</span>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-text leading-tight">Chạy bút toán khấu hao T5/2025</div>
                  <div className="text-[11px] text-text2 mt-0.5 leading-normal">3 TSCĐ chưa tính KH tháng 5 · TS001, TS003, TS007</div>
                  <div className="text-[10px] text-text3 mt-0.75 font-mono">Thực hiện: Module TSCĐ → Tính KH</div>
                </div>
                <span className="shrink-0 text-[9.5px] font-bold tracking-[0.4px] p-[2px_7px] rounded-xl whitespace-nowrap self-center bg-accent/15 text-accent2">CHƯA CHẠY</span>
              </div>
              <div className="flex items-start gap-2.5 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-accent cursor-pointer transition-colors duration-150 hover:bg-bg4">
                <span className="text-sm shrink-0 mt-[1px]">🔵</span>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-text leading-tight">2 nhân viên có tạm ứng quá hạn thanh toán</div>
                  <div className="text-[11px] text-text2 mt-0.5 leading-normal">NV002 — Trần Minh (3,200,000) · NV004 — Lê Hoa (1,100,000) · Quá 18 ngày</div>
                  <div className="text-[10px] text-text3 mt-0.75 font-mono">Liên hệ nhắc nhở hoặc hạch toán thu hồi</div>
                </div>
                <span className="shrink-0 text-[9.5px] font-bold tracking-[0.4px] p-[2px_7px] rounded-xl whitespace-nowrap self-center bg-accent/15 text-accent2">TẠM ỨNG</span>
              </div>
              <div className="flex items-start gap-2.5 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-green cursor-pointer transition-colors duration-150 hover:bg-bg4">
                <span className="text-sm shrink-0 mt-[1px]">🟢</span>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-text leading-tight">Bảng lương T5/2025 — đã duyệt, chờ chi</div>
                  <div className="text-[11px] text-text2 mt-0.5 leading-normal">Tổng lương net: 178,400,000 VND · Ngày chi: 05/06</div>
                  <div className="text-[10px] text-text3 mt-0.75 font-mono">Lập UNC chuyển khoản sau khi GĐ ký</div>
                </div>
                <span className="shrink-0 text-[9.5px] font-bold tracking-[0.4px] p-[2px_7px] rounded-xl whitespace-nowrap self-center bg-green/15 text-green2">SẴN SÀNG</span>
              </div>
              <div className="flex items-start gap-2.5 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-yellow cursor-pointer transition-colors duration-150 hover:bg-bg4">
                <span className="text-sm shrink-0 mt-[1px]">🟡</span>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-text leading-tight">Hóa đơn đầu vào T5 chưa hạch toán: 6 HĐ</div>
                  <div className="text-[11px] text-text2 mt-0.5 leading-normal">NCC: Công ty điện, NCC Văn phòng phẩm, NCC cước viễn thông</div>
                  <div className="text-[10px] text-text3 mt-0.75 font-mono">Kiểm tra trùng khớp với sổ mua hàng</div>
                </div>
                <span className="shrink-0 text-[9.5px] font-bold tracking-[0.4px] p-[2px_7px] rounded-xl whitespace-nowrap self-center bg-yellow/15 text-yellow2">CẦN NHẬP</span>
              </div>
            </div>
          </div>
      
          {/* BLOCK 3: KH vs TH THÁNG + CÔNG NỢ */}
          <div style={{"display":"flex","flexDirection":"column","gap":"12px"}}>
      
            {/* KH vs TH mini */}
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"flex":"1"}}>
              <div className="flex items-center justify-between mb-2.5">
                <h3>KH vs TH Tháng 5/2025</h3>
                <a>Chi tiết →</a>
              </div>
              <table className="w-full border-collapse text-xs">
                <thead className="bg-bg3/40"><tr>
                  <th className="text-left bg-bg3/40 p-2 text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border">Chỉ tiêu</th>
                  <th className="text-left bg-bg3/40 p-2 text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border">KH</th>
                  <th className="text-left bg-bg3/40 p-2 text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border">TH</th>
                  <th className="text-left bg-bg3/40 p-2 text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border">%</th>
                </tr></thead>
                <tbody>
                  <tr>
                    <td className="text-text font-medium">DT Quảng cáo</td>
                    <td className="p-2 border-b border-border text-text2">250Tr</td>
                    <td className="p-2 border-b border-border text-text2">265Tr</td>
                    <td className="p-2 border-b border-border text-text2"><span className="inline-flex items-center px-1.5 py-0.5 rounded-xl text-[10px] font-bold font-mono bg-green/35">106%</span></td>
                  </tr>
                  <tr>
                    <td className="text-text font-medium">DT Phát hành</td>
                    <td className="p-2 border-b border-border text-text2">300Tr</td>
                    <td className="p-2 border-b border-border text-text2">288.8Tr</td>
                    <td className="p-2 border-b border-border text-text2"><span className="inline-flex items-center px-1.5 py-0.5 rounded-xl text-[10px] font-bold font-mono bg-yellow/35">96.3%</span></td>
                  </tr>
                  <tr>
                    <td className="text-text font-medium">DT Dịch vụ</td>
                    <td className="p-2 border-b border-border text-text2">110Tr</td>
                    <td className="p-2 border-b border-border text-text2">75.7Tr</td>
                    <td className="p-2 border-b border-border text-text2"><span className="inline-flex items-center px-1.5 py-0.5 rounded-xl text-[10px] font-bold font-mono text-right">68.9%</span></td>
                  </tr>
                  <tr>
                    <td className="text-text font-medium" style={{"color":"var(--yellow2)"}}>CP In ấn</td>
                    <td className="p-2 border-b border-border text-text2">200Tr</td>
                    <td className="p-2 border-b border-border text-text2">209.8Tr</td>
                    <td className="p-2 border-b border-border text-text2"><span className="inline-flex items-center px-1.5 py-0.5 rounded-xl text-[10px] font-bold font-mono text-right">104.9%</span></td>
                  </tr>
                  <tr>
                    <td className="text-text font-medium">CP Lương+BH</td>
                    <td className="p-2 border-b border-border text-text2">180Tr</td>
                    <td className="p-2 border-b border-border text-text2">178.4Tr</td>
                    <td className="p-2 border-b border-border text-text2"><span className="inline-flex items-center px-1.5 py-0.5 rounded-xl text-[10px] font-bold font-mono bg-green/35">99.1%</span></td>
                  </tr>
                  <tr>
                    <td className="text-text font-medium">CP Quản lý</td>
                    <td className="p-2 border-b border-border text-text2">95Tr</td>
                    <td className="p-2 border-b border-border text-text2">94.8Tr</td>
                    <td className="p-2 border-b border-border text-text2"><span className="inline-flex items-center px-1.5 py-0.5 rounded-xl text-[10px] font-bold font-mono bg-green/35">99.8%</span></td>
                  </tr>
                </tbody>
              </table>
              {/* Chênh lệch tổng */}
              <div style={{"marginTop":"10px","paddingTop":"9px","borderTop":"1px solid var(--border)","display":"flex","gap":"12px"}}>
                <div>
                  <div style={{"fontSize":"9px","color":"var(--text3)","textTransform":"uppercase","letterSpacing":"0.5px"}}>Tổng DT</div>
                  <div style={{"fontSize":"16px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--accent2)"}}>629.5<span style={{"fontSize":"10px","color":"var(--text3)"}}> Tr</span></div>
                </div>
                <div>
                  <div style={{"fontSize":"9px","color":"var(--text3)","textTransform":"uppercase","letterSpacing":"0.5px"}}>Chênh Lệch</div>
                  <div style={{"fontSize":"16px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--green2)"}}>+146.5<span style={{"fontSize":"10px","color":"var(--text3)"}}> Tr</span></div>
                </div>
                <div style={{"marginLeft":"auto","textAlign":"right"}}>
                  <div style={{"fontSize":"9px","color":"var(--text3)","textTransform":"uppercase","letterSpacing":"0.5px"}}>Đạt KH Năm</div>
                  <div style={{"fontSize":"16px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--purple)"}}>78.2<span style={{"fontSize":"10px","color":"var(--text3)"}}>%</span></div>
                </div>
              </div>
            </div>
      
            {/* Công nợ nổi bật */}
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
              <div className="flex items-center justify-between mb-2.5">
                <h3>Công Nợ Nổi Bật</h3>
                <a>Xem hết →</a>
              </div>
              {/* Phải thu */}
              <div className="mb-3 last:mb-0">
                <div className="flex justify-between items-baseline mb-1.25">
                  <span className="text-xs text-text2">📥 Phải Thu KH (131)</span>
                  <span className="text-sm font-extrabold font-mono" style={{"color":"var(--accent2)"}}>89.4<span style={{"fontSize":"10px","color":"var(--text3)"}}> Tr</span></span>
                </div>
                <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-[3px] transition-all duration-1000 ease bg-gradient-to-r from-accent to-cyan" style={{"width":"60%"}}></div></div>
                <div className="text-[10px] text-text3 mt-0.75 flex justify-between">
                  <span>5 KH · 22 hóa đơn</span>
                  <span className="text-yellow">12 HĐ quá hạn ⚠</span>
                </div>
              </div>
              {/* Phải trả */}
              <div className="mb-3 last:mb-0">
                <div className="flex justify-between items-baseline mb-1.25">
                  <span className="text-xs text-text2">📤 Phải Trả NCC (331)</span>
                  <span className="text-sm font-extrabold font-mono" style={{"color":"var(--orange)"}}>67.2<span style={{"fontSize":"10px","color":"var(--text3)"}}> Tr</span></span>
                </div>
                <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-[3px] transition-all duration-1000 ease bg-gradient-to-r from-red to-orange" style={{"width":"45%"}}></div></div>
                <div className="text-[10px] text-text3 mt-0.75 flex justify-between">
                  <span>4 NCC · 8 hóa đơn</span>
                  <span className="text-red2">Nhà in TB: 42.1Tr quá hạn</span>
                </div>
              </div>
              {/* Tạm ứng */}
              <div className="mb-3 last:mb-0">
                <div className="flex justify-between items-baseline mb-1.25">
                  <span className="text-xs text-text2">🔄 Tạm Ứng NV (141)</span>
                  <span className="text-sm font-extrabold font-mono" style={{"color":"var(--yellow2)"}}>4.3<span style={{"fontSize":"10px","color":"var(--text3)"}}> Tr</span></span>
                </div>
                <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-[3px] transition-all duration-1000 ease bg-gradient-to-r from-yellow to-orange" style={{"width":"30%"}}></div></div>
                <div className="text-[10px] text-text3 mt-0.75 flex justify-between">
                  <span>NV002, NV004</span>
                  <span className="text-yellow">2 NV quá 15 ngày</span>
                </div>
              </div>
            </div>
          </div>
      
          {/* BLOCK 4: DEADLINE & CẢNH BÁO */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5">
              <h3>Deadline & Cảnh Báo</h3>
              <span style={{"fontSize":"10px","color":"var(--text3)"}}>Tháng 6/2025</span>
            </div>
      
            {/* Khóa sổ status */}
            <div style={{"marginBottom":"10px","padding":"8px 10px","borderRadius":"7px","background":"rgba(16,185,129,0.08)","border":"1px solid rgba(16,185,129,0.2)"}}>
              <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between"}}>
                <span style={{"fontSize":"11.5px","fontWeight":"700","color":"var(--green2)"}}>✓ Tháng 5/2025 — Đang mở</span>
                <span style={{"fontSize":"10px","color":"var(--text3)"}}>Còn 25 ngày</span>
              </div>
              <div style={{"fontSize":"10.5px","color":"var(--text3)","marginTop":"3px"}}>Khóa sổ dự kiến: 30/06/2025 · T1–T4 đã khóa ✓</div>
            </div>
      
            <div className="flex items-center gap-2.5 p-[7px_10px] rounded-lg bg-bg3 mb-1.5 last:mb-0">
              <div className="min-w-[52px] text-center font-mono text-[11px] font-bold p-[3px_6px] rounded-[5px] bg-red/15 text-red2">20/06</div>
              <div className="flex-1">
                <div className="text-xs font-semibold text-text">Nộp tờ khai GTGT T5</div>
                <div className="text-[10.5px] text-text3 mt-px">Mẫu 01/GTGT · 143 HĐ đầu vào/ra · Export HTKK</div>
              </div>
              <span className="text-[10px] font-bold p-[2px_7px] rounded-xl bg-yellow/15 text-yellow">Còn 16 ngày</span>
            </div>
      
            <div className="flex items-center gap-2.5 p-[7px_10px] rounded-lg bg-bg3 mb-1.5 last:mb-0">
              <div className="min-w-[52px] text-center font-mono text-[11px] font-bold p-[3px_6px] rounded-[5px] bg-red/15 text-red2">05/06</div>
              <div className="flex-1">
                <div className="text-xs font-semibold text-text">Chi lương T5/2025</div>
                <div className="text-[10.5px] text-text3 mt-px">UNC: 178,400,000 VND · Chờ GĐ ký lệnh chi</div>
              </div>
              <span className="text-[10px] font-bold p-[2px_7px] rounded-xl bg-yellow/15 text-yellow">Ngày mai</span>
            </div>
      
            <div className="flex items-center gap-2.5 p-[7px_10px] rounded-lg bg-bg3 mb-1.5 last:mb-0">
              <div className="min-w-[52px] text-center font-mono text-[11px] font-bold p-[3px_6px] rounded-[5px] bg-yellow/15 text-yellow">10/06</div>
              <div className="flex-1">
                <div className="text-xs font-semibold text-text">Báo cáo BCTC T5 nội bộ</div>
                <div className="text-[10.5px] text-text3 mt-px">B01 + B02 · Gửi Ban biên tập</div>
              </div>
              <span className="text-[10px] font-bold p-[2px_7px] rounded-xl bg-yellow/15 text-yellow">Còn 6 ngày</span>
            </div>
      
            <div className="flex items-center gap-2.5 p-[7px_10px] rounded-lg bg-bg3 mb-1.5 last:mb-0">
              <div className="min-w-[52px] text-center font-mono text-[11px] font-bold p-[3px_6px] rounded-[5px] bg-bg4 text-text3">31/05</div>
              <div className="flex-1">
                <div className="text-xs font-semibold text-text">Bảng lương T5 — đã duyệt</div>
                <div className="text-[10.5px] text-text3 mt-px">Phê duyệt lúc 16:42 · 31/05/2025</div>
              </div>
              <span className="text-[10px] font-bold p-[2px_7px] rounded-xl bg-green/12 text-green2">Hoàn thành</span>
            </div>
      
            <div className="flex items-center gap-2.5 p-[7px_10px] rounded-lg bg-bg3 mb-1.5 last:mb-0">
              <div className="min-w-[52px] text-center font-mono text-[11px] font-bold p-[3px_6px] rounded-[5px] bg-bg4 text-text3">31/05</div>
              <div className="flex-1">
                <div className="text-xs font-semibold text-text">Tờ khai GTGT T4 — đã nộp</div>
                <div className="text-[10.5px] text-text3 mt-px">Nộp lúc 09:30 · 20/05/2025 ✓</div>
              </div>
              <span className="text-[10px] font-bold p-[2px_7px] rounded-xl bg-green/12 text-green2">Đã nộp</span>
            </div>
      
            {/* Trạng thái module */}
            <div style={{"marginTop":"12px","paddingTop":"10px","borderTop":"1px solid var(--border)"}}>
              <div style={{"fontSize":"10px","fontWeight":"700","color":"var(--text3)","textTransform":"uppercase","letterSpacing":"0.5px","marginBottom":"8px"}}>Trạng Thái Module T5</div>
              <div style={{"display":"grid","gridTemplateColumns":"1fr 1fr","gap":"5px"}}>
                <div style={{"display":"flex","alignItems":"center","gap":"6px","fontSize":"11px","color":"var(--text2)"}}>
                  <span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block bg-green shadow-[0_0_5px_rgba(16,185,129,0.5)]"></span>Kế toán TH · 47 bút toán
                </div>
                <div style={{"display":"flex","alignItems":"center","gap":"6px","fontSize":"11px","color":"var(--text2)"}}>
                  <span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block bg-yellow shadow-[0_0_5px_rgba(245,158,11,0.5)]"></span>VBT · 3 phiếu chờ duyệt
                </div>
                <div style={{"display":"flex","alignItems":"center","gap":"6px","fontSize":"11px","color":"var(--text2)"}}>
                  <span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block bg-green shadow-[0_0_5px_rgba(16,185,129,0.5)]"></span>Lương · T5 đã duyệt
                </div>
                <div style={{"display":"flex","alignItems":"center","gap":"6px","fontSize":"11px","color":"var(--text2)"}}>
                  <span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block bg-red shadow-[0_0_5px_rgba(239,68,68,0.5)]"></span>TSCĐ · 3 TS chưa KH
                </div>
                <div style={{"display":"flex","alignItems":"center","gap":"6px","fontSize":"11px","color":"var(--text2)"}}>
                  <span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block bg-green shadow-[0_0_5px_rgba(16,185,129,0.5)]"></span>Kho · 12 phiếu cập nhật
                </div>
                <div style={{"display":"flex","alignItems":"center","gap":"6px","fontSize":"11px","color":"var(--text2)"}}>
                  <span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block bg-yellow shadow-[0_0_5px_rgba(245,158,11,0.5)]"></span>NH · 28 GD chờ đối chiếu
                </div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ══ BLOCK 5: CHART XU HƯỚNG + PHÂN TÍCH ĐẶC THÙ BÁO CHÍ ══ */}
        <div className="grid grid-cols-[2fr_1fr] gap-3 mb-3">
          {/* Chart DT/CP 12 tháng */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"marginBottom":"0"}}>
            <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","marginBottom":"10px"}}>
              <span style={{"fontSize":"11px","fontWeight":"700","color":"var(--text2)","textTransform":"uppercase","letterSpacing":"0.6px","display":"flex","alignItems":"center","gap":"7px"}}>
                <span style={{"display":"block","width":"3px","height":"13px","borderRadius":"2px","background":"var(--accent)"}}></span>
                Xu Hướng DT & CP — 12 Tháng Cuộn
              </span>
              <div className="flex gap-1">
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer bg-bg4 text-text2 border-none transition-colors duration-100">DT & CP</button>
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer text-text3 bg-transparent border-none transition-colors duration-100 hover:bg-bg4 hover:text-text2">Chênh lệch</button>
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer text-text3 bg-transparent border-none transition-colors duration-100 hover:bg-bg4 hover:text-text2">Cùng kỳ</button>
              </div>
            </div>
            <svg viewBox="0 0 760 85" xmlns="http://www.w3.org/2000/svg" style={{"width":"100%","height":"85px"}}>
              <defs>
                <linearGradient id="gDT" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{"stopColor":"#3b82f6","stopOpacity":"0.25"}}/>
                  <stop offset="100%" style={{"stopColor":"#3b82f6","stopOpacity":"0.02"}}/>
                </linearGradient>
                <linearGradient id="gCP" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{"stopColor":"#f97316","stopOpacity":"0.18"}}/>
                  <stop offset="100%" style={{"stopColor":"#f97316","stopOpacity":"0.02"}}/>
                </linearGradient>
              </defs>
              <line x1="0" y1="0" x2="760" y2="0" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              <line x1="0" y1="28" x2="760" y2="28" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              <line x1="0" y1="56" x2="760" y2="56" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              {/* DT area */}
              <path d="M0,68 L63,62 L126,55 L189,58 L252,50 L315,46 L378,48 L441,43 L504,38 L567,44 L630,35 L693,28 L756,30 L756,82 L0,82 Z" fill="url(#gDT)"/>
              <path d="M0,68 L63,62 L126,55 L189,58 L252,50 L315,46 L378,48 L441,43 L504,38 L567,44 L630,35 L693,28 L756,30" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinejoin="round"/>
              {/* CP area */}
              <path d="M0,74 L63,71 L126,68 L189,73 L252,65 L315,63 L378,66 L441,61 L504,59 L567,63 L630,56 L693,52 L756,50 L756,82 L0,82 Z" fill="url(#gCP)"/>
              <path d="M0,74 L63,71 L126,68 L189,73 L252,65 L315,63 L378,66 L441,61 L504,59 L567,63 L630,56 L693,52 L756,50" fill="none" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4,3" strokeLinejoin="round"/>
              {/* current */}
              <line x1="693" y1="0" x2="693" y2="82" stroke="rgba(59,130,246,0.25)" strokeWidth="1" strokeDasharray="3,2"/>
              <circle cx="693" cy="28" r="3.5" fill="#3b82f6"/>
              <circle cx="693" cy="52" r="3" fill="#f97316"/>
              {/* labels */}
              <text x="0" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T6/24</text>
              <text x="63" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T7</text>
              <text x="126" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T8</text>
              <text x="189" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T9</text>
              <text x="252" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T10</text>
              <text x="315" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T11</text>
              <text x="378" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T12</text>
              <text x="441" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T1/25</text>
              <text x="504" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T2</text>
              <text x="567" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T3</text>
              <text x="630" y="79" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T4</text>
              <text x="693" y="79" fill="rgba(96,165,250,0.8)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="600">T5★</text>
              <text x="756" y="79" fill="rgba(255,255,255,0.15)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono" fontStyle="italic">T6*</text>
            </svg>
            <div className="flex gap-3 mt-2">
              <div className="flex items-center gap-1 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"var(--accent)"}}></div>Doanh thu</div>
              <div className="flex items-center gap-1 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"var(--orange)","opacity":"0.7"}}></div>Chi phí</div>
              <div style={{"marginLeft":"auto","fontSize":"10px","color":"var(--text3)","fontStyle":"italic"}}>* T6/2025 — Dự kiến</div>
            </div>
          </div>
      
          {/* Đặc thù báo chí */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"marginBottom":"0"}}>
            <div className="flex items-center justify-between mb-2.5">
              <h3>Đặc Thù Báo Chí T5</h3>
              <a>M8 →</a>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"8px"}}>
              <div style={{"padding":"9px 10px","background":"var(--bg3)","borderRadius":"7px"}}>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginBottom":"3px"}}>Số kỳ phát hành</div>
                <div style={{"display":"flex","alignItems":"baseline","gap":"6px"}}>
                  <span style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--green2)"}}>26</span>
                  <span style={{"fontSize":"11px","color":"var(--text3)"}}>/ 26 kỳ KH</span>
                  <span style={{"marginLeft":"auto"}} className="inline-flex items-center px-1.5 py-0.5 rounded-xl text-[10px] font-bold font-mono bg-green/35">100%</span>
                </div>
              </div>
              <div style={{"padding":"9px 10px","background":"var(--bg3)","borderRadius":"7px"}}>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginBottom":"3px"}}>Số lượng in (nghìn bản)</div>
                <div style={{"display":"flex","alignItems":"baseline","gap":"6px"}}>
                  <span style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--text)"}}>182</span>
                  <span style={{"fontSize":"11px","color":"var(--text3)"}}>K bản</span>
                  <span style={{"marginLeft":"auto"}} className="inline-flex items-center px-1.5 py-0.5 rounded-xl text-[10px] font-bold font-mono bg-yellow/35">94.8%</span>
                </div>
              </div>
              <div style={{"padding":"9px 10px","background":"var(--bg3)","borderRadius":"7px"}}>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginBottom":"3px"}}>Hợp đồng QC đang chạy</div>
                <div style={{"display":"flex","alignItems":"baseline","gap":"6px"}}>
                  <span style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--purple)"}}>14</span>
                  <span style={{"fontSize":"11px","color":"var(--text3)"}}>HĐ · 3 hết hạn T6</span>
                </div>
              </div>
              <div style={{"padding":"9px 10px","background":"var(--bg3)","borderRadius":"7px"}}>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginBottom":"3px"}}>CP in ấn / doanh thu phát hành</div>
                <div style={{"display":"flex","alignItems":"baseline","gap":"6px"}}>
                  <span style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--yellow2)"}}>72.7</span>
                  <span style={{"fontSize":"11px","color":"var(--text3)"}}>%</span>
                  <span style={{"marginLeft":"auto"}} className="inline-flex items-center px-1.5 py-0.5 rounded-xl text-[10px] font-bold font-mono text-right">↑ cao</span>
                </div>
                <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1" style={{"marginTop":"5px"}}><div className="h-full rounded-[3px] transition-all duration-1000 ease bg-gradient-to-r from-yellow to-orange" style={{"width":"72.7%"}}></div></div>
              </div>
              <div style={{"padding":"9px 10px","background":"linear-gradient(135deg,rgba(59,130,246,0.08),transparent)","border":"1px solid rgba(59,130,246,0.15)","borderRadius":"7px"}}>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginBottom":"2px"}}>Quỹ Công đoàn T5</div>
                <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between"}}>
                  <span style={{"fontSize":"15px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--accent2)"}}>12.4 Tr</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-xl text-[10px] font-bold font-mono bg-green/35">Đã thu đủ</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      
      </div>{/* end .content */}
      
      {/* BOTTOM BAR */}
      <div className="h-[68px] bg-bg2 border-t border-border flex items-center px-5 gap-0 shrink-0 relative z-[100] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-accent/40 before:to-transparent">
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[100px] first:pl-0">
          <div className="text-[9px] font-semibold tracking-wider text-text3 uppercase">Tồn Quỹ</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--green2)"}}>411.2<span className="text-[10px] text-text3 font-normal ml-0.25"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.75 text-green2">▲ 41.9Tr hôm qua</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[100px] first:pl-0">
          <div className="text-[9px] font-semibold tracking-wider text-text3 uppercase">DT T5</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--accent2)"}}>629.5<span className="text-[10px] text-text3 font-normal ml-0.25"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.75 text-green2">▲ 4.2% vs T4</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[100px] first:pl-0">
          <div className="text-[9px] font-semibold tracking-wider text-text3 uppercase">CP T5</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--orange)"}}>483.0<span className="text-[10px] text-text3 font-normal ml-0.25"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.75 text-yellow">▲ 2.1% vs T4</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[100px] first:pl-0">
          <div className="text-[9px] font-semibold tracking-wider text-text3 uppercase">Chênh Lệch</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--green2)"}}>+146.5<span className="text-[10px] text-text3 font-normal ml-0.25"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.75 text-green2">▲ 12.4%</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[100px] first:pl-0">
          <div className="text-[9px] font-semibold tracking-wider text-text3 uppercase">Phải Thu</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--yellow2)"}}>89.4<span className="text-[10px] text-text3 font-normal ml-0.25"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.75 text-yellow">12 HĐ quá hạn</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[100px] first:pl-0">
          <div className="text-[9px] font-semibold tracking-wider text-text3 uppercase">Phải Trả</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--red2)"}}>67.2<span className="text-[10px] text-text3 font-normal ml-0.25"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.75 text-red2">NCC TB quá hạn</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[100px] first:pl-0">
          <div className="text-[9px] font-semibold tracking-wider text-text3 uppercase">Việc Hôm Nay</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--red2)"}}>7<span className="text-[10px] text-text3 font-normal ml-0.25"> việc</span></div>
          <div className="text-[10px] flex items-center gap-0.75 text-red2">2 critical · 4 warn</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[100px] first:pl-0">
          <div className="text-[9px] font-semibold tracking-wider text-text3 uppercase">Deadline Gần</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--yellow2)"}}>05/06<span className="text-[10px] text-text3 font-normal ml-0.25"> Lương</span></div>
          <div className="text-[10px] flex items-center gap-0.75 text-yellow">20/06 GTGT T5</div>
        </div>
        <div className="flex items-center gap-1.5 px-4 border-r border-border">
          <div className="w-[7px] h-[7px] rounded-full bg-green animate-pulse"></div>
          <span className="text-xs text-text3">Live · T5/2025</span>
        </div>
        <div className="text-[10px] text-text3 font-mono pl-4" id="clock">--:--:--</div>
      </div>
      
      
      
    </>
  );
}
