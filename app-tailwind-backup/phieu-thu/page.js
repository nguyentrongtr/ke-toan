/* eslint-disable no-undef */
"use client";

import { useState, useEffect } from "react";
import "./page.css";

export default function PhieuThuPopupPage() {
  
    useEffect(() => {
      const scriptEl = document.createElement('script');
      scriptEl.textContent = "// Clock\n  function tick() {\n    const now = new Date();\n    document.getElementById('clock').textContent =\n      now.toLocaleTimeString('vi-VN', {hour:'2-digit',minute:'2-digit',second:'2-digit'});\n  }\n  tick(); setInterval(tick, 1000);\n\n  // Chart tab toggle\n  document.querySelectorAll('.chart-tab').forEach(tab => {\n    tab.addEventListener('click', function() {\n      this.closest('.card').querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });\n\n  // Nav dropdown items click\n  document.querySelectorAll('.nav-dropdown-item').forEach(item => {\n    item.addEventListener('click', () => {\n      // placeholder navigation\n    });\n  });\n\n  // Animate progress bars on load\n  window.addEventListener('load', () => {\n    document.querySelectorAll('.prog-fill').forEach(bar => {\n      const target = bar.style.width;\n      bar.style.width = '0';\n      setTimeout(() => { bar.style.width = target; }, 100);\n    });\n  });\n\n(function(){\n  const navRight = document.querySelector('.nav-right');\n  if(navRight) {\n    const btn = document.createElement('button');\n    btn.className = 'pp-trigger-btn';\n    btn.innerHTML = '＋ Phiếu Thu';\n    btn.onclick = () => openPhieuThu();\n    navRight.prepend(btn);\n  }\n})();\n\nfunction openPhieuThu()  { document.getElementById('phieuThuOverlay').classList.add('open'); }\nfunction closePhieuThu() { document.getElementById('phieuThuOverlay').classList.remove('open'); }\ndocument.getElementById('phieuThuOverlay').addEventListener('click', function(e){ if(e.target===this) closePhieuThu(); });\ndocument.addEventListener('keydown', e=>{ if(e.key==='Escape') closePhieuThu(); });\n\n// ── CHI TIẾT ──\nlet ctCount = 1;\nfunction addChiTiet() {\n  ctCount++;\n  const tr = document.createElement('tr');\n  tr.innerHTML = `\n    <td class=\"center\" style=\"color:var(--text3);font-size:11px;font-family:var(--mono)\">${ctCount}</td>\n    <td><input class=\"pp-td-input\" placeholder=\"Nội dung thu tiền…\"></td>\n    <td><input class=\"pp-td-input mono\" placeholder=\"0\" oninput=\"fmtMoney(this);calcTotal()\"></td>\n    <td><input class=\"pp-td-input\" placeholder=\"\"></td>\n    <td class=\"center\"><button class=\"pp-row-del\" onclick=\"delChiTiet(this)\">×</button></td>`;\n  document.getElementById('ptChiTietBody').appendChild(tr);\n}\nfunction delChiTiet(btn) {\n  const rows = document.querySelectorAll('#ptChiTietBody tr');\n  if(rows.length <= 1) { btn.closest('tr').querySelectorAll('input').forEach(i=>i.value=''); calcTotal(); return; }\n  btn.closest('tr').remove(); renum('ptChiTietBody'); calcTotal();\n}\n\n// ── TÀI KHOẢN ──\nlet tkCount = 1;\nconst TK_NO = `<option value=\"111\">111 — Tiền mặt</option><option value=\"112\">112 — Tiền gửi NH</option><option value=\"113\">113 — Tiền đang CK</option>`;\nconst TK_CO = `<option value=\"131\">131 — Phải thu KH</option><option value=\"511\">511 — DT bán hàng</option><option value=\"515\">515 — DT tài chính</option><option value=\"711\">711 — Thu nhập khác</option><option value=\"411\">411 — Vốn góp CSH</option><option value=\"336\">336 — Phải trả nội bộ</option>`;\nfunction addTK() {\n  tkCount++;\n  const tr = document.createElement('tr');\n  tr.innerHTML = `\n    <td class=\"center\" style=\"color:var(--text3);font-size:11px;font-family:var(--mono)\">${tkCount}</td>\n    <td><select class=\"pp-td-select\">${TK_NO}</select></td>\n    <td><select class=\"pp-td-select\">${TK_CO}</select></td>\n    <td><input class=\"pp-td-input\" placeholder=\"KH001\"></td>\n    <td><input class=\"pp-td-input mono\" placeholder=\"0\" oninput=\"fmtMoney(this);calcTK()\"></td>\n    <td><input class=\"pp-td-input mono\" placeholder=\"0\" oninput=\"fmtMoney(this);calcTK()\"></td>\n    <td class=\"center\"><button class=\"pp-row-del\" onclick=\"delTK(this)\">×</button></td>`;\n  document.getElementById('ptTKBody').appendChild(tr);\n}\nfunction delTK(btn) {\n  const rows = document.querySelectorAll('#ptTKBody tr');\n  if(rows.length <= 1) { btn.closest('tr').querySelectorAll('input').forEach(i=>i.value=''); calcTK(); return; }\n  btn.closest('tr').remove(); renum('ptTKBody'); calcTK();\n}\n\n// ── CALC TK TOTALS ──\nfunction calcTK() {\n  let no = 0, co = 0;\n  document.querySelectorAll('#ptTKBody tr').forEach(r => {\n    // col 4 = Số tiền Nợ, col 5 = Số tiền Có\n    const inpNo = r.cells[4]?.querySelector('input');\n    const inpCo = r.cells[5]?.querySelector('input');\n    if(inpNo) no += parseInt(inpNo.value.replace(/[^\\d]/g,''))||0;\n    if(inpCo) co += parseInt(inpCo.value.replace(/[^\\d]/g,''))||0;\n  });\n\n  const noEl  = document.getElementById('tkTongNo');\n  const coEl  = document.getElementById('tkTongCo');\n  const tagEl = document.getElementById('tkBalanceTag');\n\n  noEl.textContent = no.toLocaleString('vi-VN');\n  coEl.textContent = co.toLocaleString('vi-VN');\n\n  if(no === 0 && co === 0) {\n    noEl.style.color = 'var(--text2)';\n    coEl.style.color = 'var(--text2)';\n    tagEl.className  = 'tk-balance-tag';\n    tagEl.textContent = '';\n  } else if(no === co) {\n    noEl.style.color = 'var(--text2)';\n    coEl.style.color = 'var(--text2)';\n    tagEl.className  = 'tk-balance-tag ok';\n    tagEl.textContent = '✓ Cân bằng';\n  } else {\n    noEl.style.color = 'var(--red2)';\n    coEl.style.color = 'var(--green2)';\n    tagEl.className  = 'tk-balance-tag warn';\n    const diff = Math.abs(no - co).toLocaleString('vi-VN');\n    tagEl.textContent = `⚠ Lệch ${diff}`;\n  }\n}\n\n// ── UTILS ──\nfunction renum(id) {\n  document.querySelectorAll('#'+id+' tr').forEach((r,i)=>{ r.cells[0].textContent=i+1; });\n}\nfunction fmtMoney(inp) {\n  const raw = inp.value.replace(/[^\\d]/g,'');\n  inp.value = raw ? parseInt(raw).toLocaleString('vi-VN') : '';\n}\nfunction calcTotal() {\n  let total = 0;\n  document.querySelectorAll('#ptChiTietBody tr').forEach(r=>{\n    const inp = r.cells[2]?.querySelector('input');\n    if(inp) total += parseInt(inp.value.replace(/[^\\d]/g,''))||0;\n  });\n  document.getElementById('ptTongHang').textContent  = total.toLocaleString('vi-VN');\n  document.getElementById('ptThanhTien').textContent = total.toLocaleString('vi-VN');\n  document.getElementById('ptBangChu').textContent   = n2w(total);\n}\n\nfunction n2w(n) {\n  if(!n) return 'Không đồng';\n  const u=['','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];\n  const t=['mười','mười một','mười hai','mười ba','mười bốn','mười lăm','mười sáu','mười bảy','mười tám','mười chín'];\n  function g(x) {\n    if(!x) return '';\n    const h=Math.floor(x/100), tens=Math.floor((x%100)/10), ones=x%10;\n    let s='';\n    if(h) s+=u[h]+' trăm ';\n    if(tens===1) s+=t[ones]+' ';\n    else if(tens>1){ s+=u[tens]+' mươi '; s+=(ones===5?'lăm':ones?u[ones]:'')+' '; }\n    else if(ones&&h) s+='lẻ '+u[ones]+' ';\n    else if(ones) s+=u[ones]+' ';\n    return s;\n  }\n  const B=Math.floor(n/1e9),M=Math.floor((n%1e9)/1e6),K=Math.floor((n%1e6)/1e3),R=n%1e3;\n  let r='';\n  if(B) r+=g(B)+'tỷ '; if(M) r+=g(M)+'triệu '; if(K) r+=g(K)+'nghìn '; if(R) r+=g(R);\n  r=r.trim();\n  return r.charAt(0).toUpperCase()+r.slice(1)+' đồng';\n}\n\n// ── ACTIONS ──\nfunction saveDraft() {\n  const b=document.getElementById('ptStatus');\n  b.className='pp-status-badge pending'; b.textContent='CHỜ DUYỆT';\n  toast('💾 Đã lưu nháp phiếu thu','yellow');\n}\nfunction submitPhieu() {\n  const b=document.getElementById('ptStatus');\n  b.className='pp-status-badge done'; b.textContent='ĐÃ GHI SỔ';\n  toast('✔ Ghi sổ thành công','green');\n}\nfunction resetForm() {\n  if(!confirm('Xoá trắng toàn bộ dữ liệu?')) return;\n  ['ptNguoiNop','ptDonVi','ptTKNH','ptDienGiai'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });\n  document.querySelectorAll('#ptChiTietBody input,#ptTKBody input').forEach(i=>i.value='');\n  calcTotal(); calcTK();\n  const b=document.getElementById('ptStatus'); b.className='pp-status-badge draft'; b.textContent='NHÁP';\n}\nfunction printPhieuThu() { toast('🖨 Đang chuẩn bị file in…','blue'); }\n\nfunction toast(msg, type) {\n  const c={green:'var(--green2)',yellow:'var(--yellow)',blue:'var(--accent2)',red:'var(--red2)'};\n  const el=document.createElement('div');\n  el.style.cssText=`position:fixed;bottom:90px;right:20px;z-index:9999;\n    background:var(--bg3);border:1px solid var(--border2);\n    border-left:3px solid ${c[type]||c.green};border-radius:8px;\n    padding:10px 16px;font-size:12.5px;color:var(--text);font-family:var(--font);\n    box-shadow:0 8px 32px rgba(0,0,0,0.5);\n    transform:translateX(120%);transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1);max-width:300px;`;\n  el.textContent=msg; document.body.appendChild(el);\n  requestAnimationFrame(()=>{ el.style.transform='translateX(0)'; });\n  setTimeout(()=>{ el.style.transform='translateX(120%)'; setTimeout(()=>el.remove(),350); },2800);\n}\n\ncalcTotal(); calcTK();\nsetTimeout(()=>openPhieuThu(),400);";
      document.body.appendChild(scriptEl);
      return () => {
        document.body.removeChild(scriptEl);
      };
    }, []);
  
  return (
    <>
      
      
      {/* ─────────────────── TOP NAV ─────────────────── */}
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
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0">🔔 <div className="absolute top-[5px] right-[5px] w-1.5 h-1.5 rounded-full bg-red border-[1.5px] border-bg2"></div></div>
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
      
      {/* ─────────────────── SCROLLABLE CONTENT ─────────────────── */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-[18px_20px_20px] scrollbar-thin scrollbar-thumb-bg4 scrollbar-track-transparent">
      
        {/* Page Header */}
        <div className="flex items-start justify-between mb-[18px]">
          <div>
            <div className="text-lg font-bold text-text flex items-center gap-2">
              Dashboard Tổng Quan
              <span className="text-[10px] font-semibold tracking-[0.8px] bg-accent/15 text-accent2 border border-accent/30 px-2 py-0.5 rounded font-mono">G2</span>
            </div>
            <div className="text-xs text-text3 mt-0.5">Dữ liệu tháng 5/2025 · Cập nhật lúc 14:23 · TT24/2024/TT-BTC</div>
          </div>
          <div className="flex gap-2 items-center">
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150">⬇ Xuất Excel</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150">🖨 In báo cáo</button>
            <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none bg-accent text-white hover:bg-blue-600 transition-all duration-150">↻ Làm mới</button>
          </div>
        </div>
      
        {/* ── ROW 1: 4 KPI lớn ── */}
        <div className="grid grid-cols-4 gap-3.5 mb-3.5">
          {/* Doanh thu */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--accent)"}}>
            <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5"><span className="text-xs">📈</span>Tổng Doanh Thu</div>
            <div className="text-[26px] font-extrabold font-mono text-text leading-none mb-1.5">629.5<span className="text-[13px] font-medium text-text3 ml-0.5">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5">
              <span className="text-green2">▲ 4.2%</span> so tháng trước
            </div>
            <div className="mt-2.5">
              <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-full bg-gradient-to-r from-green to-cyan transition-all duration-1000" style={{"width":"95%"}}></div></div>
              <div className="flex justify-between text-[10px] text-text3"><span>KH: 660Tr</span><span className="text-green2">95.4%</span></div>
            </div>
            <div style={{"marginTop":"10px"}}>
              <div className="flex items-end gap-0.5 h-9">
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"55%"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"62%"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"48%"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"72%"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent transition-colors duration-200" style={{"height":"95%"}}></div>
              </div>
            </div>
          </div>
      
          {/* Chi phí */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--orange)"}}>
            <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5"><span className="text-xs">📉</span>Tổng Chi Phí</div>
            <div className="text-[26px] font-extrabold font-mono text-text leading-none mb-1.5">483.0<span className="text-[13px] font-medium text-text3 ml-0.5">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5">
              <span className="text-red2">▲ 2.1%</span> tăng vs tháng trước
            </div>
            <div className="mt-2.5">
              <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-full bg-gradient-to-r from-red to-orange transition-all duration-1000" style={{"width":"82%"}}></div></div>
              <div className="flex justify-between text-[10px] text-text3"><span>Hạn mức: 590Tr</span><span className="text-yellow">81.9%</span></div>
            </div>
            <div style={{"marginTop":"10px"}}>
              <div className="flex items-end gap-0.5 h-9">
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"60%","background":"rgba(249,115,22,0.4)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"55%","background":"rgba(249,115,22,0.4)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"70%","background":"rgba(249,115,22,0.4)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"75%","background":"rgba(249,115,22,0.4)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"82%","background":"var(--orange)"}}></div>
              </div>
            </div>
          </div>
      
          {/* Chênh lệch */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--green)"}}>
            <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5"><span className="text-xs">⚖</span>Chênh Lệch DT–CP</div>
            <div className="text-[26px] font-extrabold font-mono text-text leading-none mb-1.5" style={{"color":"var(--green2)"}}>+146.5<span className="text-[13px] font-medium text-text3 ml-0.5">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5">
              <span className="text-green2">▲ 12.4%</span> so tháng trước
            </div>
            <div className="mt-2.5">
              <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-full bg-gradient-to-r from-green to-cyan transition-all duration-1000" style={{"width":"73%"}}></div></div>
              <div className="flex justify-between text-[10px] text-text3"><span>Mục tiêu: 200Tr</span><span>73.3%</span></div>
            </div>
            <div style={{"marginTop":"10px"}}>
              <div className="flex items-end gap-0.5 h-9">
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"40%","background":"rgba(16,185,129,0.3)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"55%","background":"rgba(16,185,129,0.3)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"45%","background":"rgba(16,185,129,0.3)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"60%","background":"rgba(16,185,129,0.3)"}}></div>
                <div className="w-2 rounded-t-[2px] bg-accent/40 transition-colors duration-200 hover:bg-accent2" style={{"height":"73%","background":"var(--green)"}}></div>
              </div>
            </div>
          </div>
      
          {/* Tiền tồn */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"borderTop":"2px solid var(--cyan)"}}>
            <div className="text-[10.5px] font-semibold tracking-[0.6px] text-text3 uppercase mb-2 flex items-center gap-1.5"><span className="text-xs">🏦</span>Tiền Tồn Quỹ</div>
            <div className="text-[26px] font-extrabold font-mono text-text leading-none mb-1.5">411.2<span className="text-[13px] font-medium text-text3 ml-0.5">Tr</span></div>
            <div className="text-[11px] text-text3 flex items-center gap-1.5">
              TM: 56.3Tr  |  NH: 354.9Tr
            </div>
            <div style={{"marginTop":"14px","display":"flex","gap":"6px","alignItems":"center"}}>
              <div style={{"flex":"56.3","height":"6px","background":"var(--accent)","borderRadius":"3px 0 0 3px"}}></div>
              <div style={{"flex":"354.9","height":"6px","background":"var(--cyan)","borderRadius":"0 3px 3px 0"}}></div>
            </div>
            <div style={{"display":"flex","justifyContent":"space-between","marginTop":"4px","fontSize":"10px","color":"var(--text3)"}}>
              <span>● TM 13.7%</span><span>● NH 86.3%</span>
            </div>
            <div style={{"marginTop":"8px","fontSize":"11px","color":"var(--text3)"}}>Tỉ giá USD/VND: <span style={{"color":"var(--text2)","fontFamily":"var(--mono)"}}>25,840</span></div>
          </div>
        </div>
      
        {/* ── ROW 2: Charts + Alert ── */}
        <div className="grid grid-cols-[3fr_2fr] gap-3.5 mb-3.5">
          {/* Bar chart KH vs TH */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="text-xs font-semibold text-text2 mb-3 flex items-center justify-between">
              So Sánh Doanh Thu — KH vs TH (6 tháng đầu năm 2025)
              <div className="flex gap-1">
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer bg-bg4 text-text2 border-none transition-colors duration-100">Tháng</button>
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer text-text3 bg-transparent border-none transition-colors duration-100 hover:bg-bg4 hover:text-text2">Quý</button>
                <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer text-text3 bg-transparent border-none transition-colors duration-100 hover:bg-bg4 hover:text-text2">Năm</button>
              </div>
            </div>
            {/* SVG bar chart */}
            <svg viewBox="0 0 580 110" xmlns="http://www.w3.org/2000/svg" style={{"width":"100%","height":"110px"}}>
              {/* grid lines */}
              <line x1="0" y1="0" x2="580" y2="0" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
              <line x1="0" y1="36" x2="580" y2="36" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
              <line x1="0" y1="72" x2="580" y2="72" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
              <text x="0" y="-3" fill="rgba(255,255,255,0.2)" fontSize="7" fontFamily="JetBrains Mono">600Tr</text>
              <text x="0" y="33" fill="rgba(255,255,255,0.2)" fontSize="7" fontFamily="JetBrains Mono">400Tr</text>
              <text x="0" y="69" fill="rgba(255,255,255,0.2)" fontSize="7" fontFamily="JetBrains Mono">200Tr</text>
      
              {/* T1 */}
              <rect x="28" y="28" width="24" height="72" rx="3" fill="rgba(59,130,246,0.25)"/>
              <rect x="54" y="22" width="24" height="78" rx="3" fill="#3b82f6"/>
              {/* T2 */}
              <rect x="112" y="36" width="24" height="64" rx="3" fill="rgba(59,130,246,0.25)"/>
              <rect x="138" y="38" width="24" height="62" rx="3" fill="#3b82f6"/>
              {/* T3 */}
              <rect x="196" y="24" width="24" height="76" rx="3" fill="rgba(59,130,246,0.25)"/>
              <rect x="222" y="18" width="24" height="82" rx="3" fill="#10b981"/>
              {/* T4 */}
              <rect x="280" y="30" width="24" height="70" rx="3" fill="rgba(59,130,246,0.25)"/>
              <rect x="306" y="26" width="24" height="74" rx="3" fill="#10b981"/>
              {/* T5 (hiện tại) */}
              <rect x="364" y="20" width="24" height="80" rx="3" fill="rgba(59,130,246,0.25)"/>
              <rect x="390" y="8" width="24" height="92" rx="3" fill="#3b82f6"/>
              {/* T6 (dự kiến) */}
              <rect x="448" y="14" width="24" height="86" rx="3" fill="rgba(59,130,246,0.15)" stroke="rgba(59,130,246,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
              <rect x="474" y="10" width="24" height="90" rx="3" fill="rgba(59,130,246,0.2)" stroke="rgba(59,130,246,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
      
              {/* labels */}
              <text x="50" y="106" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">T1</text>
              <text x="134" y="106" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">T2</text>
              <text x="218" y="106" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">T3</text>
              <text x="302" y="106" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">T4</text>
              <text x="386" y="106" fill="rgba(96,165,250,0.8)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="600">T5</text>
              <text x="470" y="106" fill="rgba(255,255,255,0.2)" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono" fontStyle="italic">T6*</text>
            </svg>
            <div className="flex gap-3 mt-2">
              <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"rgba(59,130,246,0.3)","border":"1px solid var(--accent)"}}></div>Kế hoạch</div>
              <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"var(--accent)"}}></div>Thực hiện</div>
              <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"var(--green)"}}></div>Vượt KH</div>
              <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"rgba(59,130,246,0.2)","border":"1px dashed var(--accent)"}}></div>Dự kiến</div>
            </div>
          </div>
      
          {/* Alert & Cảnh báo */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline" style={{"marginBottom":"10px"}}>
              <h3>Cảnh Báo & Thông Báo</h3>
              <a>Tất cả →</a>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-red text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🔴</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>NCC Nhà in Tiến Bộ</strong> — Công nợ phải trả quá hạn <strong style={{"color":"var(--red2)"}}>42.1 Tr</strong>, đã 35 ngày
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">08:14</div>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-yellow text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🟡</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>Phiếu chi PC-0312</strong> — Chờ duyệt cấp 2, đã 2 ngày. Người ký: GĐ Lê Quốc Minh
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">hôm qua</div>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-yellow text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🟡</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>Tháng 5/2025</strong> — Chi phí in ấn vượt hạn mức <strong style={{"color":"var(--yellow)"}}>+9.9Tr</strong> (104.9% KH)
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">hôm qua</div>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-accent text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🔵</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>Import sao kê NH</strong> — 28 giao dịch chưa đối chiếu từ MB Bank ngày 31/05
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">09:00</div>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-green text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🟢</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>DT Quảng cáo T5</strong> — Vượt kế hoạch <strong style={{"color":"var(--green2)"}}>+15Tr</strong> (106%) — Xuất sắc
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">07:30</div>
              </div>
              <div className="flex items-start gap-2 p-[8px_10px] rounded-lg bg-bg3 border-l-3 border-l-accent text-[11.5px]">
                <span className="text-[13px] shrink-0 mt-[1px]">🔵</span>
                <div className="text-text2 leading-normal flex-1">
                  <strong>3 TSCĐ</strong> — Đến kỳ tính khấu hao tháng 5, chưa xử lý
                </div>
                <div className="text-[10px] text-text3 whitespace-nowrap">06:00</div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ── ROW 3: KPI bảng + Doanh thu ấn phẩm ── */}
        <div className="grid grid-cols-2 gap-3.5 mb-3.5">
          {/* KPI Table */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Chi Tiết KPI Tháng 5/2025</h3>
              <a>Xem full →</a>
            </div>
            <table className="w-full border-collapse text-xs">
              <thead className="bg-bg3/40">
                <tr>
                  <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">Chỉ tiêu</th>
                  <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">Kế hoạch</th>
                  <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">Thực hiện</th>
                  <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">%</th>
                  <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">Cùng kỳ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-text font-medium">DT Quảng cáo báo giấy</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">250,000,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">265,000,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-green/15 text-green2">106.0%</span></td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">+8.2%</td>
                </tr>
                <tr>
                  <td className="text-text font-medium">DT Phát hành báo ND</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">300,000,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">288,750,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-yellow/15 text-yellow">96.3%</span></td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">−1.5%</td>
                </tr>
                <tr>
                  <td className="text-text font-medium">DT Dịch vụ khác</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">110,000,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">75,750,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-red/15 text-red2">68.9%</span></td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">−12.1%</td>
                </tr>
                <tr>
                  <td className="text-text font-medium">CP In ấn sản xuất</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">200,000,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">209,820,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-red/15 text-red2">104.9%</span></td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">+5.4%</td>
                </tr>
                <tr>
                  <td className="text-text font-medium">CP Lương & BHXH</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">180,000,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">178,400,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-green/15 text-green2">99.1%</span></td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">+2.0%</td>
                </tr>
                <tr>
                  <td className="text-text font-medium">CP Quản lý chung</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">95,000,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">94,780,000</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-green/15 text-green2">99.8%</span></td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">−0.5%</td>
                </tr>
                <tr>
                  <td className="text-text font-medium">Số kỳ phát hành Báo ND</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">26 kỳ</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">26 kỳ</td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><span className="inline-flex items-center p-[2px_7px] rounded-xl text-[10px] font-bold font-mono bg-green/15 text-green2">100.0%</span></td>
                  <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">—</td>
                </tr>
              </tbody>
            </table>
          </div>
      
          {/* Doanh thu theo ấn phẩm */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Cơ Cấu Doanh Thu Theo Ấn Phẩm</h3>
              <a>Chi tiết →</a>
            </div>
            <div style={{"marginBottom":"14px"}}>
              {/* Donut chart */}
              <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" style={{"width":"180px","height":"180px","display":"block","margin":"0 auto"}}>
                <circle cx="90" cy="90" r="60" fill="none" stroke="var(--bg3)" strokeWidth="28"/>
                {/* Báo ND 45.9% */}
                <circle cx="90" cy="90" r="60" fill="none" stroke="var(--accent)" strokeWidth="28"
                  strokeDasharray="172.8 204.2" strokeDashoffset="0" transform="rotate(-90 90 90)"/>
                {/* QC 42.1% */}
                <circle cx="90" cy="90" r="60" fill="none" stroke="var(--purple)" strokeWidth="28"
                  strokeDasharray="158.3 218.7" strokeDashoffset="-172.8" transform="rotate(-90 90 90)"/>
                {/* DV 12% */}
                <circle cx="90" cy="90" r="60" fill="none" stroke="var(--cyan)" strokeWidth="28"
                  strokeDasharray="45.2 331.8" strokeDashoffset="-331.1" transform="rotate(-90 90 90)"/>
                <text x="90" y="85" fill="var(--text)" fontSize="18" fontWeight="800" textAnchor="middle" fontFamily="JetBrains Mono">629.5</text>
                <text x="90" y="100" fill="var(--text3)" fontSize="9" textAnchor="middle">Triệu VND</text>
              </svg>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"8px"}}>
              <div style={{"display":"flex","alignItems":"center","gap":"8px"}}>
                <div style={{"width":"10px","height":"10px","borderRadius":"2px","background":"var(--accent)","flexShrink":"0"}}></div>
                <div style={{"flex":"1","fontSize":"12px","color":"var(--text2)"}}>Phát hành Báo Nhân Dân</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"12px","color":"var(--text)"}}>288.8Tr</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"11px","color":"var(--text3)"}}>45.9%</div>
              </div>
              <div style={{"display":"flex","alignItems":"center","gap":"8px"}}>
                <div style={{"width":"10px","height":"10px","borderRadius":"2px","background":"var(--purple)","flexShrink":"0"}}></div>
                <div style={{"flex":"1","fontSize":"12px","color":"var(--text2)"}}>Quảng cáo (giấy + online)</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"12px","color":"var(--text)"}}>265.0Tr</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"11px","color":"var(--text3)"}}>42.1%</div>
              </div>
              <div style={{"display":"flex","alignItems":"center","gap":"8px"}}>
                <div style={{"width":"10px","height":"10px","borderRadius":"2px","background":"var(--cyan)","flexShrink":"0"}}></div>
                <div style={{"flex":"1","fontSize":"12px","color":"var(--text2)"}}>Dịch vụ khác</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"12px","color":"var(--text)"}}>75.7Tr</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"11px","color":"var(--text3)"}}>12.0%</div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ── ROW 4: Tình trạng module + Công nợ + Tài sản ── */}
        <div className="grid grid-cols-3 gap-3.5 mb-3.5">
          {/* Trạng thái module */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Trạng Thái Module</h3>
              <span style={{"fontSize":"10px","color":"var(--text3)"}}>Tháng 5/2025</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-green shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div><span>Đã xử lý</span></div>
                <div className="text-[11px] font-semibold text-text2">Kế toán TH</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"}}>47 bút toán</div>
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-yellow shadow-[0_0_5px_rgba(245,158,11,0.5)]"></div><span>Chờ duyệt</span></div>
                <div className="text-[11px] font-semibold text-text2">Vốn bằng tiền</div>
                <div style={{"fontSize":"10px","color":"var(--yellow)","fontFamily":"var(--mono)"}}>3 phiếu</div>
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-green shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div><span>Hoàn thành</span></div>
                <div className="text-[11px] font-semibold text-text2">Tiền lương</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"}}>T5 đã chi</div>
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-green shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div><span>Cập nhật</span></div>
                <div className="text-[11px] font-semibold text-text2">Hàng tồn kho</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"}}>12 phiếu</div>
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-red shadow-[0_0_5px_rgba(239,68,68,0.5)]"></div><span>Chưa xử lý</span></div>
                <div className="text-[11px] font-semibold text-text2">TSCĐ — KH</div>
                <div style={{"fontSize":"10px","color":"var(--red2)","fontFamily":"var(--mono)"}}>3 tài sản</div>
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-[10px_12px] flex flex-col gap-1">
                <div className="text-[10px] text-text3 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full shrink-0 inline-block bg-yellow shadow-[0_0_5px_rgba(245,158,11,0.5)]"></div><span>Chờ đối chiếu</span></div>
                <div className="text-[11px] font-semibold text-text2">Ngân hàng</div>
                <div style={{"fontSize":"10px","color":"var(--yellow)","fontFamily":"var(--mono)"}}>28 GD</div>
              </div>
            </div>
            <div style={{"marginTop":"12px","paddingTop":"10px","borderTop":"1px solid var(--border)","display":"flex","gap":"16px"}}>
              <div style={{"textAlign":"center"}}>
                <div style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--green2)"}}>47</div>
                <div style={{"fontSize":"9px","color":"var(--text3)"}}>CT hôm nay</div>
              </div>
              <div style={{"textAlign":"center"}}>
                <div style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--yellow)"}}>3</div>
                <div style={{"fontSize":"9px","color":"var(--text3)"}}>Chờ duyệt</div>
              </div>
              <div style={{"textAlign":"center"}}>
                <div style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--text2)"}}>5</div>
                <div style={{"fontSize":"9px","color":"var(--text3)"}}>User online</div>
              </div>
              <div style={{"textAlign":"center"}}>
                <div style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--accent2)"}}>28</div>
                <div style={{"fontSize":"9px","color":"var(--text3)"}}>NH chờ</div>
              </div>
            </div>
          </div>
      
          {/* Công nợ */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Tổng Hợp Công Nợ</h3>
              <a>Xem chi tiết →</a>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"12px"}}>
              <div>
                <div style={{"display":"flex","justifyContent":"space-between","marginBottom":"6px"}}>
                  <span style={{"fontSize":"12px","color":"var(--text2)"}}>📥 Phải Thu (KH)</span>
                  <span style={{"fontFamily":"var(--mono)","fontSize":"13px","fontWeight":"700","color":"var(--text)"}}>89.4<span style={{"fontSize":"10px","color":"var(--text3)"}}> Tr</span></span>
                </div>
                <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-full bg-gradient-to-r from-accent to-cyan transition-all duration-1000" style={{"width":"60%","background":"linear-gradient(90deg,var(--accent),var(--purple))"}}></div></div>
                <div style={{"display":"flex","justifyContent":"space-between","fontSize":"10px","color":"var(--text3)","marginTop":"3px"}}>
                  <span>5 khách hàng</span><span className="text-yellow">12 HĐ quá hạn</span>
                </div>
              </div>
              <div>
                <div style={{"display":"flex","justifyContent":"space-between","marginBottom":"6px"}}>
                  <span style={{"fontSize":"12px","color":"var(--text2)"}}>📤 Phải Trả (NCC)</span>
                  <span style={{"fontFamily":"var(--mono)","fontSize":"13px","fontWeight":"700","color":"var(--text)"}}>25.1<span style={{"fontSize":"10px","color":"var(--text3)"}}> Tr</span></span>
                </div>
                <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-full bg-gradient-to-r from-red to-orange transition-all duration-1000" style={{"width":"25%"}}></div></div>
                <div style={{"display":"flex","justifyContent":"space-between","fontSize":"10px","color":"var(--text3)","marginTop":"3px"}}>
                  <span>3 nhà cung cấp</span><span className="text-red2">1 NCC quá hạn</span>
                </div>
              </div>
              <div>
                <div style={{"display":"flex","justifyContent":"space-between","marginBottom":"6px"}}>
                  <span style={{"fontSize":"12px","color":"var(--text2)"}}>🔄 Tạm Ứng NV chưa QT</span>
                  <span style={{"fontFamily":"var(--mono)","fontSize":"13px","fontWeight":"700","color":"var(--yellow)"}}>4.3<span style={{"fontSize":"10px","color":"var(--text3)"}}> Tr</span></span>
                </div>
                <div className="h-1 bg-bg4 rounded-full overflow-hidden mb-1"><div className="h-full rounded-full bg-gradient-to-r from-yellow to-orange transition-all duration-1000" style={{"width":"43%"}}></div></div>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginTop":"3px"}}>2 nhân viên — NV002, NV004</div>
              </div>
              <div style={{"paddingTop":"10px","borderTop":"1px solid var(--border)","display":"flex","justifyContent":"space-between","alignItems":"center"}}>
                <div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>Số dư thuần</div>
                  <div style={{"fontSize":"16px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--green2)"}}>+64.3 Tr</div>
                </div>
                <div style={{"textAlign":"right"}}>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>Hóa đơn GTGT T5</div>
                  <div style={{"fontSize":"16px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--accent2)"}}>143 HĐ</div>
                </div>
              </div>
            </div>
          </div>
      
          {/* Tài sản + TSCĐ */}
          <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent">
            <div className="flex items-center justify-between mb-2.5 [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:font-semibold [&_h3]:tracking-[0.8px] [&_h3]:uppercase [&_h3]:text-text2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-1.5 [&_h3]:before:content-[''] [&_h3]:before:block [&_h3]:before:w-[3px] [&_h3]:before:h-3.5 [&_h3]:before:bg-accent [&_h3]:before:rounded-[2px] [&_a]:text-[11px] [&_a]:text-accent2 [&_a]:cursor-pointer [&_a]:no-underline hover:[&_a]:underline">
              <h3>Tổng Quan Tài Sản</h3>
              <a>TSCĐ →</a>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"10px"}}>
              <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","padding":"9px 10px","background":"var(--bg3)","borderRadius":"7px"}}>
                <div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>TSCĐ Hữu hình</div>
                  <div style={{"fontSize":"15px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--text)"}}>3.57 Tỷ</div>
                </div>
                <div style={{"textAlign":"right"}}>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>KH lũy kế</div>
                  <div style={{"fontSize":"13px","fontWeight":"700","fontFamily":"var(--mono)","color":"var(--orange)"}}>1.81 Tỷ</div>
                </div>
              </div>
              <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","padding":"9px 10px","background":"var(--bg3)","borderRadius":"7px"}}>
                <div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>CCDC / Vật rẻ tiền</div>
                  <div style={{"fontSize":"15px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--text)"}}>124.5 Tr</div>
                </div>
                <div style={{"textAlign":"right"}}>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>Tổng TSCĐ</div>
                  <div style={{"fontSize":"13px","fontWeight":"700","fontFamily":"var(--mono)","color":"var(--text2)"}}>48 TS</div>
                </div>
              </div>
              <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","padding":"9px 10px","background":"var(--bg3)","borderRadius":"7px"}}>
                <div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>Hàng tồn kho</div>
                  <div style={{"fontSize":"15px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--text)"}}>87.3 Tr</div>
                </div>
                <div style={{"textAlign":"right"}}>
                  <div style={{"fontSize":"10px","color":"var(--text3)"}}>Nhập kho T5</div>
                  <div style={{"fontSize":"13px","fontWeight":"700","fontFamily":"var(--mono)","color":"var(--green2)"}}>12 phiếu</div>
                </div>
              </div>
              <div style={{"padding":"9px 10px","background":"linear-gradient(135deg,rgba(59,130,246,0.1),rgba(139,92,246,0.08))","border":"1px solid rgba(59,130,246,0.2)","borderRadius":"7px"}}>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginBottom":"4px"}}>Tổng Tài Sản (B01 — mục A)</div>
                <div style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--accent2)"}}>4.08 Tỷ</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginTop":"2px"}}>Nguồn vốn: 4.08 Tỷ ✓ Cân bằng</div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ── ROW 5: Trend chi phí 12 tháng ── */}
        <div className="bg-bg2 border border-border rounded-lg p-4 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/6 before:to-transparent" style={{"marginBottom":"0"}}>
          <div className="text-xs font-semibold text-text2 mb-3 flex items-center justify-between">
            Xu Hướng Doanh Thu & Chi Phí — 12 Tháng Cuộn
            <div className="flex gap-1">
              <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer bg-bg4 text-text2 border-none transition-colors duration-100">DT & CP</button>
              <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer text-text3 bg-transparent border-none transition-colors duration-100 hover:bg-bg4 hover:text-text2">Lãi gộp</button>
              <button className="p-[3px_8px] rounded text-[10.5px] cursor-pointer text-text3 bg-transparent border-none transition-colors duration-100 hover:bg-bg4 hover:text-text2">Cùng kỳ</button>
            </div>
          </div>
          <svg viewBox="0 0 900 90" xmlns="http://www.w3.org/2000/svg" style={{"width":"100%","height":"90px"}}>
            {/* grid */}
            <line x1="0" y1="0" x2="900" y2="0" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
            <line x1="0" y1="30" x2="900" y2="30" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
            <line x1="0" y1="60" x2="900" y2="60" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      
            {/* Area DT */}
            <defs>
              <linearGradient id="gradDT" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{"stopColor":"#3b82f6","stopOpacity":"0.3"}}/>
                <stop offset="100%" style={{"stopColor":"#3b82f6","stopOpacity":"0.02"}}/>
              </linearGradient>
              <linearGradient id="gradCP" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{"stopColor":"#f97316","stopOpacity":"0.2"}}/>
                <stop offset="100%" style={{"stopColor":"#f97316","stopOpacity":"0.02"}}/>
              </linearGradient>
            </defs>
            <path d="M0,68 L75,62 L150,55 L225,58 L300,50 L375,45 L450,48 L525,42 L600,38 L675,44 L750,35 L825,28 L900,30 L900,90 L0,90 Z" fill="url(#gradDT)"/>
            <path d="M0,68 L75,62 L150,55 L225,58 L300,50 L375,45 L450,48 L525,42 L600,38 L675,44 L750,35 L825,28 L900,30" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round"/>
            {/* Area CP */}
            <path d="M0,74 L75,70 L150,68 L225,72 L300,65 L375,62 L450,65 L525,60 L600,58 L675,62 L750,55 L825,52 L900,50 L900,90 L0,90 Z" fill="url(#gradCP)"/>
            <path d="M0,74 L75,70 L150,68 L225,72 L300,65 L375,62 L450,65 L525,60 L600,58 L675,62 L750,55 L825,52 L900,50" fill="none" stroke="var(--orange)" strokeWidth="1.5" strokeDasharray="4,3" strokeLinejoin="round"/>
      
            {/* current month marker */}
            <line x1="825" y1="0" x2="825" y2="90" stroke="rgba(59,130,246,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
            <circle cx="825" cy="28" r="3.5" fill="var(--accent)"/>
            <circle cx="825" cy="52" r="3" fill="var(--orange)"/>
      
            {/* month labels */}
            <text x="0" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T6/24</text>
            <text x="75" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T7</text>
            <text x="150" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T8</text>
            <text x="225" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T9</text>
            <text x="300" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T10</text>
            <text x="375" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T11</text>
            <text x="450" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T12</text>
            <text x="525" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T1/25</text>
            <text x="600" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T2</text>
            <text x="675" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T3</text>
            <text x="750" y="86" fill="rgba(255,255,255,0.2)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">T4</text>
            <text x="825" y="86" fill="rgba(96,165,250,0.7)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="600">T5</text>
            <text x="900" y="86" fill="rgba(255,255,255,0.15)" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono" fontStyle="italic">T6*</text>
          </svg>
          <div className="flex gap-3 mt-2">
            <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"var(--accent)"}}></div>Doanh thu</div>
            <div className="flex items-center gap-1.25 text-[10px] text-text3"><div className="w-2 h-2 rounded-[2px]" style={{"background":"var(--orange)","opacity":"0.7"}}></div>Chi phí</div>
            <div style={{"marginLeft":"auto","fontSize":"10px","color":"var(--text3)","fontStyle":"italic"}}>* T6/2025 — Dự báo</div>
          </div>
        </div>
      
      </div>
      {/* end .content */}
      
      {/* ─────────────────── BOTTOM BAR ─────────────────── */}
      <div className="h-[68px] bg-bg2 border-t border-border flex items-center px-5 gap-0 shrink-0 relative z-[100] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-accent/40 before:to-transparent">
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Doanh Thu T5</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none">629.5<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-green2">▲ 4.2% so T4</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Chi Phí T5</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none">483.0<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5" style={{"color":"var(--yellow)"}}>▲ 2.1% vs kỳ trước</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Chênh Lệch</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--green2)"}}>+146.5<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-green2">▲ 12.4%</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Tiền Tồn Quỹ</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--cyan)"}}>411.2<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5" style={{"color":"var(--text3)"}}>TM: 56.3 | NH: 354.9</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Phải Thu</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--accent2)"}}>89.4<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5" style={{"color":"var(--yellow)"}}>12 HĐ quá hạn</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Phải Trả</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--orange)"}}>25.1<span className="text-[13px] font-medium text-text3 ml-0.5"> Tr</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-red2">1 NCC quá hạn</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">Tổng Tài Sản</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none">4.08<span className="text-[13px] font-medium text-text3 ml-0.5"> Tỷ</span></div>
          <div className="text-[10px] flex items-center gap-0.5 text-green2">✓ Cân bằng</div>
        </div>
        <div className="flex flex-col gap-0.5 px-4 border-r border-border min-w-[110px] first:pl-0 last:border-r-0 last:ml-auto last:pr-0">
          <div className="text-[9.5px] font-semibold tracking-[0.5px] text-text3 uppercase">KH DT Năm</div>
          <div className="text-[15px] font-extrabold font-mono text-text leading-none" style={{"color":"var(--purple)"}}>78.2<span className="text-[13px] font-medium text-text3 ml-0.5">%</span></div>
          <div className="text-[10px] flex items-center gap-0.5" style={{"color":"var(--text3)"}}>Lũy kế: 3.13/4.0 Tỷ</div>
        </div>
      
        <div className="flex items-center gap-1.5 px-4 border-r border-border">
          <div className="w-[7px] h-[7px] rounded-full bg-green animate-pulse"></div>
          <span className="text-[11px] text-text3">Live · Tháng 5/2025</span>
        </div>
        <div className="text-[10px] text-text3 font-mono pl-4" id="clock">--:--:--</div>
      </div>
      
      <div className="fixed bottom-[78px] right-4 text-[9px] text-white/5 tracking-widest uppercase font-mono pointer-events-none">PHẦN MỀM KẾ TOÁN BÁO CHÍ · TT24/2024/TT-BTC</div>
      
      
      
      {/* ═══════════════════════════════════════════════
           PHIẾU THU — POPUP OVERLAY v3
      ═══════════════════════════════════════════════ */}
      
      
      
      
      <div className="fixed inset-0 bg-bg/82 backdrop-blur-md z-[2000] flex items-center justify-center transition-opacity duration-200 open:opacity-100 open:pointer-events-auto opacity-0 pointer-events-none" id="phieuThuOverlay">
        <div className="w-[820px] max-w-[95%] max-h-[92vh] bg-bg2 border border-border2 rounded-lg flex flex-col shadow-[0_24px_48px_rgba(0,0,0,0.8),0_0_0_1px_rgba(59,130,246,0.05)] scale-95 transition-transform duration-200">
      
          {/* HEADER */}
          <div className="h-14 border-b border-border flex items-center justify-between px-5 shrink-0 bg-bg3/50">
            <div className="flex items-center gap-3">
              <div className="text-2xl">💵</div>
              <div>
                <div className="text-base font-bold text-text flex items-center gap-2">
                  Phiếu Thu
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded font-mono">PT</span>
                  <span className="bg-bg4 text-text3 border border-border" id="ptStatus">NHÁP</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="h-7 px-3 rounded-md text-xs font-medium cursor-pointer flex items-center justify-center transition-all duration-100 border-none bg-bg3 text-text2 hover:text-text border border-border" onClick={(e) => { printPhieuThu() }}>🖨 In</button>
              <button className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-bg3 text-text3 hover:text-text cursor-pointer transition-colors duration-100 text-sm border-none" onClick={(e) => { closePhieuThu() }}>✕</button>
            </div>
          </div>
      
          {/* BODY */}
          <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
      
            {/* Hàng trên: fields trái + tổng tiền phải */}
            <div style={{"display":"grid","gridTemplateColumns":"1fr 220px","gap":"14px","marginBottom":"12px"}}>
              <div style={{"display":"flex","flexDirection":"column","gap":"10px"}}>
                <div style={{"display":"grid","gridTemplateColumns":"1fr 1fr 1fr","gap":"10px"}}>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Ngày thu <span className="text-red">*</span></div>
                    <input className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150" type="date" id="ptNgayThu" value="2025-05-31" />
                  </div>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Loại phiếu</div>
                    <select className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2 outline-none focus:border-accent transition-colors duration-150" id="ptLoai">
                      <option value="TM">Tiền mặt</option>
                      <option value="NH">Chuyển khoản</option>
                      <option value="CK">Séc</option>
                    </select>
                  </div>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Tài khoản NH</div>
                    <input className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150 font-mono text-[11.5px] text-right" id="ptTKNH" placeholder="Số TK (nếu CK/NH)" />
                  </div>
                </div>
                <div style={{"display":"grid","gridTemplateColumns":"1fr 1fr","gap":"10px"}}>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Người nộp <span className="text-red">*</span></div>
                    <input className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150" id="ptNguoiNop" placeholder="Họ tên người nộp tiền" />
                  </div>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Đơn vị</div>
                    <input className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150" id="ptDonVi" placeholder="Tên đơn vị / cơ quan" />
                  </div>
                </div>
              </div>
              <div className="bg-bg3/60 border border-border rounded-lg p-3 flex flex-col justify-center gap-2.5">
                <div className="flex justify-between items-center text-xs text-text2">
                  <span className="text-[11px] text-text3 uppercase tracking-wider">Tổng tiền hàng</span>
                  <span className="font-mono text-base font-bold text-text" id="ptTongHang">0</span>
                </div>
                <div className="h-px bg-border"></div>
                <div className="text-xs font-semibold text-text">
                  <span className="text-[11px] text-text3 uppercase tracking-wider">Số tiền thu</span>
                  <span className="font-mono text-base font-bold text-text" id="ptThanhTien">0</span>
                </div>
                <div className="text-[10px] text-text3 italic leading-normal border-t border-border/40 pt-2">Bằng chữ: <span id="ptBangChu">Không đồng</span></div>
              </div>
            </div>
      
            {/* Diễn giải */}
            <div style={{"marginBottom":"4px"}}>
              <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Diễn giải <span className="text-red">*</span></div>
              <textarea className="w-full h-16 bg-black/40 border border-border rounded-md text-xs text-text p-2 outline-none focus:border-accent transition-colors duration-150 resize-none font-sans" id="ptDienGiai" placeholder="Nội dung diễn giải phiếu thu…"></textarea>
            </div>
      
            {/* CHI TIẾT */}
            <div className="flex items-center gap-2.5 my-3.5">
              <div className="font-mono text-[9px] font-semibold tracking-widest text-text3 uppercase whitespace-nowrap">Chi tiết</div>
              <div className="flex-1 h-px bg-border/50"></div>
            </div>
            <div className="border border-border/70 rounded-lg overflow-hidden mb-3.5 bg-bg3/20">
              <table className="w-full border-collapse text-xs">
                <thead className="bg-bg3/40">
                  <tr>
                    <th style={{"width":"32px","textAlign":"center"}}>#</th>
                    <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">Nội dung</th>
                    <th className="text-right" style={{"width":"150px"}}>Số tiền (VNĐ)</th>
                    <th style={{"width":"110px"}}>Ghi chú</th>
                    <th style={{"width":"36px"}}></th>
                  </tr>
                </thead>
                <tbody id="ptChiTietBody">
                  <tr>
                    <td className="text-center" style={{"color":"var(--text3)","fontSize":"11px","fontFamily":"var(--mono)"}}>1</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100" placeholder="Nội dung thu tiền…" /></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100 font-mono" placeholder="0" onInput={(e) => { fmtMoney(e.currentTarget);calcTotal() }} /></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100" placeholder="" /></td>
                    <td className="text-center"><button className="w-[18px] h-[18px] rounded-md flex items-center justify-center text-text3 hover:text-red hover:bg-red/10 cursor-pointer border-none text-xs bg-transparent transition-colors duration-100" onClick={(e) => { delChiTiet(e.currentTarget) }}>×</button></td>
                  </tr>
                </tbody>
              </table>
              <div className="p-2 bg-bg3/30 hover:bg-bg3/65 text-accent2 text-xs font-semibold cursor-pointer text-center border-t border-border/30 transition-colors duration-100" onClick={(e) => { addChiTiet() }}><span style={{"fontSize":"15px"}}>＋</span> Thêm dòng</div>
            </div>
      
            {/* TÀI KHOẢN KẾ TOÁN */}
            <div className="flex items-center gap-2.5 my-3.5">
              <div className="font-mono text-[9px] font-semibold tracking-widest text-text3 uppercase whitespace-nowrap">Tài khoản kế toán</div>
              <div className="flex-1 h-px bg-border/50"></div>
            </div>
            <div className="border border-border/70 rounded-lg overflow-hidden mb-3.5 bg-bg3/20">
              <table className="w-full border-collapse text-xs">
                <thead className="bg-bg3/40">
                  <tr>
                    <th style={{"width":"32px","textAlign":"center"}}>#</th>
                    <th style={{"width":"165px"}}>TK Nợ</th>
                    <th style={{"width":"165px"}}>TK Có</th>
                    <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">Mã đối tượng</th>
                    <th className="text-right" style={{"width":"125px"}}>Số tiền Nợ</th>
                    <th className="text-right" style={{"width":"125px"}}>Số tiền Có</th>
                    <th style={{"width":"36px"}}></th>
                  </tr>
                </thead>
                <tbody id="ptTKBody">
                  <tr>
                    <td className="text-center" style={{"color":"var(--text3)","fontSize":"11px","fontFamily":"var(--mono)"}}>1</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">
                      <select className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-1.5 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100">
                        <option value="111">111 — Tiền mặt</option>
                        <option value="112">112 — Tiền gửi NH</option>
                        <option value="113">113 — Tiền đang CK</option>
                      </select>
                    </td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">
                      <select className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-1.5 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100">
                        <option value="131">131 — Phải thu KH</option>
                        <option value="511">511 — DT bán hàng</option>
                        <option value="515">515 — DT tài chính</option>
                        <option value="711">711 — Thu nhập khác</option>
                        <option value="411">411 — Vốn góp CSH</option>
                        <option value="336">336 — Phải trả nội bộ</option>
                      </select>
                    </td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100" placeholder="KH001" /></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100 font-mono" placeholder="0" onInput={(e) => { fmtMoney(e.currentTarget);calcTK() }} /></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100 font-mono" placeholder="0" onInput={(e) => { fmtMoney(e.currentTarget);calcTK() }} /></td>
                    <td className="text-center"><button className="w-[18px] h-[18px] rounded-md flex items-center justify-center text-text3 hover:text-red hover:bg-red/10 cursor-pointer border-none text-xs bg-transparent transition-colors duration-100" onClick={(e) => { delTK(e.currentTarget) }}>×</button></td>
                  </tr>
                </tbody>
              </table>
              <div className="p-2 bg-bg3/30 hover:bg-bg3/65 text-accent2 text-xs font-semibold cursor-pointer text-center border-t border-border/30 transition-colors duration-100" onClick={(e) => { addTK() }}><span style={{"fontSize":"15px"}}>＋</span> Thêm dòng</div>
              {/* Tổng Nợ / Tổng Có */}
              <div className="flex items-center gap-3.5 p-2 bg-bg3/20 border-t border-border/40">
                <div className="flex items-center gap-2 text-[11px] text-text3">
                  <span className="uppercase tracking-wider font-mono text-[9px]">Tổng Nợ</span>
                  <span className="font-mono text-xs font-bold text-text" id="tkTongNo" style={{"color":"var(--text2)"}}>0</span>
                </div>
                <div className="w-px h-3.5 bg-border/60"></div>
                <div className="flex items-center gap-2 text-[11px] text-text3">
                  <span className="uppercase tracking-wider font-mono text-[9px]">Tổng Có</span>
                  <span className="font-mono text-xs font-bold text-text" id="tkTongCo" style={{"color":"var(--text2)"}}>0</span>
                </div>
                <span className="ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full font-mono uppercase" id="tkBalanceTag"></span>
              </div>
            </div>
      
          </div>{/* /pp-body */}
      
          {/* FOOTER */}
          <div className="h-14 border-t border-border flex items-center justify-between px-5 shrink-0 bg-bg3/30">
            <button className="h-7 px-3 rounded-md text-xs font-medium cursor-pointer flex items-center justify-center transition-all duration-100 border-none bg-red/15 text-red2 hover:bg-red/25 border border-red/20" onClick={(e) => { resetForm() }}>🗑 Xoá trắng</button>
            <div className="flex items-center gap-2">
              <button className="h-7 px-3 rounded-md text-xs font-medium cursor-pointer flex items-center justify-center transition-all duration-100 border-none bg-bg3 text-text2 hover:text-text border border-border" onClick={(e) => { closePhieuThu() }}>Huỷ</button>
              <button className="h-7 px-3 rounded-md text-xs font-medium cursor-pointer flex items-center justify-center transition-all duration-100 border-none bg-yellow/15 text-yellow hover:bg-yellow/25 border border-yellow/20" onClick={(e) => { saveDraft() }}>💾 Lưu nháp</button>
              <button className="h-7 px-3 rounded-md text-xs font-medium cursor-pointer flex items-center justify-center transition-all duration-100 border-none bg-green text-white hover:bg-green-600" onClick={(e) => { submitPhieu() }}>✔ Ghi sổ</button>
            </div>
          </div>
        </div>
      </div>
      
      
      
      
    </>
  );
}
