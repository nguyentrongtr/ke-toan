/* eslint-disable no-undef */
"use client";

import { useState, useEffect } from "react";
import "./page.css";

export default function SoQuyTienMatPage() {
  return (
    <>
      
      
      {/* ── NAV ── */}
      <nav className="h-[52px] bg-bg2 border-b border-border flex items-center px-4 gap-1 shrink-0 relative z-[100]">
        <a className="flex items-center gap-2 mr-5 no-underline shrink-0" href="#">
          <div className="w-7 h-7 bg-gradient-to-br from-accent to-purple rounded-[6px] flex items-center justify-center text-[13px] font-extrabold text-white tracking-[-0.5px]">KT</div>
          <div>
            <div className="text-[13px] font-bold text-text line-clamp-1 leading-[1.1]">Kế toán Báo chí</div>
            <div className="text-[9px] font-normal text-text3 tracking-[0.5px]">TT24/2024/TT-BTC</div>
          </div>
        </a>
        <div className="w-px h-6 bg-border mx-2 shrink-0"></div>
      
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">⊞ Dashboard</button>
      
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">🗂 Quản trị ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Tham số hệ thống</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Tháng hoạt động</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Hệ thống tài khoản</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Quản lý người dùng</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent)"}}></span>Phân quyền</div>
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
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-accent/15 text-accent2 shrink-0">💵 Vốn bằng tiền ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <a href="/phieu-thu" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Phiếu thu</a>
            <a href="/phieu-chi" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Phiếu chi / UNC</a>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Tạm ứng</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{"background":"rgba(59,130,246,0.1)","color":"var(--accent2)"}}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--accent2)"}}></span>Sổ quỹ</div>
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
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Thuế GTGT</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Phân tích chi phí</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Phân tích lãi lỗ</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Dashboard KPI</div>
          </div>
        </div>
      
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">⚙ Tiện ích <span className="bg-red text-white text-[9px] font-bold rounded-lg px-1.5 min-w-[16px] text-center">3</span></button>
      
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-bg3 border border-border rounded-md px-2.5 h-[30px] text-xs text-text2 cursor-pointer hover:border-border2 hover:text-text shrink-0">📅 Tháng 5/2025 ▾</div>
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0">🔔<div className="absolute top-[5px] right-[5px] w-1.5 h-1.5 rounded-full bg-red border-[1.5px] border-bg2"></div></div>
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0">🔍</div>
          <div className="relative group shrink-0" style={{ marginLeft: "auto", position: "relative" }}>
            <div className="flex items-center gap-1.5 px-2 h-[30px] bg-bg3 border border-border rounded-md cursor-pointer hover:border-border2 shrink-0" style={{ marginLeft: 0 }}>
              
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-accent to-purple flex items-center justify-center text-[9px] font-bold text-white">NG</div>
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
      
        {/* PAGE HEADER */}
        <div className="flex items-start justify-between mb-[18px]">
          <div>
            <div className="text-lg font-bold text-text flex items-center gap-2">
              Sổ Quỹ Tiền Mặt
              <span className="text-[9.5px] font-semibold tracking-[0.8px] bg-accent/15 text-accent2 border border-accent/30 px-[7px] py-[2px] rounded font-mono">S11-H</span>
              <span className="text-[9.5px] font-semibold tracking-[0.8px] bg-accent/15 text-accent2 border border-accent/30 px-[7px] py-[2px] rounded font-mono" style={{"background":"rgba(16,185,129,.12)","color":"var(--green2)","borderColor":"rgba(16,185,129,.3)"}}>TK 111</span>
              <span className="text-[9.5px] font-semibold tracking-[0.8px] bg-accent/15 text-accent2 border border-accent/30 px-[7px] py-[2px] rounded font-mono" style={{"background":"rgba(139,92,246,.1)","color":"#a78bfa","borderColor":"rgba(139,92,246,.3)"}}>VND</span>
            </div>
            <div className="text-xs text-text3 mt-0.5">Tháng 5/2025 · Quỹ chính — Tòa soạn · Thủ quỹ: Lê Thị Hoa</div>
          </div>
          <div className="flex gap-2 items-center">
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150">⬇ Xuất Excel</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150">🖨 In sổ quỹ</button>
            <div className="w-px h-6 bg-border mx-2 shrink-0"></div>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none bg-green text-white hover:bg-green-600 transition-all duration-150" onClick={() => { window.location.href = "/phieu-thu"; }}>+ Phiếu thu</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none bg-red text-white hover:bg-red-600 transition-all duration-150" onClick={() => { window.location.href = "/phieu-chi"; }}>− Phiếu chi</button>
          </div>
        </div>
      
        {/* KPI ROW */}
        <div className="grid grid-cols-4 gap-3 mb-3.5">
          <div className="bg-bg2 border border-border rounded-lg p-[14px_16px] relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="absolute top-0 right-0 w-[3px] h-full rounded-r-lg" style={{"background":"var(--accent)"}}></div>
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-1.5 flex items-center justify-between">💰 Tồn đầu kỳ</div>
            <div className="text-[22px] font-extrabold font-mono text-text leading-none mb-1">45,200<span className="text-[13px] font-medium text-text3 ml-0.5">K</span></div>
            <div className="text-[10.5px] text-text3" style={{"color":"var(--text3)"}}>Số dư ngày 01/05/2025</div>
          </div>
          <div className="bg-bg2 border border-border rounded-lg p-[14px_16px] relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="absolute top-0 right-0 w-[3px] h-full rounded-r-lg" style={{"background":"var(--green)"}}></div>
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-1.5 flex items-center justify-between"><span style={{"color":"var(--green2)"}}>▲</span> Tổng nhập quỹ</div>
            <div className="text-[22px] font-extrabold font-mono text-text leading-none mb-1" style={{"color":"var(--green2)"}}>312,750<span className="text-[13px] font-medium text-text3 ml-0.5">K</span></div>
            <div className="text-[10.5px] text-text3"><span className="text-green2">↑ 8.4%</span> so cùng kỳ năm trước</div>
          </div>
          <div className="bg-bg2 border border-border rounded-lg p-[14px_16px] relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="absolute top-0 right-0 w-[3px] h-full rounded-r-lg" style={{"background":"var(--red)"}}></div>
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-1.5 flex items-center justify-between"><span style={{"color":"var(--red2)"}}>▼</span> Tổng xuất quỹ</div>
            <div className="text-[22px] font-extrabold font-mono text-text leading-none mb-1" style={{"color":"var(--red2)"}}>287,440<span className="text-[13px] font-medium text-text3 ml-0.5">K</span></div>
            <div className="text-[10.5px] text-text3"><span className="text-yellow">↑ 5.1%</span> so cùng kỳ năm trước</div>
          </div>
          <div className="bg-bg2 border border-border rounded-lg p-[14px_16px] relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="absolute top-0 right-0 w-[3px] h-full rounded-r-lg" style={{"background":"var(--cyan)"}}></div>
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-1.5 flex items-center justify-between">🏦 Tồn cuối kỳ</div>
            <div className="text-[22px] font-extrabold font-mono text-text leading-none mb-1" style={{"color":"var(--accent2)"}}>70,510<span className="text-[13px] font-medium text-text3 ml-0.5">K</span></div>
            <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-full bg-gradient-to-r from-accent to-cyan transition-all duration-1000" style={{"width":"62%","background":"linear-gradient(90deg,var(--cyan),var(--accent))"}}></div></div>
            <div className="text-[10.5px] text-text3"><span style={{"color":"var(--cyan)"}}>62%</span> hạn mức quỹ (114 Tr)</div>
          </div>
        </div>
      
        {/* MAIN GRID */}
        <div className="grid grid-cols-[1fr_308px] gap-3 mb-3">
      
          {/* LEFT: SỔ GIAO DỊCH */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Giao dịch tháng 5/2025</h3>
              <div style={{"display":"flex","alignItems":"center","gap":"10px"}}>
                <span style={{"fontSize":"11px","color":"var(--text3)","fontFamily":"var(--mono)"}}>47 dòng / 11 hiển thị</span>
                <a className="text-[11px] text-text3 cursor-pointer no-underline hover:text-accent2">Xem tất cả →</a>
              </div>
            </div>
      
            <div className="flex flex-wrap gap-1.5 mb-2.5">
              <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-[20px] text-[11px] font-medium border cursor-pointer transition-all duration-150 text-accent2 border-accent/40 bg-accent/10">● Tất cả (47)</div>
              <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-[20px] text-[11px] font-medium border cursor-pointer transition-all duration-150 text-green2 border-green/30 bg-transparent hover:bg-green/10">▲ Thu (22)</div>
              <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-[20px] text-[11px] font-medium border cursor-pointer transition-all duration-150 text-red2 border-red/30 bg-transparent hover:bg-red/8">▼ Chi (25)</div>
              <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-[20px] text-[11px] font-medium border cursor-pointer transition-all duration-150 text-yellow border-yellow/30 bg-transparent hover:bg-yellow/8">↔ Nội bộ (0)</div>
            </div>
      
            <div className="flex items-center gap-2 mb-2.5">
              <div className="flex-1 flex items-center gap-1.5 bg-bg3 border border-border rounded-md px-2.5 h-[30px]">
                <span style={{"color":"var(--text3)","fontSize":"13px"}}>🔍</span>
                <input placeholder="Số PT/PC, người nộp/nhận, diễn giải..." />
              </div>
              <button className="h-[30px] px-2.5 rounded-md text-[11.5px] font-medium bg-bg3 text-text2 border border-border cursor-pointer flex items-center gap-1.25 font-sans whitespace-nowrap hover:border-border2 hover:text-text">📅 01/05 – 31/05</button>
              <button className="h-[30px] px-2.5 rounded-md text-[11.5px] font-medium cursor-pointer flex items-center gap-1.25 font-sans whitespace-nowrap bg-accent/12 text-accent2 border-accent/30">✓ Đã duyệt</button>
              <button className="h-[30px] px-2.5 rounded-md text-[11.5px] font-medium bg-bg3 text-text2 border border-border cursor-pointer flex items-center gap-1.25 font-sans whitespace-nowrap hover:border-border2 hover:text-text">Tất cả trạng thái</button>
            </div>
      
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead className="bg-bg3/40">
                  <tr>
                    <th className="text-left p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap" style={{"width":"52px"}}>Ngày GS</th>
                    <th className="text-left p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap" style={{"width":"72px"}}>Số CT</th>
                    <th className="text-left p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">Đối tượng / Diễn giải</th>
                    <th className="text-left p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap" style={{"width":"60px"}}>TK ĐƯ</th>
                    <th style={{"width":"90px"}}>Nhập quỹ (K)</th>
                    <th style={{"width":"90px"}}>Xuất quỹ (K)</th>
                    <th style={{"width":"90px"}}>Tồn quỹ (K)</th>
                    <th className="text-left p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap" style={{"width":"92px"}}>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="text-left text-text3 font-mono text-[11px]">01/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PT0208</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">Cty CP TT ABC</span><span className="text-[10.5px] text-text3 block mt-[1px]">Thu QC báo giấy T5 theo HĐ-48/2025</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">511</td>
                    <td className="text-green2 font-bold font-mono text-[11.5px]">+15,000</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">60,200</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-green/15 text-green2"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="text-left text-text3 font-mono text-[11px]">02/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PC0181</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">Nguyễn Thị Lan</span><span className="text-[10.5px] text-text3 block mt-[1px]">Tạm ứng công tác phí Hà Nội T5</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">141</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-red2 font-bold font-mono text-[11.5px]">-3,500</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">56,700</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-green/15 text-green2"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="text-left text-text3 font-mono text-[11px]">05/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PT0209</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">ĐL Phát hành MN</span><span className="text-[10.5px] text-text3 block mt-[1px]">Thanh toán tiền báo kỳ 04/2025</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">131</td>
                    <td className="text-green2 font-bold font-mono text-[11.5px]">+28,500</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">85,200</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-green/15 text-green2"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="text-left text-text3 font-mono text-[11px]">07/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PC0182</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">Nhà in Tiến Bộ</span><span className="text-[10.5px] text-text3 block mt-[1px]">Thanh toán in ấn kỳ 18–20/05/2025</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">331</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-red2 font-bold font-mono text-[11.5px]">-42,100</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">43,100</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-green/15 text-green2"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="text-left text-text3 font-mono text-[11px]">10/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PC0183</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">Chi lương tháng 4</span><span className="text-[10.5px] text-text3 block mt-[1px]">Lương CBCNV tháng 4/2025 (178 người)</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">334</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-red2 font-bold font-mono text-[11.5px]">-120,500</td>
                    <td className="text-text font-bold font-mono text-[11.5px] text-yellow">-77,400</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-green/15 text-green2"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Đã duyệt</span></td>
                  </tr>
                  <tr style={{"background":"rgba(59,130,246,.03)"}}>
                    <td className="text-left text-text3 font-mono text-[11px]">12/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PT0210</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">Rút MB Bank bổ sung quỹ</span><span className="text-[10.5px] text-text3 block mt-[1px]">Rút tiền NH bổ sung quỹ tiền mặt</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">112</td>
                    <td className="text-green2 font-bold font-mono text-[11.5px]">+150,000</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">72,600</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-green/15 text-green2"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="text-left text-text3 font-mono text-[11px]">15/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PC0184</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">VP & Điện nước T5</span><span className="text-[10.5px] text-text3 block mt-[1px]">Chi phí văn phòng, điện, nước tháng 5</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">642</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-red2 font-bold font-mono text-[11.5px]">-8,900</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">63,700</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-green/15 text-green2"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="text-left text-text3 font-mono text-[11px]">18/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PT0211</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">Online Media JSC</span><span className="text-[10.5px] text-text3 block mt-[1px]">Thu QC digital tháng 5/2025</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">511</td>
                    <td className="text-green2 font-bold font-mono text-[11.5px]">+22,000</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">85,700</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-green/15 text-green2"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="text-left text-text3 font-mono text-[11px]">22/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PC0185</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">Trần Văn Bình</span><span className="text-[10.5px] text-text3 block mt-[1px]">Hoàn tạm ứng công tác phí T4</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">141</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-red2 font-bold font-mono text-[11.5px]">-4,200</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">81,500</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-yellow/15 text-yellow"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Chờ duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="text-left text-text3 font-mono text-[11px]">25/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PT0212</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">Nguyễn Văn A — NV002</span><span className="text-[10.5px] text-text3 block mt-[1px]">Thu lại tạm ứng chưa quyết toán</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">141</td>
                    <td className="text-green2 font-bold font-mono text-[11.5px]">+2,500</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">84,000</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-yellow/15 text-yellow"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Chờ duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="text-left text-text3 font-mono text-[11px]">28/05</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-accent2 font-semibold cursor-pointer text-[11.5px] hover:underline">PC0186</span></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="text-text font-medium block">Nộp BHXH + BHYT T4</span><span className="text-[10.5px] text-text3 block mt-[1px]">Phần đơn vị đóng tháng 4/2025</span></td>
                    <td className="text-left text-text3 font-mono text-[11px]">338</td>
                    <td className="text-text3 font-mono text-[11.5px]">—</td>
                    <td className="text-red2 font-bold font-mono text-[11.5px]">-13,490</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">70,510</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-left font-sans text-xs"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold font-mono bg-text3/12 text-text3"><span className="w-1.25 h-1.25 rounded-full bg-current"></span>Nháp</span></td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td colspan="4" className="text-left">Cộng phát sinh tháng 5/2025</td>
                    <td className="text-green2 font-bold font-mono text-[11.5px]">+312,750</td>
                    <td className="text-red2 font-bold font-mono text-[11.5px]">-287,440</td>
                    <td className="text-text font-bold font-mono text-[11.5px]">70,510</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"></td>
                  </tr>
                </tfoot>
              </table>
            </div>
      
            <div className="flex gap-1.5 mt-2.5 flex-wrap">
              <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150" style={{"fontSize":"11px"}}>📤 Xuất danh sách</button>
              <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150" style={{"fontSize":"11px"}}>📋 In bảng kê</button>
              <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150" style={{"fontSize":"11px"}}>✅ Đối chiếu thủ quỹ</button>
              <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150" style={{"fontSize":"11px","marginLeft":"auto","color":"var(--yellow2)","borderColor":"rgba(245,158,11,.3)"}}>🔒 Khóa sổ T5</button>
            </div>
          </div>
      
          {/* SIDEBAR */}
          <div className="flex flex-col gap-3">
      
            {/* TỔNG HỢP */}
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
              <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline"><h3>Tổng hợp quỹ</h3><span className="text-[11px] text-text3 cursor-pointer no-underline hover:text-accent2">T5/2025</span></div>
              <div className="flex justify-between items-center py-1.5 border-b border-border">
                <span className="text-[11px] text-text3">Tồn đầu kỳ</span>
                <span className="text-xs font-semibold font-mono text-text">45,200,000</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-border">
                <span className="text-[11px] text-text3" style={{"color":"var(--green2)"}}>▲ Tổng nhập quỹ</span>
                <span className="text-xs font-semibold font-mono text-text" style={{"color":"var(--green2)"}}>312,750,000</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-border">
                <span className="text-[11px] text-text3" style={{"color":"var(--red2)"}}>▼ Tổng xuất quỹ</span>
                <span className="text-xs font-semibold font-mono text-text" style={{"color":"var(--red2)"}}>287,440,000</span>
              </div>
              <div style={{"height":"1px","background":"var(--border2)","margin":"4px 0"}}></div>
              <div className="flex justify-between items-center py-1.5 border-b border-border">
                <span className="text-[11px] text-text3" style={{"fontWeight":"600","color":"var(--text2)"}}>Tồn cuối kỳ (sổ)</span>
                <span className="text-xs font-semibold font-mono text-text" style={{"color":"var(--accent2)","fontSize":"14px"}}>70,510,000</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-border">
                <span className="text-[11px] text-text3">Kiểm kê thực tế</span>
                <span className="text-xs font-semibold font-mono text-text" style={{"color":"var(--yellow2)"}}>Chưa kiểm kê</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-border">
                <span className="text-[11px] text-text3">Chênh lệch</span>
                <span className="text-xs font-semibold font-mono text-text" style={{"color":"var(--text3)"}}>—</span>
              </div>
      
              <div className="h-px bg-border my-2.5"></div>
              <div style={{"fontSize":"10px","color":"var(--text3)","marginBottom":"8px","fontWeight":"600","letterSpacing":".5px","textTransform":"uppercase"}}>Thu/Chi 6 tháng gần nhất</div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-text3 w-5 text-right font-mono">T12</span>
                  <div className="flex-1 h-1.25 bg-bg4 rounded-[3px] overflow-hidden"><div className="h-full rounded-[3px]" style={{"width":"55%","background":"linear-gradient(90deg,var(--green),#0d9488)"}}></div></div>
                  <span className="text-[10px] font-mono text-text3 w-10 text-right" style={{"color":"var(--green2)"}}>+274Tr</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-text3 w-5 text-right font-mono">T1</span>
                  <div className="flex-1 h-1.25 bg-bg4 rounded-[3px] overflow-hidden"><div className="h-full rounded-[3px]" style={{"width":"60%","background":"linear-gradient(90deg,var(--red),#f97316)"}}></div></div>
                  <span className="text-[10px] font-mono text-text3 w-10 text-right" style={{"color":"var(--red2)"}}>-298Tr</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-text3 w-5 text-right font-mono">T2</span>
                  <div className="flex-1 h-1.25 bg-bg4 rounded-[3px] overflow-hidden"><div className="h-full rounded-[3px]" style={{"width":"45%","background":"linear-gradient(90deg,var(--green),#0d9488)"}}></div></div>
                  <span className="text-[10px] font-mono text-text3 w-10 text-right" style={{"color":"var(--green2)"}}>+223Tr</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-text3 w-5 text-right font-mono">T3</span>
                  <div className="flex-1 h-1.25 bg-bg4 rounded-[3px] overflow-hidden"><div className="h-full rounded-[3px]" style={{"width":"62%","background":"linear-gradient(90deg,var(--green),#0d9488)"}}></div></div>
                  <span className="text-[10px] font-mono text-text3 w-10 text-right" style={{"color":"var(--green2)"}}>+308Tr</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-text3 w-5 text-right font-mono">T4</span>
                  <div className="flex-1 h-1.25 bg-bg4 rounded-[3px] overflow-hidden"><div className="h-full rounded-[3px]" style={{"width":"57%","background":"linear-gradient(90deg,var(--red),#f97316)"}}></div></div>
                  <span className="text-[10px] font-mono text-text3 w-10 text-right" style={{"color":"var(--red2)"}}>-285Tr</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-text3 w-5 text-right font-mono" style={{"color":"var(--accent2)","fontWeight":"600"}}>T5</span>
                  <div className="flex-1 h-1.25 bg-bg4 rounded-[3px] overflow-hidden"><div className="h-full rounded-[3px]" style={{"width":"63%","background":"linear-gradient(90deg,var(--accent),var(--cyan))"}}></div></div>
                  <span className="text-[10px] font-mono text-text3 w-10 text-right" style={{"color":"var(--accent2)"}}>+313Tr</span>
                </div>
              </div>
            </div>
      
            {/* CẢNH BÁO */}
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
              <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline"><h3>Lưu ý & Cảnh báo</h3><a className="text-[11px] text-text3 cursor-pointer no-underline hover:text-accent2">Tất cả →</a></div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-transparent text-[11.5px]">
                <div className="w-1.75 h-1.75 rounded-full shrink-0 mt-1" style={{"background":"var(--yellow2)"}}></div>
                <div className="text-text2 leading-normal flex-1"><strong>PC0185, PC0186</strong> — 2 phiếu chi chờ KT trưởng ký duyệt</div>
                <span className="text-[10px] text-text3 whitespace-nowrap">hôm nay</span>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-transparent text-[11.5px]">
                <div className="w-1.75 h-1.75 rounded-full shrink-0 mt-1" style={{"background":"var(--red2)"}}></div>
                <div className="text-text2 leading-normal flex-1"><strong>10/05</strong> — Tồn quỹ âm <span style={{"color":"var(--red2)","fontWeight":"600"}}>-77.4Tr</span> trước khi rút NH. Cần xem xét</div>
                <span className="text-[10px] text-text3 whitespace-nowrap">10/05</span>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-transparent text-[11.5px]">
                <div className="w-1.75 h-1.75 rounded-full shrink-0 mt-1" style={{"background":"var(--accent2)"}}></div>
                <div className="text-text2 leading-normal flex-1"><strong>Kiểm kê quỹ</strong> — Chưa thực hiện kiểm kê cuối tháng 5</div>
                <span className="text-[10px] text-text3 whitespace-nowrap">31/05</span>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-transparent text-[11.5px]">
                <div className="w-1.75 h-1.75 rounded-full shrink-0 mt-1" style={{"background":"var(--green2)"}}></div>
                <div className="text-text2 leading-normal flex-1"><strong>47/47 phiếu</strong> đã ghi sổ. Khớp nhật ký chung</div>
                <span className="text-[10px] text-text3 whitespace-nowrap">01/06</span>
              </div>
            </div>
      
            {/* XÁC NHẬN */}
            <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
              <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline"><h3>Xác nhận khóa sổ tháng 5</h3></div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-center p-[10px_6px] border border-border rounded-lg">
                  <div className="text-[9.5px] text-text3 mb-1 uppercase tracking-wider">Thủ quỹ</div>
                  <div className="text-xs italic text-text3 mb-0.75">Chưa ký</div>
                  <div className="text-[10px] text-text3">Lê Thị Hoa</div>
                </div>
                <div className="text-center p-[10px_6px] border border-border rounded-lg">
                  <div className="text-[9.5px] text-text3 mb-1 uppercase tracking-wider">KT Trưởng</div>
                  <div className="text-xs italic text-text3 mb-0.75">Chưa ký</div>
                  <div className="text-[10px] text-text3">Phạm Quốc Tuấn</div>
                </div>
              </div>
              <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none bg-accent text-white hover:bg-blue-600 transition-all duration-150" style={{"width":"100%","justifyContent":"center","marginTop":"10px","height":"32px","fontSize":"12.5px"}}>
                🔒 Khóa sổ tháng 5/2025
              </button>
            </div>
      
          </div>
        </div>
      
      </div>
      
    </>
  );
}
