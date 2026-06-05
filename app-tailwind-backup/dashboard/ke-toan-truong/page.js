/* eslint-disable no-undef */
"use client";

import { useState, useEffect } from "react";
import "./page.css";

export default function DashboardKeToanTruongPage() {
  
    useEffect(() => {
      const scriptEl = document.createElement('script');
      scriptEl.textContent = "function tick() {\n    const now = new Date();\n    document.getElementById('clock').textContent =\n      now.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});\n    document.getElementById('last-update').textContent =\n      now.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});\n  }\n  tick(); setInterval(tick, 1000);\n\n  document.querySelectorAll('.chart-tab').forEach(tab => {\n    tab.addEventListener('click', function() {\n      this.closest('.card').querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });\n\n  window.addEventListener('load', () => {\n    document.querySelectorAll('.prog-fill').forEach(bar => {\n      const target = bar.style.width;\n      bar.style.width = '0';\n      setTimeout(() => { bar.style.width = target; }, 150);\n    });\n  });\n\n  function refreshDash() {\n    const btn = event.target;\n    btn.textContent = '↻ Đang tải...';\n    btn.disabled = true;\n    setTimeout(() => { btn.textContent = '↻ Làm mới'; btn.disabled = false; }, 800);\n  }";
      document.body.appendChild(scriptEl);
      return () => {
        document.body.removeChild(scriptEl);
      };
    }, []);
  
  return (
    <>
      
      
      {/* ── TOP NAV ── */}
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
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Danh mục NCC / KH / NV</div>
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
            <a href="/phieu-thu" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Phiếu thu (TM / NH)</a>
            <a href="/phieu-chi" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Phiếu chi / UNC</a>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Tạm ứng nhân viên</div>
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
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--yellow)"}}></span>Phát hành báo</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--yellow)"}}></span>Doanh thu quảng cáo</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--yellow)"}}></span>Quỹ công đoàn</div>
          </div>
        </div>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">📊 Báo cáo ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>BCTC — B01/B02</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Tờ khai thuế GTGT</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Phân tích chi phí</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Phân tích lãi/lỗ</div>
          </div>
        </div>
      
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">⚙ Tiện ích <span className="bg-red text-white text-[9px] font-bold rounded-lg px-1.5 min-w-[16px] text-center">5</span></button>
      
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-bg3 border border-border rounded-md px-2.5 h-[30px] text-xs text-text2 cursor-pointer hover:border-border2 hover:text-text shrink-0">📅 Tháng 6/2025 ▾</div>
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0">🔔<div className="absolute top-[5px] right-[5px] w-1.5 h-1.5 rounded-full bg-red border-[1.5px] border-bg2"></div></div>
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0">🔍</div>
          <div className="relative group shrink-0" style={{ marginLeft: "auto", position: "relative" }}>
            <div className="flex items-center gap-1.5 px-2 h-[30px] bg-bg3 border border-border rounded-md cursor-pointer hover:border-border2 shrink-0" style={{ marginLeft: 0 }}>
              
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-accent to-purple flex items-center justify-center text-[9px] font-bold text-white">NA</div>
            <span className="text-xs font-medium text-text2">Nguyễn Văn An</span>
          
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
      
      {/* ── CONTENT ── */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-[18px_20px_20px] scrollbar-thin scrollbar-thumb-bg4 scrollbar-track-transparent">
      
        {/* Page Header */}
        <div className="flex items-start justify-between mb-[18px]">
          <div>
            <div className="text-lg font-bold text-text flex items-center gap-2">
              Dashboard Tổng Quan
              <span className="text-[10px] font-semibold tracking-[0.8px] bg-accent/15 text-accent2 border border-accent/30 px-2 py-0.5 rounded font-mono">G2</span>
              <span className="inline-flex items-center gap-1 text-[9px] font-semibold bg-red/15 text-red2 border border-red/25 rounded-[10px] px-1.5 py-px font-mono"><span className="w-1.5 h-1.5 rounded-full"></span>LIVE</span>
            </div>
            <div className="text-xs text-text3 mt-0.5">Kỳ kế toán đang mở: Tháng 6/2025 · Cập nhật lúc <span id="last-update">--:--:--</span> · KT Trưởng: Nguyễn Văn An</div>
          </div>
          <div className="flex gap-2 items-center">
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150">⬇ Xuất Excel</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150">🖨 In tổng hợp</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none bg-accent text-white hover:bg-blue-600 transition-all duration-150" onClick={(e) => { refreshDash() }}>↻ Làm mới</button>
          </div>
        </div>
      
        {/* ══ ROW 1: 4 KPI lớn - Tồn quỹ & Pulse tài chính ══ */}
        <div className="grid grid-cols-4 gap-3.5 mb-3.5">
          {/* Tồn quỹ tổng */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--cyan)"}}>
            <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5">🏦 Tổng tiền tồn quỹ</div>
            <div className="text-[26px] font-extrabold font-mono text-text leading-none mb-1.5">403.3<span className="text-[13px] font-medium text-text3 ml-0.5">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5">TM: <span style={{"color":"var(--text)"}}>48.3Tr</span>  |  NH: <span style={{"color":"var(--text)"}}>354.9Tr</span></div>
            <div style={{"marginTop":"10px","display":"flex","gap":"4px","alignItems":"center"}}>
              <div style={{"flex":"48.3","height":"5px","background":"var(--accent)","borderRadius":"3px 0 0 3px"}}></div>
              <div style={{"flex":"354.9","height":"5px","background":"var(--cyan)","borderRadius":"0 3px 3px 0"}}></div>
            </div>
            <div style={{"display":"flex","justifyContent":"space-between","marginTop":"4px","fontSize":"10px","color":"var(--text3)"}}>
              <span>● TM 12.0%</span><span>● NH 88.0%</span>
            </div>
            <div style={{"marginTop":"8px","padding":"6px 8px","background":"rgba(245,158,11,0.08)","border":"1px solid rgba(245,158,11,0.2)","borderRadius":"6px","fontSize":"11px"}}>
              <span style={{"color":"var(--yellow)"}}>⚠ MB Bank: 12.3Tr</span> <span style={{"color":"var(--text3)"}}>— dưới hạn mức 50Tr</span>
            </div>
          </div>
      
          {/* Doanh thu tháng */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--accent)"}}>
            <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5">📈 Doanh thu tháng 6</div>
            <div className="text-[26px] font-extrabold font-mono text-text leading-none mb-1.5">642.8<span className="text-[13px] font-medium text-text3 ml-0.5">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5"><span className="text-green2">▲ 2.1%</span> so tháng trước</div>
            <div className="mt-2.5">
              <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-full bg-gradient-to-r from-green to-cyan transition-all duration-1000" style={{"width":"88%"}}></div></div>
              <div className="flex justify-between text-[10px] text-text3"><span>KH: 730Tr</span><span className="text-yellow">88.1%</span></div>
            </div>
            <div style={{"marginTop":"10px"}}>
              <div className="flex items-end gap-0.5 h-9">
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"55%"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"68%"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"72%"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"80%"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent transition-colors duration-200" style={{"height":"88%"}}></div>
              </div>
            </div>
          </div>
      
          {/* Chi phí tháng */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--orange)"}}>
            <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5">📉 Chi phí tháng 6</div>
            <div className="text-[26px] font-extrabold font-mono text-text leading-none mb-1.5">498.4<span className="text-[13px] font-medium text-text3 ml-0.5">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5"><span className="text-red2">▲ 3.2%</span> tăng vs tháng trước</div>
            <div className="mt-2.5">
              <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-full bg-gradient-to-r from-red to-orange transition-all duration-1000" style={{"width":"85%"}}></div></div>
              <div className="flex justify-between text-[10px] text-text3"><span>Hạn mức: 590Tr</span><span>84.5%</span></div>
            </div>
            <div style={{"marginTop":"10px"}}>
              <div className="flex items-end gap-0.5 h-9">
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"60%","background":"rgba(249,115,22,0.4)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"65%","background":"rgba(249,115,22,0.4)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"75%","background":"rgba(249,115,22,0.4)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"80%","background":"rgba(249,115,22,0.4)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"85%","background":"var(--orange)"}}></div>
              </div>
            </div>
          </div>
      
          {/* Trạng thái tháng kế toán */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--green)"}}>
            <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5">📅 Trạng thái kỳ kế toán</div>
            <div className="flex gap-1 items-center flex-wrap" style={{"marginBottom":"10px"}}>
              <div className="w-[34px] h-[34px] rounded-md flex flex-col items-center justify-center font-mono text-[10px] gap-px bg-bg4 text-text3"><div className="text-[13px] font-bold leading-none">T1</div><div className="text-[7px] font-semibold tracking-[0.5px]">KHÓA</div></div>
              <div className="w-[34px] h-[34px] rounded-md flex flex-col items-center justify-center font-mono text-[10px] gap-px bg-bg4 text-text3"><div className="text-[13px] font-bold leading-none">T2</div><div className="text-[7px] font-semibold tracking-[0.5px]">KHÓA</div></div>
              <div className="w-[34px] h-[34px] rounded-md flex flex-col items-center justify-center font-mono text-[10px] gap-px bg-bg4 text-text3"><div className="text-[13px] font-bold leading-none">T3</div><div className="text-[7px] font-semibold tracking-[0.5px]">KHÓA</div></div>
              <div className="w-[34px] h-[34px] rounded-md flex flex-col items-center justify-center font-mono text-[10px] gap-px bg-bg4 text-text3"><div className="text-[13px] font-bold leading-none">T4</div><div className="text-[7px] font-semibold tracking-[0.5px]">KHÓA</div></div>
              <div className="w-[34px] h-[34px] rounded-md flex flex-col items-center justify-center font-mono text-[10px] gap-px bg-bg4 text-text3"><div className="text-[13px] font-bold leading-none">T5</div><div className="text-[7px] font-semibold tracking-[0.5px]">KHÓA</div></div>
              <div className="w-[34px] h-[34px] rounded-md flex flex-col items-center justify-center font-mono text-[10px] gap-px bg-yellow/15 border border-yellow/35 text-yellow"><div className="text-[13px] font-bold leading-none">T6</div><div className="text-[7px] font-semibold tracking-[0.5px]">MỞ</div></div>
              <div className="w-[34px] h-[34px] rounded-md flex flex-col items-center justify-center font-mono text-[10px] gap-px bg-transparent border border-border text-text3/40"><div className="text-[13px] font-bold leading-none">T7</div><div className="text-[7px] font-semibold tracking-[0.5px]">—</div></div>
            </div>
            <div style={{"fontSize":"11px","color":"var(--text3)","marginBottom":"6px"}}>
              Chênh lệch DT–CP ước tính:
            </div>
            <div style={{"fontFamily":"var(--mono)","fontSize":"20px","fontWeight":"800","color":"var(--green2)"}}>+144.4<span style={{"fontSize":"12px","color":"var(--text3)","fontWeight":"400"}}> Tr</span></div>
            <div style={{"fontSize":"11px","color":"var(--text3)","marginTop":"2px"}}>KH: +200Tr — Đạt <span style={{"color":"var(--yellow)"}}>72.2%</span></div>
          </div>
        </div>
      
        {/* ══ ROW 2: Việc chờ xử lý (3 col) + Cảnh báo (2 col) ══ */}
        <div className="grid grid-cols-[3fr_2fr] gap-3.5 mb-3.5">
      
          {/* Việc chờ xử lý */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Việc Chờ Xử Lý — Hôm Nay</h3>
              <span style={{"fontSize":"10px","color":"var(--text3)"}}>KT Trưởng: Nguyễn Văn An</span>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"7px"}}>
      
              <div className="flex items-center justify-between p-[10px_12px] bg-bg3 border border-border border-l-3 border-l-red rounded-lg cursor-pointer transition-all duration-150 hover:bg-bg4 hover:border-border2">
                <div>
                  <div className="text-xs font-semibold text-text mb-[2px]">Phiếu thu chờ duyệt <span className="inline-flex items-center gap-1 text-[9px] font-semibold bg-red/15 text-red2 border border-red/25 rounded-[10px] px-1.5 py-px font-mono" style={{"fontSize":"8px"}}><span className="w-1.5 h-1.5 rounded-full"></span>KHẨN</span></div>
                  <div className="text-[10.5px] text-text3">Module 3.1c · Tổng: 87.500.000 VND · Có 1 phiếu &gt; 50Tr</div>
                </div>
                <div style={{"textAlign":"right"}}>
                  <div className="font-mono text-[22px] font-bold min-w-[32px] text-right leading-none text-red2">5</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>phiếu</div>
                </div>
              </div>
      
              <div className="flex items-center justify-between p-[10px_12px] bg-bg3 border border-border border-l-3 border-l-yellow rounded-lg cursor-pointer transition-all duration-150 hover:bg-bg4 hover:border-border2">
                <div>
                  <div className="text-xs font-semibold text-text mb-[2px]">Phiếu chi chờ duyệt cấp 2</div>
                  <div className="text-[10.5px] text-text3">Module 3.2b · Tổng: 34.200.000 VND</div>
                </div>
                <div style={{"textAlign":"right"}}>
                  <div className="font-mono text-[22px] font-bold min-w-[32px] text-right leading-none text-yellow">3</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>phiếu</div>
                </div>
              </div>
      
              <div className="flex items-center justify-between p-[10px_12px] bg-bg3 border border-border border-l-3 border-l-yellow rounded-lg cursor-pointer transition-all duration-150 hover:bg-bg4 hover:border-border2">
                <div>
                  <div className="text-xs font-semibold text-text mb-[2px]">Chứng từ hạch toán nháp</div>
                  <div className="text-[10.5px] text-text3">Module 2.1a · KT viên đã nhập, chờ KT Trưởng duyệt</div>
                </div>
                <div style={{"textAlign":"right"}}>
                  <div className="font-mono text-[22px] font-bold min-w-[32px] text-right leading-none text-yellow">8</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>bút toán</div>
                </div>
              </div>
      
              <div className="flex items-center justify-between p-[10px_12px] bg-bg3 border border-border border-l-3 border-l-red rounded-lg cursor-pointer transition-all duration-150 hover:bg-bg4 hover:border-border2">
                <div>
                  <div className="text-xs font-semibold text-text mb-[2px]">Tạm ứng quá hạn thanh toán <span className="inline-flex items-center gap-1 text-[9px] font-semibold bg-red/15 text-red2 border border-red/25 rounded-[10px] px-1.5 py-px font-mono" style={{"fontSize":"8px","background":"rgba(239,68,68,0.15)"}}><span className="w-1.5 h-1.5 rounded-full"></span>QUÁ 30N</span></div>
                  <div className="text-[10.5px] text-text3">Module 3.4a · NV002 — 2.1Tr  |  NV004 — 2.2Tr</div>
                </div>
                <div style={{"textAlign":"right"}}>
                  <div className="font-mono text-[22px] font-bold min-w-[32px] text-right leading-none text-red2">2</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>nhân sự</div>
                </div>
              </div>
      
              <div className="flex items-center justify-between p-[10px_12px] bg-bg3 border border-border border-l-3 border-l-accent rounded-lg cursor-pointer transition-all duration-150 hover:bg-bg4 hover:border-border2">
                <div>
                  <div className="text-xs font-semibold text-text mb-[2px]">Hóa đơn mua hàng chờ xác nhận</div>
                  <div className="text-[10.5px] text-text3">Module 4.1a · Tổng: 18.700.000 VND</div>
                </div>
                <div style={{"textAlign":"right"}}>
                  <div className="font-mono text-[22px] font-bold min-w-[32px] text-right leading-none text-accent2">4</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>phiếu</div>
                </div>
              </div>
      
              <div className="flex items-center justify-between p-[10px_12px] bg-bg3 border border-border border-l-3 border-l-accent rounded-lg cursor-pointer transition-all duration-150 hover:bg-bg4 hover:border-border2">
                <div>
                  <div className="text-xs font-semibold text-text mb-[2px]">Bút toán cuối kỳ chưa chạy</div>
                  <div className="text-[10.5px] text-text3">Module 2.1c · KC DT/CP, phân bổ KH, thuế TNDN tháng 5</div>
                </div>
                <div style={{"textAlign":"right"}}>
                  <div className="font-mono text-[22px] font-bold min-w-[32px] text-right leading-none text-accent2">!</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>nhắc nhở</div>
                </div>
              </div>
      
            </div>
          </div>
      
          {/* Cảnh báo & Thông báo */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Cảnh Báo & Thông Báo</h3>
              <a>Tất cả →</a>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-red text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🔴</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>Khai GTGT T5/2025</strong> — Hạn nộp còn <strong style={{"color":"var(--red2)"}}>3 ngày</strong>. Module 9.2b chưa xử lý
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">Khẩn</div>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-red text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🔴</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>NCC Nhà in Tiến Bộ</strong> — Phải trả <strong style={{"color":"var(--red2)"}}>120Tr</strong>, đến hạn 3 ngày nữa
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">08:14</div>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-yellow text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🟡</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>MB Bank TK1122</strong> — Số dư 12.3Tr, dưới mức tối thiểu 50Tr
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">08:02</div>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-yellow text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🟡</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>Cty CP TT ABC</strong> — Công nợ phải thu 85Tr, quá hạn <strong style={{"color":"var(--yellow)"}}>45 ngày</strong>
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">hôm qua</div>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-accent text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🔵</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>Import sao kê NH</strong> — 28 giao dịch MB Bank ngày 31/05 chưa đối chiếu
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">09:00</div>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-green text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🟢</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>DT Quảng cáo T5</strong> — Vượt KH <strong style={{"color":"var(--green2)"}}>+15Tr</strong> (106%) — Xuất sắc
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">07:30</div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ══ ROW 3: Biểu đồ KH vs TH 6 tháng + KPI Table ══ */}
        <div className="grid grid-cols-[2fr_1fr] gap-3.5 mb-3.5">
          {/* Bar chart */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="text-xs font-semibold text-text2 mb-3 flex items-center justify-between">
              So Sánh Doanh Thu — Kế Hoạch vs Thực Hiện (6 tháng 2025)
              <div className="flex gap-1">
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer bg-bg4 text-text2 border-none transition-colors duration-100">Tháng</button>
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer text-text3 bg-transparent border-none transition-colors duration-100 hover:bg-bg4 hover:text-text2">Quý</button>
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer text-text3 bg-transparent border-none transition-colors duration-100 hover:bg-bg4 hover:text-text2">Năm</button>
              </div>
            </div>
            <svg viewBox="0 0 580 110" xmlns="http://www.w3.org/2000/svg" style={{"width":"100%","height":"110px"}}>
              <line x1="0" y1="0"  x2="580" y2="0"  stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
              <line x1="0" y1="36" x2="580" y2="36" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
              <line x1="0" y1="72" x2="580" y2="72" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
              <text x="0" y="-3"  fill="rgba(255,255,255,0.2)" fontSize="7" fontFamily="JetBrains Mono">750Tr</text>
              <text x="0" y="33"  fill="rgba(255,255,255,0.2)" fontSize="7" fontFamily="JetBrains Mono">500Tr</text>
              <text x="0" y="69"  fill="rgba(255,255,255,0.2)" fontSize="7" fontFamily="JetBrains Mono">250Tr</text>
              {/* T1 */}
              <rect x="28"  y="28" width="24" height="72" rx="3" fill="rgba(59,130,246,0.25)"/>
              <rect x="54"  y="22" width="24" height="78" rx="3" fill="#3b82f6"/>
              {/* T2 */}
              <rect x="112" y="36" width="24" height="64" rx="3" fill="rgba(59,130,246,0.25)"/>
              <rect x="138" y="38" width="24" height="62" rx="3" fill="#3b82f6"/>
              {/* T3 */}
              <rect x="196" y="24" width="24" height="76" rx="3" fill="rgba(59,130,246,0.25)"/>
              <rect x="222" y="18" width="24" height="82" rx="3" fill="#10b981"/>
              {/* T4 */}
              <rect x="280" y="30" width="24" height="70" rx="3" fill="rgba(59,130,246,0.25)"/>
              <rect x="306" y="26" width="24" height="74" rx="3" fill="#10b981"/>
              {/* T5 */}
              <rect x="364" y="18" width="24" height="82" rx="3" fill="rgba(59,130,246,0.25)"/>
              <rect x="390" y="10" width="24" height="90" rx="3" fill="#3b82f6"/>
              {/* T6 current dashed */}
              <rect x="448" y="14" width="24" height="86" rx="3" fill="rgba(59,130,246,0.15)" stroke="rgba(59,130,246,0.35)" strokeWidth="1" strokeDasharray="3,2"/>
              <rect x="474" y="8"  width="24" height="92" rx="3" fill="rgba(59,130,246,0.2)"  stroke="rgba(59,130,246,0.35)" strokeWidth="1" strokeDasharray="3,2"/>
      
              <text x="50"  y="106" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">T1</text>
              <text x="134" y="106" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">T2</text>
              <text x="218" y="106" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">T3</text>
              <text x="302" y="106" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">T4</text>
              <text x="386" y="106" fill="rgba(96,165,250,0.8)"  fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="600">T5</text>
              <text x="470" y="106" fill="rgba(255,255,255,0.2)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono" fontStyle="italic">T6*</text>
            </svg>
            <div className="flex gap-3 mt-2">
              <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"rgba(59,130,246,0.3)","border":"1px solid var(--accent)"}}></div>Kế hoạch</div>
              <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"var(--accent)"}}></div>Thực hiện</div>
              <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"var(--green)"}}></div>Vượt KH</div>
              <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"rgba(59,130,246,0.2)","border":"1px dashed var(--accent)"}}></div>Dự kiến</div>
            </div>
          </div>
      
          {/* KPI Table chi tiết */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>KPI Tháng 6/2025</h3>
              <a href="#">Xem full →</a>
            </div>
            <table className="w-full border-collapse text-xs">
              <thead className="bg-bg3/40">
                <tr>
                  <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">Chỉ tiêu</th>
                  <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">KH</th>
                  <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">TH</th>
                  <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">%</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-text font-medium">DT Quảng cáo</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">280Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">271Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-yellow/15 text-yellow">96.8%</span></td>
                </tr>
                <tr>
                  <td className="text-text font-medium">DT Phát hành</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">330Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">296Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-yellow/15 text-yellow">89.7%</span></td>
                </tr>
                <tr>
                  <td className="text-text font-medium">DT Dịch vụ</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">120Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">75.8Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-red/15 text-red2">63.2%</span></td>
                </tr>
                <tr>
                  <td className="text-text font-medium">CP In ấn</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">210Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">212Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-red/15 text-red2">100.9%</span></td>
                </tr>
                <tr>
                  <td className="text-text font-medium">CP Lương</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">185Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">182Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-green/15 text-green2">98.4%</span></td>
                </tr>
                <tr>
                  <td className="text-text font-medium">CP Quản lý</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">98Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">97.4Tr</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-green/15 text-green2">99.4%</span></td>
                </tr>
              </tbody>
            </table>
            <div style={{"marginTop":"10px","paddingTop":"8px","borderTop":"1px solid var(--border)","display":"flex","justifyContent":"space-between","alignItems":"center"}}>
              <span style={{"fontSize":"11px","color":"var(--text3)"}}>Lãi gộp ước tính</span>
              <span style={{"fontFamily":"var(--mono)","fontSize":"16px","fontWeight":"800","color":"var(--green2)"}}>+144.4Tr</span>
            </div>
          </div>
        </div>
      
        {/* ══ ROW 4: Công nợ + Tài sản + Module status ══ */}
        <div className="grid grid-cols-3 gap-3.5 mb-3.5">
      
          {/* Công nợ phải thu */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Công Nợ Phải Thu (TK 131)</h3>
              <a href="#">5.2b →</a>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"6px"}}>
              <div className="flex items-center justify-between p-[9px_12px] bg-bg3 rounded-[7px] mb-1.5 cursor-pointer transition-colors duration-100 hover:bg-bg4 last:mb-0">
                <div>
                  <div className="text-xs font-medium text-text">Cty CP Truyền Thông ABC</div>
                  <div className="text-[10px] text-text3 mt-[1px]">Quảng cáo báo giấy</div>
                </div>
                <div>
                  <div className="font-mono text-[13px] font-bold text-right" style={{"color":"var(--red2)"}}>85.000.000</div>
                  <div className="text-[10px] mt-[1px] text-right" style={{"color":"var(--red2)"}}>⚠ Quá hạn 45 ngày</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-[9px_12px] bg-bg3 rounded-[7px] mb-1.5 cursor-pointer transition-colors duration-100 hover:bg-bg4 last:mb-0">
                <div>
                  <div className="text-xs font-medium text-text">Cty XYZ Media</div>
                  <div className="text-[10px] text-text3 mt-[1px]">Quảng cáo online</div>
                </div>
                <div>
                  <div className="font-mono text-[13px] font-bold text-right" style={{"color":"var(--yellow)"}}>42.500.000</div>
                  <div className="text-[10px] mt-[1px] text-right" style={{"color":"var(--yellow)"}}>⚠ Quá hạn 12 ngày</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-[9px_12px] bg-bg3 rounded-[7px] mb-1.5 cursor-pointer transition-colors duration-100 hover:bg-bg4 last:mb-0">
                <div>
                  <div className="text-xs font-medium text-text">ĐL Phát hành MN</div>
                  <div className="text-[10px] text-text3 mt-[1px]">Phát hành báo</div>
                </div>
                <div>
                  <div className="font-mono text-[13px] font-bold text-right">28.200.000</div>
                  <div className="text-[10px] mt-[1px] text-right" style={{"color":"var(--green2)"}}>✓ Trong hạn</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-[9px_12px] bg-bg3 rounded-[7px] mb-1.5 cursor-pointer transition-colors duration-100 hover:bg-bg4 last:mb-0">
                <div>
                  <div className="text-xs font-medium text-text" style={{"color":"var(--text3)"}}>+ 8 khách hàng khác</div>
                </div>
                <div>
                  <div className="font-mono text-[13px] font-bold text-right" style={{"color":"var(--text2)"}}>112.000.000</div>
                </div>
              </div>
            </div>
            <div style={{"marginTop":"8px","padding":"8px 10px","background":"var(--bg3)","borderRadius":"7px","display":"flex","justifyContent":"space-between","alignItems":"center"}}>
              <span style={{"fontSize":"11px","color":"var(--text3)"}}>Tổng phải thu</span>
              <span style={{"fontFamily":"var(--mono)","fontSize":"18px","fontWeight":"800","color":"var(--accent2)"}}>267.7Tr</span>
            </div>
          </div>
      
          {/* Công nợ phải trả */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Công Nợ Phải Trả (TK 331)</h3>
              <a href="#">4.2b →</a>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"6px"}}>
              <div className="flex items-center justify-between p-[9px_12px] bg-bg3 rounded-[7px] mb-1.5 cursor-pointer transition-colors duration-100 hover:bg-bg4 last:mb-0">
                <div>
                  <div className="text-xs font-medium text-text">Cty In ấn Tiến Bộ</div>
                  <div className="text-[10px] text-text3 mt-[1px]">In ấn sản xuất</div>
                </div>
                <div>
                  <div className="font-mono text-[13px] font-bold text-right" style={{"color":"var(--red2)"}}>120.000.000</div>
                  <div className="text-[10px] mt-[1px] text-right" style={{"color":"var(--red2)"}}>⚠ Đến hạn 3 ngày</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-[9px_12px] bg-bg3 rounded-[7px] mb-1.5 cursor-pointer transition-colors duration-100 hover:bg-bg4 last:mb-0">
                <div>
                  <div className="text-xs font-medium text-text">NCC Vật tư CCDC</div>
                  <div className="text-[10px] text-text3 mt-[1px]">Vật tư văn phòng</div>
                </div>
                <div>
                  <div className="font-mono text-[13px] font-bold text-right" style={{"color":"var(--yellow)"}}>35.400.000</div>
                  <div className="text-[10px] mt-[1px] text-right" style={{"color":"var(--yellow)"}}>⚠ Đến hạn 7 ngày</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-[9px_12px] bg-bg3 rounded-[7px] mb-1.5 cursor-pointer transition-colors duration-100 hover:bg-bg4 last:mb-0">
                <div>
                  <div className="text-xs font-medium text-text">Dịch vụ phân phối</div>
                  <div className="text-[10px] text-text3 mt-[1px]">Dịch vụ</div>
                </div>
                <div>
                  <div className="font-mono text-[13px] font-bold text-right">18.900.000</div>
                  <div className="text-[10px] mt-[1px] text-right" style={{"color":"var(--green2)"}}>✓ Còn 15 ngày</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-[9px_12px] bg-bg3 rounded-[7px] mb-1.5 cursor-pointer transition-colors duration-100 hover:bg-bg4 last:mb-0">
                <div>
                  <div className="text-xs font-medium text-text" style={{"color":"var(--text3)"}}>+ 5 NCC khác</div>
                </div>
                <div>
                  <div className="font-mono text-[13px] font-bold text-right" style={{"color":"var(--text2)"}}>52.300.000</div>
                </div>
              </div>
            </div>
            <div style={{"marginTop":"8px","padding":"8px 10px","background":"var(--bg3)","borderRadius":"7px","display":"flex","justifyContent":"space-between","alignItems":"center"}}>
              <span style={{"fontSize":"11px","color":"var(--text3)"}}>Tổng phải trả</span>
              <span style={{"fontFamily":"var(--mono)","fontSize":"18px","fontWeight":"800","color":"var(--red2)"}}>226.6Tr</span>
            </div>
          </div>
      
          {/* Deadline thuế + Module status */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline" style={{"marginBottom":"10px"}}>
              <h3>Deadline Thuế & Báo Cáo</h3>
            </div>
            <div style={{"marginBottom":"14px"}}>
              <div className="flex items-center justify-between py-2 border-b border-border last:border-none last:pb-0">
                <div>
                  <div className="text-xs font-medium text-text">Tờ khai GTGT T5/2025</div>
                  <div className="text-[10px] text-text3 mt-0.5">Module 9.2b · Chưa nộp · HT ngay</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-extrabold text-right leading-none text-red2">3</div>
                  <div className="text-[9px] text-text3 text-right">ngày còn</div>
                </div>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border last:border-none last:pb-0">
                <div>
                  <div className="text-xs font-medium text-text">Báo cáo BCTC Q2/2025</div>
                  <div className="text-[10px] text-text3 mt-0.5">Module 9.1a · Hạn 30/07/2025</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-extrabold text-right leading-none text-yellow">26</div>
                  <div className="text-[9px] text-text3 text-right">ngày còn</div>
                </div>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border last:border-none last:pb-0">
                <div>
                  <div className="text-xs font-medium text-text">Khóa sổ T6/2025</div>
                  <div className="text-[10px] text-text3 mt-0.5">Module 1.1b · Cuối tháng</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-extrabold text-right leading-none text-green2">27</div>
                  <div className="text-[9px] text-text3 text-right">ngày còn</div>
                </div>
              </div>
            </div>
      
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline" style={{"marginBottom":"8px"}}>
              <h3>Trạng Thái Module</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-green shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>Đã xử lý</div>
                <div className="text-[11px] font-semibold text-text2">Kế toán TH</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"}}>67 bút toán</div>
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-yellow shadow-[0_0_5px_rgba(245,158,11,0.5)]"></div>Chờ duyệt</div>
                <div className="text-[11px] font-semibold text-text2">Vốn bằng tiền</div>
                <div style={{"fontSize":"10px","color":"var(--yellow)","fontFamily":"var(--mono)"}}>8 phiếu</div>
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-red shadow-[0_0_5px_rgba(239,68,68,0.5)]"></div>Chưa xử lý</div>
                <div className="text-[11px] font-semibold text-text2">TSCĐ — KH</div>
                <div style={{"fontSize":"10px","color":"var(--red2)","fontFamily":"var(--mono)"}}>3 tài sản</div>
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-yellow shadow-[0_0_5px_rgba(245,158,11,0.5)]"></div>Chờ đối chiếu</div>
                <div className="text-[11px] font-semibold text-text2">Ngân hàng</div>
                <div style={{"fontSize":"10px","color":"var(--yellow)","fontFamily":"var(--mono)"}}>28 GD</div>
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-green shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>Hoàn thành</div>
                <div className="text-[11px] font-semibold text-text2">Tiền lương</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"}}>T5 đã chi</div>
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-green shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>Cập nhật</div>
                <div className="text-[11px] font-semibold text-text2">Hàng tồn kho</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"}}>12 phiếu</div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ══ ROW 5: Trend 12 tháng + Activity Log ══ */}
        <div className="grid grid-cols-[3fr_2fr] gap-3.5 mb-3.5" style={{"marginBottom":"0"}}>
          {/* Trend chart */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"marginBottom":"0"}}>
            <div className="text-xs font-semibold text-text2 mb-3 flex items-center justify-between">
              Xu Hướng Doanh Thu & Chi Phí — 12 Tháng Cuộn
              <div className="flex gap-1">
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer bg-bg4 text-text2 border-none transition-colors duration-100">DT & CP</button>
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer text-text3 bg-transparent border-none transition-colors duration-100 hover:bg-bg4 hover:text-text2">Lãi gộp</button>
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer text-text3 bg-transparent border-none transition-colors duration-100 hover:bg-bg4 hover:text-text2">Cùng kỳ</button>
              </div>
            </div>
            <svg viewBox="0 0 680 90" xmlns="http://www.w3.org/2000/svg" style={{"width":"100%","height":"90px"}}>
              <line x1="0" y1="0"  x2="680" y2="0"  stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              <line x1="0" y1="30" x2="680" y2="30" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              <line x1="0" y1="60" x2="680" y2="60" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              <defs>
                <linearGradient id="gDT" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%"   style={{"stopColor":"#3b82f6","stopOpacity":"0.3"}}/>
                  <stop offset="100%" style={{"stopColor":"#3b82f6","stopOpacity":"0.02"}}/>
                </linearGradient>
                <linearGradient id="gCP" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%"   style={{"stopColor":"#f97316","stopOpacity":"0.2"}}/>
                  <stop offset="100%" style={{"stopColor":"#f97316","stopOpacity":"0.02"}}/>
                </linearGradient>
              </defs>
              <path d="M0,68 L57,62 L114,55 L171,58 L228,50 L285,45 L342,48 L399,42 L456,38 L513,44 L570,35 L627,28 L680,25 L680,90 L0,90 Z" fill="url(#gDT)"/>
              <path d="M0,68 L57,62 L114,55 L171,58 L228,50 L285,45 L342,48 L399,42 L456,38 L513,44 L570,35 L627,28 L680,25" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M0,74 L57,70 L114,68 L171,72 L228,65 L285,62 L342,65 L399,60 L456,58 L513,62 L570,55 L627,52 L680,48 L680,90 L0,90 Z" fill="url(#gCP)"/>
              <path d="M0,74 L57,70 L114,68 L171,72 L228,65 L285,62 L342,65 L399,60 L456,58 L513,62 L570,55 L627,52 L680,48" fill="none" stroke="var(--orange)" strokeWidth="1.5" strokeDasharray="4,3" strokeLinejoin="round"/>
              <line x1="627" y1="0" x2="627" y2="90" stroke="rgba(59,130,246,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
              <circle cx="627" cy="28" r="3.5" fill="var(--accent)"/>
              <circle cx="627" cy="52" r="3"   fill="var(--orange)"/>
              <text x="0"   y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T7/24</text>
              <text x="57"  y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T8</text>
              <text x="114" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T9</text>
              <text x="171" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T10</text>
              <text x="228" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T11</text>
              <text x="285" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T12</text>
              <text x="342" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T1/25</text>
              <text x="399" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T2</text>
              <text x="456" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T3</text>
              <text x="513" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T4</text>
              <text x="570" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T5</text>
              <text x="627" y="86" fill="rgba(96,165,250,0.8)"  fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="600">T6</text>
              <text x="680" y="86" fill="rgba(255,255,255,0.15)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono" fontStyle="italic">T7*</text>
            </svg>
            <div className="flex gap-3 mt-2">
              <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"var(--accent)"}}></div>Doanh thu</div>
              <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"var(--orange)","opacity":"0.7"}}></div>Chi phí</div>
              <div style={{"marginLeft":"auto","fontSize":"10px","color":"var(--text3)","fontStyle":"italic"}}>* T7/2025 — Dự báo</div>
            </div>
          </div>
      
          {/* Activity log */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"marginBottom":"0"}}>
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Nhật Ký Thao Tác</h3>
              <a href="#">G4 →</a>
            </div>
            <div>
              <div className="grid grid-cols-[46px_1fr] gap-2 py-[7px] border-b border-border last:border-none items-start">
                <span className="text-[10px] text-text3 font-mono pt-[1px]">08:24</span>
                <span className="text-[11.5px] text-text2 leading-relaxed"><strong>tran.binh</strong> nhập phiếu hạch toán <span className="text-accent2 font-mono text-[10.5px]">HT-0067</span></span>
              </div>
              <div className="grid grid-cols-[46px_1fr] gap-2 py-[7px] border-b border-border last:border-none items-start">
                <span className="text-[10px] text-text3 font-mono pt-[1px]">08:18</span>
                <span className="text-[11.5px] text-text2 leading-relaxed"><strong>le.cuc</strong> lập phiếu thu <span className="text-accent2 font-mono text-[10.5px]">PT-0044</span> — 22.000.000 VND</span>
              </div>
              <div className="grid grid-cols-[46px_1fr] gap-2 py-[7px] border-b border-border last:border-none items-start">
                <span className="text-[10px] text-text3 font-mono pt-[1px]">08:15</span>
                <span className="text-[11.5px] text-text2 leading-relaxed"><strong>nguyen.an</strong> duyệt phiếu chi <span className="text-accent2 font-mono text-[10.5px]">PC-0038</span></span>
              </div>
              <div className="grid grid-cols-[46px_1fr] gap-2 py-[7px] border-b border-border last:border-none items-start">
                <span className="text-[10px] text-text3 font-mono pt-[1px]">07:55</span>
                <span className="text-[11.5px] text-text2 leading-relaxed"><strong>tran.binh</strong> nhập hóa đơn mua hàng <span className="text-accent2 font-mono text-[10.5px]">MH-0031</span></span>
              </div>
              <div className="grid grid-cols-[46px_1fr] gap-2 py-[7px] border-b border-border last:border-none items-start">
                <span className="text-[10px] text-text3 font-mono pt-[1px]">07:40</span>
                <span className="text-[11.5px] text-text2 leading-relaxed"><strong>le.cuc</strong> lập phiếu chi <span className="text-accent2 font-mono text-[10.5px]">PC-0037</span> — 8.500.000 VND</span>
              </div>
              <div className="grid grid-cols-[46px_1fr] gap-2 py-[7px] border-b border-border last:border-none items-start">
                <span className="text-[10px] text-text3 font-mono pt-[1px]">Hôm qua</span>
                <span className="text-[11.5px] text-text2 leading-relaxed"><strong>nguyen.an</strong> khóa sổ tháng 5/2025 hoàn tất</span>
              </div>
              <div className="grid grid-cols-[46px_1fr] gap-2 py-[7px] border-b border-border last:border-none items-start">
                <span className="text-[10px] text-text3 font-mono pt-[1px]">Hôm qua</span>
                <span className="text-[11.5px] text-text2 leading-relaxed"><strong>giam.doc</strong> duyệt phiếu chi <span className="text-accent2 font-mono text-[10.5px]">PC-0035</span> cấp GĐ</span>
              </div>
              <div className="grid grid-cols-[46px_1fr] gap-2 py-[7px] border-b border-border last:border-none items-start">
                <span className="text-[10px] text-text3 font-mono pt-[1px]">Hôm qua</span>
                <span className="text-[11.5px] text-text2 leading-relaxed"><strong>tran.binh</strong> nhập <span style={{"color":"var(--text)"}}>5 bút toán</span> hạch toán lương T5</span>
              </div>
            </div>
          </div>
        </div>
      
      </div>
      {/* end .content */}
      
      {/* ── BOTTOM BAR ── */}
      <div className="h-[68px] bg-bg2 border-t border-border flex items-center px-5 gap-0 shrink-0 relative z-[100] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-accent/40 before:to-transparent">
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Doanh Thu T6</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none">642.8<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-green2">▲ 2.1% so T5</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Chi Phí T6</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none">498.4<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5" style={{"color":"var(--yellow)"}}>▲ 3.2% vs kỳ trước</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Chênh lệch</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--green2)"}}>+144.4<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-green2">KH: 200Tr — 72.2%</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Tiền Tồn Quỹ</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--cyan)"}}>403.3<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5" style={{"color":"var(--text3)"}}>TM: 48.3 | NH: 354.9</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Phải Thu</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--accent2)"}}>267.7<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5" style={{"color":"var(--yellow)"}}>⚠ 2 KH quá hạn</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Phải Trả</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--orange)"}}>226.6<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-red2">⚠ 1 NCC đến hạn 3N</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Chờ Duyệt</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--red2)"}}>22<span className="text-[13px] font-medium text-text3 ml-0.5"> CT</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-red2">5 phiếu thu khẩn</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">GTGT Hạn Nộp</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--red2)"}}>3<span className="text-[13px] font-medium text-text3 ml-0.5"> ngày</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-red2">T5/2025 chưa nộp</div>
        </div>
      
        <div className="flex items-center gap-1.5 px-4 border-r border-border">
          <div className="w-[7px] h-[7px] rounded-full bg-green animate-pulse"></div>
          <span className="text-[11px] text-text3">Live · T6/2025</span>
        </div>
        <div className="text-[10px] text-text3 font-mono pl-4" id="clock">--:--:--</div>
      </div>
      
      <div className="fixed bottom-[78px] right-4 text-[9px] text-white/5 tracking-widest uppercase font-mono pointer-events-none">PHẦN MỀM KẾ TOÁN BÁO CHÍ · TT24/2024/TT-BTC</div>
      
      
      
    </>
  );
}
