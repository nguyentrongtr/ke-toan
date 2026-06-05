/* eslint-disable no-undef */
"use client";

import { useState, useEffect } from "react";
import "./page.css";

export default function ButToanCuoiKyPage() {
  
    useEffect(() => {
      const scriptEl = document.createElement('script');
      scriptEl.textContent = "// Clock\nfunction tick() {\n  const now = new Date();\n  document.getElementById('clock').textContent =\n    now.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});\n}\ntick(); setInterval(tick,1000);\n\n// Popup\nfunction openPopup() {\n  document.getElementById('overlay').classList.add('open');\n}\nfunction closePopup() {\n  document.getElementById('overlay').classList.remove('open');\n}\nfunction handleOverlayClick(e) {\n  if(e.target === document.getElementById('overlay')) closePopup();\n}\n\n// Entry type\nlet currentType = 'ADJUSTING';\nfunction setType(type, el) {\n  if(el.classList.contains('disabled')) return;\n  currentType = type;\n  document.querySelectorAll('.type-pill:not(.disabled)').forEach(p => {\n    p.className = 'type-pill';\n  });\n  const map = {ADJUSTING:'active-adj', CORRECTING:'active-cor', ADJUSTMENT:'active-tg'};\n  el.classList.add(map[type]);\n  document.querySelectorAll('.type-hint').forEach(h => h.classList.remove('show'));\n  const hint = document.getElementById('hint-'+type);\n  if(hint) hint.classList.add('show');\n  // Show/hide source row\n  document.getElementById('source-row').classList.toggle('show', type==='CORRECTING');\n  // Show/hide auto-reverse\n  document.getElementById('auto-rev-box').style.display = type==='ADJUSTING' ? '' : 'none';\n  // Update popup title badge\n  const typeMap = {ADJUSTING:'ĐIỀU CHỈNH',CORRECTING:'ĐÍNH CHÍNH',ADJUSTMENT:'TĂNG/GIẢM'}; document.querySelector('.ptag').textContent = typeMap[type] || type;\n}\n\n// Period warn\nfunction checkPeriod(el) {\n  const cur = '2025-05';\n  const warn = document.getElementById('period-warn');\n  const hint = document.getElementById('period-hint');\n  if(el.value && el.value < cur) {\n    warn.classList.add('show');\n    hint.style.display = 'none';\n  } else {\n    warn.classList.remove('show');\n    hint.style.display = '';\n  }\n}\n\n// Source entry preview\nfunction showSourcePreview() {\n  document.getElementById('source-input').value = 'ADJ-2024-0100';\n  document.getElementById('source-preview').classList.add('show');\n}\n\n// Auto reverse\nfunction toggleRevDate() {\n  const chk = document.getElementById('auto-rev-chk');\n  document.getElementById('rev-date-row').classList.toggle('show', chk.checked);\n}\n\n// Add/del journal rows\nfunction addRow() {\n  const tbody = document.getElementById('jtbl-body');\n  const idx = tbody.rows.length + 1;\n  const tr = document.createElement('tr');\n  tr.innerHTML = `\n    <td class=\"row-num\">${idx}</td>\n    <td><input type=\"text\" placeholder=\"TK...\" style=\"font-family:var(--mono)\"></td>\n    <td><input type=\"text\" placeholder=\"Diễn giải...\"></td>\n    <td><input class=\"amount\" type=\"text\" placeholder=\"—\"></td>\n    <td><input class=\"amount\" type=\"text\" placeholder=\"—\"></td>\n    <td><button class=\"del-btn\" onclick=\"delRow(this)\">✕</button></td>`;\n  tbody.appendChild(tr);\n}\nfunction delRow(btn) {\n  const tbody = document.getElementById('jtbl-body');\n  if(tbody.rows.length > 1) btn.closest('tr').remove();\n}\n\n// Keyboard ESC\ndocument.addEventListener('keydown', e => { if(e.key==='Escape') closePopup(); });";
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
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">⊞ Bảng điều khiển</button>
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-accent/15 text-accent2 shrink-0">📒 Kế toán TH ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Phiếu hạch toán</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{"background":"var(--bg4)","color":"var(--text)"}}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--purple)"}}></span>Bút toán cuối kỳ</div>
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
            <a href="/so-quy-tien-mat" className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline" style={{ textDecoration: "none" }}><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--green)"}}></span>Sổ quỹ</a>
          </div>
        </div>
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">🛒 Mua / Bán ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Phiếu mua hàng</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Hóa đơn bán hàng</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--orange)"}}></span>Công nợ phải trả / thu</div>
          </div>
        </div>
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">📦 Kho / TSCĐ ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--cyan)"}}></span>Danh mục TSCĐ</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--cyan)"}}></span>Tính khấu hao</div>
          </div>
        </div>
        <div className="relative group shrink-0">
          <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">📊 Báo cáo ▾</button>
          <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] z-[999] bg-bg3 border border-border2 rounded-lg p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] mt-0 before:content-[''] before:absolute before:top-[-8px] before:inset-x-0 before:h-2">
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>BCTC — B01/B02</div>
            <div className="p-[7px_10px] rounded-[5px] text-xs text-text2 cursor-pointer flex items-center gap-[7px] transition-all duration-100 hover:bg-bg4 hover:text-text no-underline"><span className="w-1.5 h-1.5 rounded-full" style={{"background":"var(--red)"}}></span>Thuế GTGT</div>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-bg3 border border-border rounded-md px-2.5 h-[30px] text-xs text-text2 cursor-pointer hover:border-border2 hover:text-text shrink-0">📅 Tháng 5/2025 ▾</div>
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0">🔔<div className="absolute top-[5px] right-[5px] w-1.5 h-1.5 rounded-full bg-red border-[1.5px] border-bg2"></div></div>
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
      
      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-[18px_20px_20px] scrollbar-thin scrollbar-thumb-bg4 scrollbar-track-transparent">
        <div className="flex items-start justify-between mb-[18px]">
          <div>
            <div className="text-lg font-bold text-text flex items-center gap-2">Bút Toán Cuối Kỳ / Điều Chỉnh <span className="text-[10px] font-semibold tracking-[0.8px] bg-accent/15 text-accent2 border border-accent/30 px-2 py-0.5 rounded font-mono">ĐIỀU CHỈNH</span></div>
            <div className="text-xs text-text3 mt-0.5">Kế toán tổng hợp · Tháng 5/2025 · TT24/2024/TT-BTC</div>
          </div>
          <div className="flex gap-2 items-center">
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150">⬇ Xuất Excel</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150">🖨 In danh sách</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none transition-all duration-150 bg-purple text-white hover:bg-purple-700" onClick={(e) => { openPopup() }}>＋ Tạo bút toán</button>
          </div>
        </div>
      
        {/* Filters */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <input type="text" placeholder="🔍  Tìm theo mô tả, số bút toán..." />
          <select className="bg-bg3 border border-border2 rounded-md px-7 py-1.5 text-xs text-text2 outline-none cursor-pointer appearance-none bg-no-repeat bg-[right_8px_center] bg-[length:10px_10px] bg-[url(data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2210%22%20height%3D%2210%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%235a6b85%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E)] focus:border-purple/50">
            <option>Tất cả loại</option>
            <option>ĐIỀU CHỈNH</option>
            <option>ĐÍNH CHÍNH</option>
            <option>TĂNG/GIẢM</option>
            <option>ĐẢO BÚT TOÁN</option>
          </select>
          <select className="bg-bg3 border border-border2 rounded-md px-7 py-1.5 text-xs text-text2 outline-none cursor-pointer appearance-none bg-no-repeat bg-[right_8px_center] bg-[length:10px_10px] bg-[url(data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2210%22%20height%3D%2210%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%235a6b85%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E)] focus:border-purple/50">
            <option>Tất cả trạng thái</option>
            <option>Nháp</option>
            <option>Chờ duyệt</option>
            <option>Đã duyệt</option>
            <option>Đã ghi sổ</option>
          </select>
          <select className="bg-bg3 border border-border2 rounded-md px-7 py-1.5 text-xs text-text2 outline-none cursor-pointer appearance-none bg-no-repeat bg-[right_8px_center] bg-[length:10px_10px] bg-[url(data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2210%22%20height%3D%2210%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%235a6b85%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E)] focus:border-purple/50">
            <option>Kỳ 05/2025</option>
            <option>Kỳ 04/2025</option>
            <option>Kỳ 03/2025</option>
          </select>
        </div>
      
        {/* List table */}
        <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
          <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
            <h3>Danh sách bút toán</h3>
            <a>7 bút toán</a>
          </div>
          <table className="w-full border-collapse text-xs">
            <thead className="bg-bg3/40">
              <tr>
                <th className="text-left p-[8px_10px] text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border whitespace-nowrap">Số bút toán</th>
                <th className="text-left p-[8px_10px] text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border whitespace-nowrap">Loại</th>
                <th className="text-left p-[8px_10px] text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border whitespace-nowrap">Ngày</th>
                <th className="text-left p-[8px_10px] text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border whitespace-nowrap">Kỳ</th>
                <th className="text-left p-[8px_10px] text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border whitespace-nowrap">Mô tả</th>
                <th style={{"textAlign":"right"}}>Tổng Nợ</th>
                <th className="text-left p-[8px_10px] text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border whitespace-nowrap">Trạng thái</th>
                <th className="text-left p-[8px_10px] text-[10px] font-semibold tracking-wider uppercase text-text3 border-b border-border whitespace-nowrap">Người tạo</th>
              </tr>
            </thead>
            <tbody>
              <tr onClick={(e) => { openPopup() }}>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"color":"var(--accent2)"}}>ADJ-2025-0041</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center p-[2px_8px] rounded-xl text-[10px] font-semibold font-mono whitespace-nowrap bg-green/12 text-green2 border border-green/20">ĐIỀU CHỈNH</span></td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">31/05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text align-middle font-medium">Accrual nhuận bút CTV tháng 5/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"textAlign":"right","color":"var(--text)"}}>5.000.000</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center gap-1 p-[2px_8px] rounded-xl text-[10px] font-semibold bg-yellow/12 text-yellow"><span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block"></span>Chờ duyệt</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"}}>Nguyễn V. An</td>
              </tr>
              <tr onClick={(e) => { openPopup() }}>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"color":"var(--accent2)"}}>ADJ-2025-0040</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center p-[2px_8px] rounded-xl text-[10px] font-semibold font-mono whitespace-nowrap bg-yellow/12 text-yellow border border-yellow/20">ĐỊNH KỲ</span></td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">31/05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text align-middle font-medium">Khấu hao TSCĐ tháng 5 — Máy in XYZ</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"textAlign":"right","color":"var(--text)"}}>2.000.000</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center gap-1 p-[2px_8px] rounded-xl text-[10px] font-semibold bg-green/12 text-green2"><span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block"></span>Đã duyệt</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"}}>Hệ thống</td>
              </tr>
              <tr onClick={(e) => { openPopup() }}>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"color":"var(--orange)"}}>COR-2025-0012</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center p-[2px_8px] rounded-xl text-[10px] font-semibold font-mono whitespace-nowrap bg-orange/12 text-orange border border-orange/20">ĐÍNH CHÍNH</span></td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">28/05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text align-middle font-medium">Đính chính TK 211 → TK 627 (chi phí in ấn)</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"textAlign":"right","color":"var(--text)"}}>2.000.000</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center gap-1 p-[2px_8px] rounded-xl text-[10px] font-semibold bg-accent/12 text-accent2"><span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block"></span>Đã ghi sổ</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"}}>Trần T. Hương</td>
              </tr>
              <tr onClick={(e) => { openPopup() }}>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"color":"var(--accent2)"}}>ADJ-2025-0039</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center p-[2px_8px] rounded-xl text-[10px] font-semibold font-mono whitespace-nowrap bg-green/12 text-green2 border border-green/20">ĐIỀU CHỈNH</span></td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">31/05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text align-middle font-medium">Phân bổ chi phí thuê VP tháng 5</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"textAlign":"right","color":"var(--text)"}}>20.000.000</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center gap-1 p-[2px_8px] rounded-xl text-[10px] font-semibold bg-accent/12 text-accent2"><span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block"></span>Đã ghi sổ</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"}}>Nguyễn V. An</td>
              </tr>
              <tr onClick={(e) => { openPopup() }}>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"color":"var(--purple)"}}>REV-2025-0008</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center p-[2px_8px] rounded-xl text-[10px] font-semibold font-mono whitespace-nowrap bg-purple/12 text-purple border border-purple/20">ĐẢO BÚT TOÁN</span></td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">01/05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text align-middle font-medium">Auto-reverse ADJ-2025-0031 (accrual T4)</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"textAlign":"right","color":"var(--text)"}}>5.000.000</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center gap-1 p-[2px_8px] rounded-xl text-[10px] font-semibold bg-accent/12 text-accent2"><span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block"></span>Đã ghi sổ</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"}}>Hệ thống</td>
              </tr>
              <tr onClick={(e) => { openPopup() }}>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"color":"var(--purple)"}}>TGA-2025-0003</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center p-[2px_8px] rounded-xl text-[10px] font-semibold font-mono whitespace-nowrap bg-purple/12 text-purple border border-purple/20">TĂNG/GIẢM</span></td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">31/05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text align-middle font-medium">Kiểm kê quỹ tiền mặt — thiếu 500k</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"textAlign":"right","color":"var(--text)"}}>500.000</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center gap-1 p-[2px_8px] rounded-xl text-[10px] font-semibold bg-yellow/12 text-yellow"><span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block"></span>Chờ duyệt</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"}}>Lê T. Mai</td>
              </tr>
              <tr onClick={(e) => { openPopup() }}>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"color":"var(--accent2)"}}>ADJ-2025-0038</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center p-[2px_8px] rounded-xl text-[10px] font-semibold font-mono whitespace-nowrap bg-green/12 text-green2 border border-green/20">ĐIỀU CHỈNH</span></td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">31/05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]">05/2025</td>
                <td className="p-[9px_10px] border-b border-border text-text align-middle font-medium">Accrual lương CTV báo in chưa thanh toán</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle font-mono text-[11.5px]" style={{"textAlign":"right","color":"var(--text)"}}>18.500.000</td>
                <td className="p-[9px_10px] border-b border-border text-text2 align-middle"><span className="inline-flex items-center gap-1 p-[2px_8px] rounded-xl text-[10px] font-semibold bg-text3/12 text-text3"><span className="w-1.75 h-1.75 rounded-full shrink-0 inline-block"></span>Nháp</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"}}>Nguyễn V. An</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      {/* BOTTOM BAR */}
      <div className="h-[68px] bg-bg2 border-t border-border flex items-center px-5 gap-0 shrink-0 relative z-[100] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-accent/40 before:to-transparent">
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Entries T5</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none">7<span className="text-[13px] font-medium text-text3 ml-0.5"> bút toán</span></div>
          <div className="text-[10px] flex items-center gap-0.5" style={{"color":"var(--text3)"}}>3 đã ghi sổ</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Chờ duyệt</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--yellow)"}}>2<span className="text-[13px] font-medium text-text3 ml-0.5"> bút toán</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-yellow">⚠ Cần xử lý</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Tổng Nợ/Có</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none">53.0<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-green2">✓ Cân bằng</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Khấu hao T5</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--cyan)"}}>2.0<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5" style={{"color":"var(--text3)"}}>1 TSCĐ</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Kỳ kế toán</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--purple)"}}>05<span className="text-[13px] font-medium text-text3 ml-0.5">/2025</span></div>
          <div className="text-[10px] flex items-center gap-0.5" style={{"color":"var(--green2)"}}>✓ Đang mở</div>
        </div>
        <div className="flex items-center gap-1.5 px-4 border-r border-border">
          <div className="w-[7px] h-[7px] rounded-full bg-green animate-pulse"></div>
          <span className="text-[11px] text-text3">Trực tuyến · Tháng 5/2025</span>
        </div>
        <div className="text-[10px] text-text3 font-mono pl-4" id="clock">--:--:--</div>
      </div>
      
      <div className="fixed bottom-[78px] right-4 text-[9px] text-white/5 tracking-widest uppercase font-mono pointer-events-none">PHẦN MỀM KẾ TOÁN BÁO CHÍ · TT24/2024/TT-BTC</div>
      
      {/* ══════════════════════ POPUP ══════════════════════ */}
      <div className="fixed inset-0 bg-bg/82 backdrop-blur-md z-[2000] flex items-center justify-center transition-opacity duration-200 open:opacity-100 open:pointer-events-auto opacity-0 pointer-events-none" id="overlay" onClick={(e) => { handleOverlayClick(event) }}>
      <div className="w-[820px] max-w-[95%] max-h-[92vh] bg-bg2 border border-border2 rounded-lg flex flex-col shadow-[0_24px_48px_rgba(0,0,0,0.8),0_0_0_1px_rgba(59,130,246,0.05)] scale-95 transition-transform duration-200" id="popup">
      
        {/* POPUP HEADER */}
        <div className="flex items-center gap-2.5 p-[14px_18px] border-b border-border bg-bg3 shrink-0 relative before:content-[''] before:absolute before:top-0 before:inset-x-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-accent before:to-transparent" style={{"position":"relative"}}>
          <div className="text-sm font-bold text-text flex-1 flex items-center gap-2">
            Tạo bút toán điều chỉnh
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded font-mono">ĐIỀU CHỈNH</span>
            <span className="text-[10px] font-semibold bg-text3/25 text-text3 border border-border p-[2px_9px] rounded-xl font-mono">NHÁP</span>
          </div>
          <div className="text-[11px] text-text3 bg-bg4 border border-border rounded-md p-[3px_10px] flex items-center gap-1.25">🔒 Kỳ hiện tại: 05/2025</div>
          <button className="w-7 h-7 rounded-md bg-transparent border border-border text-text3 cursor-pointer flex items-center justify-center text-sm transition-colors duration-150 hover:bg-red/15 hover:border-red hover:text-red2" onClick={(e) => { closePopup() }} style={{"marginLeft":"10px"}}>✕</button>
        </div>
      
        {/* POPUP BODY */}
        <div className="overflow-y-auto flex-1 scrollbar-thin scrollbar-thumb-bg4 scrollbar-track-transparent">
      
          {/* SECTION 1: THÔNG TIN CHUNG */}
          <div className="flex items-center gap-2.5 my-3.5">
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-3 flex items-center gap-1.75 before:content-[''] before:block before:w-[3px] before:h-3 before:rounded-[2px] before:bg-purple">Thông tin chung</div>
      
            {/* Entry type pills */}
            <div className="w-full bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150 resize-y min-h-[68px] leading-relaxed" style={{"marginBottom":"12px"}}>
              <label>Loại bút toán <span className="text-red">*</span></label>
              <div className="flex gap-1.5 flex-wrap" id="pills">
                <button className="p-[6px_14px] rounded-[20px] text-xs font-semibold cursor-pointer border border-border2 text-text3 bg-bg3 transition-all duration-150 whitespace-nowrap font-sans hover:border-border2 hover:text-text bg-green/12 text-green2 border-green/35" data-type="ADJUSTING" onClick={(e) => { setType('ADJUSTING',e.currentTarget) }}>Điều chỉnh</button>
                <button className="p-[6px_14px] rounded-[20px] text-xs font-semibold cursor-pointer border border-border2 text-text3 bg-bg3 transition-all duration-150 whitespace-nowrap font-sans hover:border-border2 hover:text-text" data-type="CORRECTING" onClick={(e) => { setType('CORRECTING',e.currentTarget) }}>Đính chính</button>
                <button className="p-[6px_14px] rounded-[20px] text-xs font-semibold cursor-pointer border border-border2 text-text3 bg-bg3 transition-all duration-150 whitespace-nowrap font-sans hover:border-border2 hover:text-text" data-type="ADJUSTMENT" onClick={(e) => { setType('ADJUSTMENT',e.currentTarget) }}>Tăng/Giảm</button>
                <button className="p-[6px_14px] rounded-[20px] text-xs font-semibold cursor-pointer border border-border2 text-text3 bg-bg3 transition-all duration-150 whitespace-nowrap font-sans hover:border-border2 hover:text-text opacity-35 cursor-not-allowed" title="Tự động sinh từ Adjusting — không tạo thủ công">Đảo — tự động</button>
              </div>
              <div className="hidden mt-2.5 p-[8px_12px] rounded-lg text-[11.5px] leading-relaxed text-text2 border-l-3 bg-green/7 border-green text-text2 block" id="hint-ADJUSTING">Cuối kỳ — ghi nhận DT/CP phát sinh nhưng tiền chưa thu/trả. Bắt buộc ghi <strong style={{"color":"var(--text)"}}>lý do</strong>. Có thể kèm bút toán đảo đầu kỳ sau.</div>
              <div className="hidden mt-2.5 p-[8px_12px] rounded-lg text-[11.5px] leading-relaxed text-text2 border-l-3 bg-orange/7 border-orange text-text2" id="hint-CORRECTING">Sửa bút toán đã ghi <strong style={{"color":"var(--text)"}}>sai</strong>. Phải chọn bút toán nguồn bị sai. Bắt buộc ghi lý do cụ thể.</div>
              <div className="hidden mt-2.5 p-[8px_12px] rounded-lg text-[11.5px] leading-relaxed text-text2 border-l-3 bg-purple/7 border-purple text-text2" id="hint-ADJUSTMENT">Kiểm kê, đối chiếu phát hiện <strong style={{"color":"var(--text)"}}>lệch thực tế vs sổ sách</strong>. Không sửa bút toán cũ.</div>
            </div>
      
            {/* Source entry (chỉ hiện khi CORRECTING) */}
            <div className="hidden mt-3" id="source-row">
              <div className="w-full bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150 resize-y min-h-[68px] leading-relaxed">
                <label>Bút toán nguồn (bị sai) <span className="text-red">*</span></label>
                <div className="flex gap-2">
                  <input type="text" id="source-input" placeholder="Tìm theo số bút toán, mô tả..." style={{"flex":"1"}} />
                  <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none transition-all duration-150 bg-bg3 text-text2 border border-border hover:text-text hover:border-border2 h-7 px-3 text-[11.5px] rounded-[5px]" onClick={(e) => { showSourcePreview() }}>🔍 Tra cứu</button>
                </div>
                <div className="hidden mt-2 p-[10px_12px] bg-bg4 border border-border2 rounded-lg" id="source-preview">
                  <div className="text-xs font-semibold text-text mb-0.75">ADJ-2024-0100 — Chi phí in ấn tháng 12/2024</div>
                  <div className="text-[11px] text-text3 font-mono">05/01/2025 · Kỳ 12/2024 · Nợ TK 211 / Có TK 111 — 2.000.000đ · Đã ghi sổ</div>
                </div>
                <div className="text-[10.5px] text-text3 p-3 border rounded-md">Chỉ cho phép chọn bút toán đã duyệt và chưa bị đính chính trước đó</div>
              </div>
            </div>
      
            {/* Dates */}
            <div className="grid grid-cols-2 gap-3.5" style={{"marginTop":"4px"}}>
              <div className="w-full bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150 resize-y min-h-[68px] leading-relaxed">
                <label>Ngày hạch toán <span className="text-red">*</span></label>
                <input type="date" value="2025-05-31" id="entry-date" />
              </div>
              <div className="w-full bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150 resize-y min-h-[68px] leading-relaxed">
                <label>Kỳ kế toán <span className="text-red">*</span></label>
                <div style={{"display":"flex","gap":"8px","alignItems":"center"}}>
                  <input type="month" value="2025-05" id="period-input" style={{"flex":"1"}} onInput={(e) => { checkPeriod(e.currentTarget) }} />
                  <span className="hidden text-[10px] bg-yellow/12 text-yellow border border-yellow/25 rounded-[5px] p-[3px_8px]" id="period-warn">⚠ Bổ sung sau khóa sổ</span>
                </div>
                <div className="text-[10.5px] text-text3 p-3 border rounded-md" id="period-hint">Mặc định = kỳ hiện tại. Thay đổi nếu bổ sung sau khóa sổ</div>
              </div>
            </div>
      
            {/* Description */}
            <div className="grid gap-3" style={{"marginTop":"12px"}}>
              <div className="w-full bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150 resize-y min-h-[68px] leading-relaxed">
                <label>Mô tả bút toán <span className="text-red">*</span></label>
                <input type="text" placeholder="VD: Accrual nhuận bút CTV tháng 5/2025, trả ngày 15/6" />
              </div>
            </div>
      
            {/* Reason */}
            <div className="grid gap-3" style={{"marginTop":"12px"}}>
              <div className="w-full bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150 resize-y min-h-[68px] leading-relaxed">
                <label>Lý do / Căn cứ <span className="text-red">*</span> <span style={{"fontSize":"10px","fontWeight":"400","color":"var(--text3)"}}>(bắt buộc với mọi bút toán không phải gốc)</span></label>
                <textarea placeholder="Ghi rõ: phát hiện khi nào, căn cứ tài liệu nào, ai yêu cầu..."></textarea>
              </div>
            </div>
      
            {/* Auto reverse (chỉ hiện khi ADJUSTING) */}
            <div className="mt-3 bg-bg3 border border-border rounded-lg p-[10px_13px]" id="auto-rev-box">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" id="auto-rev-chk" onchange="toggleRevDate()" />
                <span className="text-[12.5px] text-text2">Tự động tạo bút toán đảo (Reversing) vào ngày 01 tháng sau</span>
              </label>
              <div className="hidden pt-2.5 pl-6" id="rev-date-row">
                <div className="w-full bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150 resize-y min-h-[68px] leading-relaxed" style={{"minWidth":"160px"}}>
                  <label>Ngày thực hiện đảo</label>
                  <input type="date" value="2025-06-01" />
                </div>
                <div className="text-[11px] text-accent2 bg-accent/8 border border-accent/20 rounded-md p-[5px_10px] leading-relaxed">Hệ thống sẽ tự tạo bút toán đảo — đảo ngược toàn bộ dòng Nợ/Có</div>
              </div>
            </div>
          </div>
      
          {/* SECTION 2: DÒNG BÚT TOÁN */}
          <div className="flex items-center gap-2.5 my-3.5">
            <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","marginBottom":"12px"}}>
              <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-3 flex items-center gap-1.75 before:content-[''] before:block before:w-[3px] before:h-3 before:rounded-[2px] before:bg-purple" style={{"marginBottom":"0"}}>Dòng bút toán</div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold p-[3px_10px] rounded-xl bg-green/12 text-green2 border border-green/25" id="bal-badge">✓ Cân bằng</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs min-w-[600px] text-left">
                <thead className="bg-bg3/40">
                  <tr>
                    <th style={{"width":"26px"}}>#</th>
                    <th style={{"width":"90px"}}>Tài khoản <span style={{"color":"var(--red2)"}}>*</span></th>
                    <th className="text-left bg-bg3 p-[7px_9px] text-[10px] font-semibold text-text3 border-b border-border uppercase tracking-wider">Diễn giải dòng</th>
                    <th className="text-right bg-bg3 p-[7px_9px] text-[10px] font-semibold text-text3 border-b border-border uppercase tracking-wider" style={{"width":"120px"}}><span style={{"color":"var(--accent2)"}}>Nợ</span></th>
                    <th className="text-right bg-bg3 p-[7px_9px] text-[10px] font-semibold text-text3 border-b border-border uppercase tracking-wider" style={{"width":"120px"}}><span style={{"color":"var(--green2)"}}>Có</span></th>
                    <th style={{"width":"30px"}}></th>
                  </tr>
                </thead>
                <tbody id="jtbl-body">
                  <tr className="bg-accent/4">
                    <td className="text-[10.5px] text-text3 text-center w-6 font-mono">1</td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"><input type="text" value="642" style={{"fontFamily":"var(--mono)"}} /></td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"><input type="text" value="Chi phí nhuận bút CTV tháng 5" placeholder="Diễn giải..." /></td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"><input className="font-mono text-right text-xs" type="text" value="5.000.000" /></td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"><input className="font-mono text-right text-xs" type="text" value="" placeholder="—" /></td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"><button className="w-[22px] h-[22px] rounded bg-transparent border-none text-text3 cursor-pointer text-xs flex items-center justify-center transition-colors duration-100 hover:bg-red/15 hover:text-red2" onClick={(e) => { delRow(e.currentTarget) }}>✕</button></td>
                  </tr>
                  <tr className="bg-green/4">
                    <td className="text-[10.5px] text-text3 text-center w-6 font-mono">2</td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"><input type="text" value="335" style={{"fontFamily":"var(--mono)"}} /></td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"><input type="text" value="Phải trả nhuận bút CTV" placeholder="Diễn giải..." /></td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"><input className="font-mono text-right text-xs" type="text" value="" placeholder="—" /></td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"><input className="font-mono text-right text-xs" type="text" value="5.000.000" /></td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"><button className="w-[22px] h-[22px] rounded bg-transparent border-none text-text3 cursor-pointer text-xs flex items-center justify-center transition-colors duration-100 hover:bg-red/15 hover:text-red2" onClick={(e) => { delRow(e.currentTarget) }}>✕</button></td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td colspan="3" style={{"textAlign":"right","color":"var(--text3)","fontSize":"11px"}}>Tổng cộng</td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]" style={{"color":"var(--accent2)"}} id="total-d">5.000.000</td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]" style={{"color":"var(--green2)"}} id="total-c">5.000.000</td>
                    <td className="p-[6px_9px] border-b border-border text-text2 align-middle"></td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <button className="mt-2.5 text-[12px] text-accent2 cursor-pointer inline-flex items-center gap-[5px] bg-transparent border-none font-sans p-0 hover:text-text" onClick={(e) => { addRow() }}>＋ Thêm dòng</button>
          </div>
      
          {/* SECTION 3: LUỒNG PHÊ DUYỆT */}
          <div className="flex items-center gap-2.5 my-3.5">
            <div className="text-[10px] font-semibold tracking-wider text-text3 uppercase mb-3 flex items-center gap-1.75 before:content-[''] before:block before:w-[3px] before:h-3 before:rounded-[2px] before:bg-purple">Luồng phê duyệt</div>
            <div style={{"fontSize":"11px","color":"var(--text3)","marginBottom":"10px"}}>Bút toán điều chỉnh vẫn qua đầy đủ workflow ký duyệt — chữ ký số RSA-PSS gắn tại mỗi bước</div>
            <div className="flex items-center gap-0 flex-wrap">
              <div className="flex items-center gap-1.25 p-[5px_12px] text-[11.5px] whitespace-nowrap first:rounded-l-md last:rounded-r-md bg-green/10 text-green2 border-green/25">✓ Kế toán viên</div>
              <div className="text-[11px] text-text3 px-0.5">›</div>
              <div className="flex items-center gap-1.25 p-[5px_12px] text-[11.5px] whitespace-nowrap first:rounded-l-md last:rounded-r-md bg-accent/10 text-accent2 border-accent/30 font-semibold">⏳ Kế toán trưởng</div>
              <div className="text-[11px] text-text3 px-0.5">›</div>
              <div className="flex items-center gap-1.25 p-[5px_12px] text-[11.5px] bg-bg3 border border-border text-text3 whitespace-nowrap first:rounded-l-md last:rounded-r-md">Kế toán phó</div>
              <div className="text-[11px] text-text3 px-0.5">›</div>
              <div className="flex items-center gap-1.25 p-[5px_12px] text-[11.5px] bg-bg3 border border-border text-text3 whitespace-nowrap first:rounded-l-md last:rounded-r-md">Giám đốc</div>
            </div>
            <div className="text-[11px] text-text3 mt-2.5 leading-relaxed">Bút toán chỉ được <strong style={{"color":"var(--text)"}}>ghi sổ</strong> sau khi phê duyệt cấp cuối. Bút toán thực sự chỉ được ghi vào CSDL tại thời điểm đó.</div>
          </div>
      
        </div>{/* /popup-body */}
      
        {/* POPUP FOOTER */}
        <div className="flex items-center justify-between p-[12px_18px] border-t border-border bg-bg3 shrink-0">
          <div className="flex gap-2">
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none transition-all duration-150 bg-bg3 text-text2 border border-border hover:text-text hover:border-border2 h-7 px-3 text-[11.5px] rounded-[5px]">💾 Lưu nháp</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none transition-all duration-150 bg-bg3 text-text2 border border-border hover:text-text hover:border-border2 h-7 px-3 text-[11.5px] rounded-[5px]">👁 Xem trước</button>
          </div>
          <div className="flex items-center gap-2">
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none transition-all duration-150 bg-red/15 text-red2 border border-red/25 hover:bg-red/25 h-7 px-3 text-[11.5px] rounded-[5px]" onClick={(e) => { closePopup() }}>✕ Hủy</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none transition-all duration-150 bg-purple text-white hover:bg-purple-700 h-7 px-3 text-[11.5px] rounded-[5px]">✍ Trình ký ↗</button>
          </div>
        </div>
      
      </div>{/* /popup */}
      </div>{/* /overlay */}
      
      
      
    </>
  );
}
