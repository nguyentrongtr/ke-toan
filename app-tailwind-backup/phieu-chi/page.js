/* eslint-disable no-undef */
"use client";

import { useState, useEffect } from "react";
import "./page.css";

export default function PhieuChiPopupPage() {
  
    useEffect(() => {
      const scriptEl = document.createElement('script');
      scriptEl.textContent = "(function(){\n  const navRight = document.querySelector('.nav-right');\n  if(navRight){\n    const btn = document.createElement('button');\n    btn.className = 'pc-trigger-btn';\n    btn.innerHTML = '＋ Phiếu Chi';\n    btn.onclick = () => openPhieuChi();\n    navRight.prepend(btn);\n  }\n})();\n\nfunction openPhieuChi()  { document.getElementById('phieuChiOverlay').classList.add('open'); }\nfunction closePhieuChi() { document.getElementById('phieuChiOverlay').classList.remove('open'); }\ndocument.getElementById('phieuChiOverlay').addEventListener('click', function(e){ if(e.target===this) closePhieuChi(); });\ndocument.addEventListener('keydown', e=>{ if(e.key==='Escape') closePhieuChi(); });\n\nlet ctCount=1, tkCount=1;\n\nconst TK_NO_CHI = `<option value=\"331\">331 — Phải trả NCC</option><option value=\"621\">621 — CP NVL TT</option><option value=\"622\">622 — CP NC TT</option><option value=\"627\">627 — CP SXC</option><option value=\"641\">641 — CP bán hàng</option><option value=\"642\">642 — CP QLDN</option><option value=\"141\">141 — Tạm ứng</option><option value=\"211\">211 — TSCĐ HH</option><option value=\"811\">811 — CP khác</option>`;\nconst TK_CO_CHI = `<option value=\"111\">111 — Tiền mặt</option><option value=\"112\">112 — Tiền gửi NH</option><option value=\"113\">113 — Tiền đang CK</option>`;\nconst KM_CP = `<option value=\"\">— Chọn —</option><option value=\"621\">621 — CP NVL TT</option><option value=\"622\">622 — CP NC TT</option><option value=\"627\">627 — CP SXC</option><option value=\"641\">641 — CP bán hàng</option><option value=\"642\">642 — CP QLDN</option><option value=\"811\">811 — CP khác</option>`;\n\nfunction pcAddChiTiet(){\n  ctCount++;\n  const tr = document.createElement('tr');\n  tr.innerHTML = `\n    <td class=\"center\" style=\"color:var(--text3);font-size:11px;font-family:var(--mono)\">${ctCount}</td>\n    <td><input class=\"pp-td-input\" placeholder=\"Nội dung chi tiền…\"></td>\n    <td><select class=\"pp-td-select\">${KM_CP}</select></td>\n    <td><input class=\"pp-td-input mono\" placeholder=\"0\" oninput=\"fmtMoney(this);pcCalcTotal()\"></td>\n    <td><input class=\"pp-td-input\" placeholder=\"\"></td>\n    <td class=\"center\"><button class=\"pp-row-del\" onclick=\"pcDelChiTiet(this)\">×</button></td>`;\n  document.getElementById('pcChiTietBody').appendChild(tr);\n}\nfunction pcDelChiTiet(btn){\n  const rows = document.querySelectorAll('#pcChiTietBody tr');\n  if(rows.length<=1){ btn.closest('tr').querySelectorAll('input').forEach(i=>i.value=''); pcCalcTotal(); return; }\n  btn.closest('tr').remove(); renum('pcChiTietBody'); pcCalcTotal();\n}\n\nfunction pcAddTK(){\n  tkCount++;\n  const tr = document.createElement('tr');\n  tr.innerHTML = `\n    <td class=\"center\" style=\"color:var(--text3);font-size:11px;font-family:var(--mono)\">${tkCount}</td>\n    <td><select class=\"pp-td-select\">${TK_NO_CHI}</select></td>\n    <td><select class=\"pp-td-select\">${TK_CO_CHI}</select></td>\n    <td><input class=\"pp-td-input\" placeholder=\"NCC001\"></td>\n    <td><input class=\"pp-td-input mono\" placeholder=\"0\" oninput=\"fmtMoney(this);pcCalcTK()\"></td>\n    <td><input class=\"pp-td-input mono\" placeholder=\"0\" oninput=\"fmtMoney(this);pcCalcTK()\"></td>\n    <td class=\"center\"><button class=\"pp-row-del\" onclick=\"pcDelTK(this)\">×</button></td>`;\n  document.getElementById('pcTKBody').appendChild(tr);\n}\nfunction pcDelTK(btn){\n  const rows = document.querySelectorAll('#pcTKBody tr');\n  if(rows.length<=1){ btn.closest('tr').querySelectorAll('input').forEach(i=>i.value=''); pcCalcTK(); return; }\n  btn.closest('tr').remove(); renum('pcTKBody'); pcCalcTK();\n}\n\nfunction pcCalcTK(){\n  let no=0, co=0;\n  document.querySelectorAll('#pcTKBody tr').forEach(r=>{\n    const inpNo=r.cells[4]?.querySelector('input'), inpCo=r.cells[5]?.querySelector('input');\n    if(inpNo) no+=parseInt(inpNo.value.replace(/[^\\d]/g,''))||0;\n    if(inpCo) co+=parseInt(inpCo.value.replace(/[^\\d]/g,''))||0;\n  });\n  const noEl=document.getElementById('pcTongNo'), coEl=document.getElementById('pcTongCo'), tagEl=document.getElementById('pcBalanceTag');\n  noEl.textContent=no.toLocaleString('vi-VN');\n  coEl.textContent=co.toLocaleString('vi-VN');\n  if(no===0&&co===0){ noEl.style.color='var(--text2)'; coEl.style.color='var(--text2)'; tagEl.className='tk-balance-tag'; tagEl.textContent=''; }\n  else if(no===co){ noEl.style.color='var(--text2)'; coEl.style.color='var(--text2)'; tagEl.className='tk-balance-tag ok'; tagEl.textContent='✓ Cân bằng'; }\n  else { noEl.style.color='var(--red2)'; coEl.style.color='var(--green2)'; tagEl.className='tk-balance-tag warn'; tagEl.textContent='⚠ Lệch '+Math.abs(no-co).toLocaleString('vi-VN'); }\n}\n\nfunction pcCalcTotal(){\n  let total=0;\n  document.querySelectorAll('#pcChiTietBody tr').forEach(r=>{\n    const inp=r.cells[3]?.querySelector('input');\n    if(inp) total+=parseInt(inp.value.replace(/[^\\d]/g,''))||0;\n  });\n  document.getElementById('pcTongHang').textContent  = total.toLocaleString('vi-VN');\n  document.getElementById('pcThanhTien').textContent = total.toLocaleString('vi-VN');\n  document.getElementById('pcBangChu').textContent   = n2w(total);\n}\n\nfunction renum(id){ document.querySelectorAll('#'+id+' tr').forEach((r,i)=>{ r.cells[0].textContent=i+1; }); }\nfunction fmtMoney(inp){ const raw=inp.value.replace(/[^\\d]/g,''); inp.value=raw?parseInt(raw).toLocaleString('vi-VN'):''; }\nfunction n2w(n){\n  if(!n) return 'Không đồng';\n  const u=['','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];\n  const t=['mười','mười một','mười hai','mười ba','mười bốn','mười lăm','mười sáu','mười bảy','mười tám','mười chín'];\n  function g(x){ if(!x) return ''; const h=Math.floor(x/100),tens=Math.floor((x%100)/10),ones=x%10; let s=''; if(h) s+=u[h]+' trăm '; if(tens===1) s+=t[ones]+' '; else if(tens>1){ s+=u[tens]+' mươi '; s+=(ones===5?'lăm':ones?u[ones]:'')+' '; } else if(ones&&h) s+='lẻ '+u[ones]+' '; else if(ones) s+=u[ones]+' '; return s; }\n  const B=Math.floor(n/1e9),M=Math.floor((n%1e9)/1e6),K=Math.floor((n%1e6)/1e3),R=n%1e3;\n  let r=''; if(B) r+=g(B)+'tỷ '; if(M) r+=g(M)+'triệu '; if(K) r+=g(K)+'nghìn '; if(R) r+=g(R);\n  r=r.trim(); return r.charAt(0).toUpperCase()+r.slice(1)+' đồng';\n}\n\nfunction pcSaveDraft(){\n  document.getElementById('pcStatus').className='pp-status-badge pending';\n  document.getElementById('pcStatus').textContent='CHỜ DUYỆT';\n  toast('💾 Đã lưu nháp phiếu chi','yellow');\n}\nfunction pcSubmit(){\n  const b=document.getElementById('pcStatus');\n  b.className='pp-status-badge done'; b.textContent='ĐÃ GHI SỔ';\n  const seq=String(Math.floor(Math.random()*900)+100);\n  document.getElementById('pcSoPhieu').textContent='PC-2025-'+seq;\n  toast('✔ Ghi sổ phiếu chi thành công','orange');\n}\nfunction pcResetForm(){\n  if(!confirm('Xoá trắng toàn bộ dữ liệu phiếu chi?')) return;\n  ['pcNguoiNhan','pcDonVi','pcTKNH','pcMaNCC','pcDienGiai'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });\n  document.querySelectorAll('#pcChiTietBody input,#pcTKBody input').forEach(i=>i.value='');\n  pcCalcTotal(); pcCalcTK();\n  document.getElementById('pcStatus').className='pp-status-badge draft';\n  document.getElementById('pcStatus').textContent='NHÁP';\n  document.getElementById('pcSoPhieu').textContent='PC-2025-____';\n}\nfunction printPhieuChi(){ toast('🖨 Đang chuẩn bị file in…','blue'); }\n\nfunction toast(msg,type){\n  const c={green:'var(--green2)',yellow:'var(--yellow)',blue:'var(--accent2)',red:'var(--red2)',orange:'var(--chi2)'};\n  const el=document.createElement('div');\n  el.style.cssText=`position:fixed;bottom:24px;right:20px;z-index:9999;background:var(--bg3);border:1px solid var(--border2);border-left:3px solid ${c[type]||c.green};border-radius:8px;padding:10px 16px;font-size:12.5px;color:var(--text);font-family:var(--font);box-shadow:0 8px 32px rgba(0,0,0,0.5);transform:translateX(120%);transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1);max-width:300px;`;\n  el.textContent=msg; document.body.appendChild(el);\n  requestAnimationFrame(()=>{ el.style.transform='translateX(0)'; });\n  setTimeout(()=>{ el.style.transform='translateX(120%)'; setTimeout(()=>el.remove(),350); },2800);\n}\n\npcCalcTotal(); pcCalcTK();\nsetTimeout(()=>openPhieuChi(), 400);";
      document.body.appendChild(scriptEl);
      return () => {
        document.body.removeChild(scriptEl);
      };
    }, []);
  
  return (
    <>
      
      
      <nav className="h-[52px] bg-bg2 border-b border-border flex items-center px-4 gap-1 shrink-0 relative z-[100]">
        <a className="flex items-center gap-2 mr-5 no-underline shrink-0" href="#">
          <div className="w-7 h-7 bg-gradient-to-br from-accent to-purple rounded-[6px] flex items-center justify-center text-[13px] font-extrabold text-white tracking-[-0.5px]">KT</div>
          <div>
            <div className="text-[13px] font-bold text-text line-clamp-1 leading-[1.1]">KẾ TOÁN BÁO CHÍ</div>
            <div className="text-[9px] font-normal text-text3 tracking-[0.5px]">TT24/2024/TT-BTC</div>
          </div>
        </a>
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-accent/15 text-accent2 shrink-0">📊 Dashboard</button>
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">📋 Sổ sách</button>
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">💰 Thu — Chi</button>
        <button className="h-8 px-2.5 rounded-md text-[12.5px] font-medium text-text2 cursor-pointer flex items-center gap-[5px] transition-all duration-150 whitespace-nowrap border-none bg-transparent hover:bg-bg3 hover:text-text shrink-0">📦 Tài sản</button>
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0">🔔</div>
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text shrink-0">⚙</div>
          <div className="relative group shrink-0" style={{ marginLeft: "auto", position: "relative" }}>
            <div className="flex items-center gap-1.5 px-2 h-[30px] bg-bg3 border border-border rounded-md cursor-pointer hover:border-border2 shrink-0" style={{ marginLeft: 0 }}>
              
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-accent to-purple flex items-center justify-center text-[9px] font-bold text-white">KT</div>
            <span className="text-xs font-medium text-text2">Kế toán</span>
          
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
      
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-[18px_20px_20px] scrollbar-thin scrollbar-thumb-bg4 scrollbar-track-transparent">
        <div className="text-text3 italic">
          <strong>Demo Phiếu Chi</strong><br />
          Nhấn nút <strong style={{"color":"var(--chi2)"}}>＋ Phiếu Chi</strong> ở thanh nav hoặc nút bên dưới
        </div>
        <button className="bg-accent/15 text-accent2 hover:bg-accent/25 border border-accent/20" onClick={(e) => { openPhieuChi() }} style={{"fontSize":"14px","height":"38px","padding":"0 20px"}}>
          💸 ＋ Mở Phiếu Chi
        </button>
      </div>
      
      {/* POPUP */}
      <div className="fixed inset-0 bg-bg/82 backdrop-blur-md z-[2000] flex items-center justify-center transition-opacity duration-200 open:opacity-100 open:pointer-events-auto opacity-0 pointer-events-none" id="phieuChiOverlay">
        <div className="w-[820px] max-w-[95%] max-h-[92vh] bg-bg2 border border-border2 rounded-lg flex flex-col shadow-[0_24px_48px_rgba(0,0,0,0.8),0_0_0_1px_rgba(59,130,246,0.05)] scale-95 transition-transform duration-200">
      
          <div className="h-14 border-b border-border flex items-center justify-between px-5 shrink-0 bg-bg3/50">
            <div className="flex items-center gap-3">
              <div className="text-2xl">💸</div>
              <div>
                <div className="text-base font-bold text-text flex items-center gap-2">
                  Phiếu Chi
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded font-mono">PC</span>
                  <span className="bg-bg4 text-text3 border border-border" id="pcStatus">NHÁP</span>
                </div>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginTop":"2px","fontFamily":"var(--mono)"}}>
                  Số: <span id="pcSoPhieu" style={{"color":"var(--chi2)"}}>PC-2025-____</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="h-7 px-3 rounded-md text-xs font-medium cursor-pointer flex items-center justify-center transition-all duration-100 border-none bg-bg3 text-text2 hover:text-text border border-border" onClick={(e) => { printPhieuChi() }}>🖨 In</button>
              <button className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-bg3 text-text3 hover:text-text cursor-pointer transition-colors duration-100 text-sm border-none" onClick={(e) => { closePhieuChi() }}>✕</button>
            </div>
          </div>
      
          <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
      
            {/* ROW 1: fields + total */}
            <div style={{"display":"grid","gridTemplateColumns":"1fr 220px","gap":"14px","marginBottom":"12px"}}>
              <div style={{"display":"flex","flexDirection":"column","gap":"10px"}}>
      
                <div style={{"display":"grid","gridTemplateColumns":"1fr 1fr 1fr","gap":"10px"}}>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Ngày chi <span className="text-red">*</span></div>
                    <input className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150" type="date" id="pcNgayChi" value="2025-05-31" />
                  </div>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Hình thức</div>
                    <select className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2 outline-none focus:border-accent transition-colors duration-150" id="pcLoai">
                      <option value="TM">Tiền mặt</option>
                      <option value="NH">Chuyển khoản</option>
                      <option value="CK">Séc</option>
                      <option value="TU">Tạm ứng</option>
                    </select>
                  </div>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Tài khoản NH</div>
                    <input className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150 font-mono text-[11.5px] text-right" id="pcTKNH" placeholder="Số TK (nếu CK/NH)" />
                  </div>
                </div>
      
                <div style={{"display":"grid","gridTemplateColumns":"1fr 1fr","gap":"10px"}}>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Người nhận <span className="text-red">*</span></div>
                    <input className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150" id="pcNguoiNhan" placeholder="Họ tên người nhận tiền" />
                  </div>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Đơn vị / Nhà cung cấp</div>
                    <input className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150" id="pcDonVi" placeholder="Tên đơn vị / NCC" />
                  </div>
                </div>
      
                <div style={{"display":"grid","gridTemplateColumns":"1fr 1fr","gap":"10px"}}>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Mã đối tượng</div>
                    <input className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2.5 outline-none focus:border-accent transition-colors duration-150 font-mono text-[11.5px] text-right" id="pcMaNCC" placeholder="NCC001 / NV002…" />
                  </div>
                  <div>
                    <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Bộ phận / Dự án</div>
                    <select className="w-full h-8 bg-black/40 border border-border rounded-md text-xs text-text px-2 outline-none focus:border-accent transition-colors duration-150" id="pcBoPhan">
                      <option value="">— Chọn bộ phận —</option>
                      <option value="P01">P01 — Ban Biên tập</option>
                      <option value="P02">P02 — Phòng In ấn</option>
                      <option value="P03">P03 — Phòng Phát hành</option>
                      <option value="P04">P04 — Phòng Quảng cáo</option>
                      <option value="P05">P05 — Phòng Hành chính</option>
                      <option value="BGD">BGD — Ban Giám đốc</option>
                    </select>
                  </div>
                </div>
      
              </div>
      
              <div className="bg-bg3/60 border border-border rounded-lg p-3 flex flex-col justify-center gap-2.5">
                <div className="flex justify-between items-center text-xs text-text2">
                  <span className="text-[11px] text-text3 uppercase tracking-wider">Tổng tiền hàng</span>
                  <span className="font-mono text-base font-bold text-text" id="pcTongHang">0</span>
                </div>
                <div className="h-px bg-border"></div>
                <div className="text-xs font-semibold text-text">
                  <span className="text-[11px] text-text3 uppercase tracking-wider">Số tiền chi</span>
                  <span className="font-mono text-base font-bold text-text" id="pcThanhTien">0</span>
                </div>
                <div className="text-[10px] text-text3 italic leading-normal border-t border-border/40 pt-2">Bằng chữ: <span id="pcBangChu">Không đồng</span></div>
              </div>
            </div>
      
            {/* Diễn giải */}
            <div style={{"marginBottom":"4px"}}>
              <div className="font-mono text-[9.5px] font-semibold tracking-widest text-text3 uppercase mb-1.5 flex items-center gap-1.5">Diễn giải <span className="text-red">*</span></div>
              <textarea className="w-full h-16 bg-black/40 border border-border rounded-md text-xs text-text p-2 outline-none focus:border-accent transition-colors duration-150 resize-none font-sans" id="pcDienGiai" placeholder="Nội dung diễn giải phiếu chi…"></textarea>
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
                    <th className="text-right p-[7px_10px] text-[9.5px] font-semibold tracking-[0.5px] uppercase text-text3 border-b border-border whitespace-nowrap">Nội dung chi</th>
                    <th style={{"width":"150px"}}>Khoản mục CP</th>
                    <th className="text-right" style={{"width":"150px"}}>Số tiền (VNĐ)</th>
                    <th style={{"width":"110px"}}>Ghi chú</th>
                    <th style={{"width":"36px"}}></th>
                  </tr>
                </thead>
                <tbody id="pcChiTietBody">
                  <tr>
                    <td className="text-center" style={{"color":"var(--text3)","fontSize":"11px","fontFamily":"var(--mono)"}}>1</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100" placeholder="Nội dung chi tiền…" /></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">
                      <select className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-1.5 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100">
                        <option value="">— Chọn —</option>
                        <option value="621">621 — CP NVL TT</option>
                        <option value="622">622 — CP NC TT</option>
                        <option value="627">627 — CP SXC</option>
                        <option value="641">641 — CP bán hàng</option>
                        <option value="642">642 — CP QLDN</option>
                        <option value="811">811 — CP khác</option>
                      </select>
                    </td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100 font-mono" placeholder="0" onInput={(e) => { fmtMoney(e.currentTarget);pcCalcTotal() }} /></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100" placeholder="" /></td>
                    <td className="text-center"><button className="w-[18px] h-[18px] rounded-md flex items-center justify-center text-text3 hover:text-red hover:bg-red/10 cursor-pointer border-none text-xs bg-transparent transition-colors duration-100" onClick={(e) => { pcDelChiTiet(e.currentTarget) }}>×</button></td>
                  </tr>
                </tbody>
              </table>
              <div className="p-2 bg-bg3/30 hover:bg-bg3/65 text-accent2 text-xs font-semibold cursor-pointer text-center border-t border-border/30 transition-colors duration-100" onClick={(e) => { pcAddChiTiet() }}><span style={{"fontSize":"15px"}}>＋</span> Thêm dòng</div>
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
                <tbody id="pcTKBody">
                  <tr>
                    <td className="text-center" style={{"color":"var(--text3)","fontSize":"11px","fontFamily":"var(--mono)"}}>1</td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">
                      <select className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-1.5 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100">
                        <option value="331">331 — Phải trả NCC</option>
                        <option value="621">621 — CP NVL TT</option>
                        <option value="622">622 — CP NC TT</option>
                        <option value="627">627 — CP SXC</option>
                        <option value="641">641 — CP bán hàng</option>
                        <option value="642">642 — CP QLDN</option>
                        <option value="141">141 — Tạm ứng</option>
                        <option value="211">211 — TSCĐ HH</option>
                        <option value="811">811 — CP khác</option>
                      </select>
                    </td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]">
                      <select className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-1.5 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100">
                        <option value="111">111 — Tiền mặt</option>
                        <option value="112">112 — Tiền gửi NH</option>
                        <option value="113">113 — Tiền đang CK</option>
                      </select>
                    </td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100" placeholder="NCC001" /></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100 font-mono" placeholder="0" onInput={(e) => { fmtMoney(e.currentTarget);pcCalcTK() }} /></td>
                    <td className="p-[9px_10px] border-b border-border text-text2 align-middle text-right font-mono text-[11.5px]"><input className="w-full h-[26px] bg-transparent border border-transparent rounded-md text-xs text-text px-2 outline-none focus:border-accent/40 focus:bg-black/20 transition-all duration-100 font-mono" placeholder="0" onInput={(e) => { fmtMoney(e.currentTarget);pcCalcTK() }} /></td>
                    <td className="text-center"><button className="w-[18px] h-[18px] rounded-md flex items-center justify-center text-text3 hover:text-red hover:bg-red/10 cursor-pointer border-none text-xs bg-transparent transition-colors duration-100" onClick={(e) => { pcDelTK(e.currentTarget) }}>×</button></td>
                  </tr>
                </tbody>
              </table>
              <div className="p-2 bg-bg3/30 hover:bg-bg3/65 text-accent2 text-xs font-semibold cursor-pointer text-center border-t border-border/30 transition-colors duration-100" onClick={(e) => { pcAddTK() }}><span style={{"fontSize":"15px"}}>＋</span> Thêm dòng</div>
              <div className="flex items-center gap-3.5 p-2 bg-bg3/20 border-t border-border/40">
                <div className="flex items-center gap-2 text-[11px] text-text3">
                  <span className="uppercase tracking-wider font-mono text-[9px]">Tổng Nợ</span>
                  <span className="font-mono text-xs font-bold text-text" id="pcTongNo" style={{"color":"var(--text2)"}}>0</span>
                </div>
                <div className="w-px h-3.5 bg-border/60"></div>
                <div className="flex items-center gap-2 text-[11px] text-text3">
                  <span className="uppercase tracking-wider font-mono text-[9px]">Tổng Có</span>
                  <span className="font-mono text-xs font-bold text-text" id="pcTongCo" style={{"color":"var(--text2)"}}>0</span>
                </div>
                <span className="ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full font-mono uppercase" id="pcBalanceTag"></span>
              </div>
            </div>
      
            {/* CHỮ KÝ */}
            <div className="flex items-center gap-2.5 my-3.5" style={{"marginTop":"20px"}}>
              <div className="font-mono text-[9px] font-semibold tracking-widest text-text3 uppercase whitespace-nowrap">Ký duyệt</div>
              <div className="flex-1 h-px bg-border/50"></div>
            </div>
            <div className="flex justify-between gap-5 p-[10px_20px_20px]">
              <div className="flex-1 text-center flex flex-col items-center">
                <div className="text-xs font-semibold text-text">Thủ quỹ</div>
                <div className="text-[10px] text-text3 mt-0.5 italic">(Ký, ghi rõ họ tên)</div>
                <div className="h-16"></div>
                <div className="text-xs font-bold text-text">Nguyễn Thị Hoa</div>
              </div>
              <div className="flex-1 text-center flex flex-col items-center">
                <div className="text-xs font-semibold text-text">Kế toán trưởng</div>
                <div className="text-[10px] text-text3 mt-0.5 italic">(Ký, ghi rõ họ tên)</div>
                <div className="h-16"></div>
                <div className="text-xs font-bold text-text"></div>
              </div>
              <div className="flex-1 text-center flex flex-col items-center">
                <div className="text-xs font-semibold text-text">Giám đốc</div>
                <div className="text-[10px] text-text3 mt-0.5 italic">(Ký, đóng dấu)</div>
                <div className="h-16"></div>
                <div className="text-xs font-bold text-text"></div>
              </div>
            </div>
      
          </div>
      
          <div className="h-14 border-t border-border flex items-center justify-between px-5 shrink-0 bg-bg3/30">
            <button className="h-7 px-3 rounded-md text-xs font-medium cursor-pointer flex items-center justify-center transition-all duration-100 border-none bg-red/15 text-red2 hover:bg-red/25 border border-red/20" onClick={(e) => { pcResetForm() }}>🗑 Xoá trắng</button>
            <div className="flex items-center gap-2">
              <button className="h-7 px-3 rounded-md text-xs font-medium cursor-pointer flex items-center justify-center transition-all duration-100 border-none bg-bg3 text-text2 hover:text-text border border-border" onClick={(e) => { closePhieuChi() }}>Huỷ</button>
              <button className="h-7 px-3 rounded-md text-xs font-medium cursor-pointer flex items-center justify-center transition-all duration-100 border-none bg-yellow/15 text-yellow hover:bg-yellow/25 border border-yellow/20" onClick={(e) => { pcSaveDraft() }}>💾 Lưu nháp</button>
              <button className="h-7 px-3 rounded-md text-xs font-medium cursor-pointer flex items-center justify-center transition-all duration-100 border-none bg-[#f43f5e] hover:bg-[#e11d48] text-white" onClick={(e) => { pcSubmit() }}>✔ Ghi sổ</button>
            </div>
          </div>
      
        </div>
      </div>
      
      
      
    </>
  );
}
