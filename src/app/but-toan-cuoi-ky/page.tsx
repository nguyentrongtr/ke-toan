"use client";
import PhieuThuPopup from "../components/PhieuThuPopup";
import PhieuChiPopup from "../components/PhieuChiPopup";
/* eslint-disable no-undef */


import { useState, useEffect } from "react";
import "./page.css";

declare let tick: any;
declare let openPopup: any;
declare let closePopup: any;
declare let handleOverlayClick: any;
declare let setType: any;
declare let checkPeriod: any;
declare let showSourcePreview: any;
declare let toggleRevDate: any;
declare let addRow: any;
declare let delRow: any;

export default function ButToanCuoiKyPage() {
  const [isPhieuThuOpen, setIsPhieuThuOpen] = useState(false);
  const navigateToDashboard = () => {
    if (typeof window !== "undefined") {
      const role = localStorage.getItem("userRole");
      if (role === "ktt") {
        window.location.href = "/dashboard/ke-toan-truong";
      } else if (role === "ktv") {
        window.location.href = "/dashboard/ke-toan-vien";
      } else if (role === "ktth") {
        window.location.href = "/dashboard/ke-toan-tong-hop";
      } else {
        window.location.href = "/dashboard/g2";
      }
    }
  };
  const [isPhieuChiOpen, setIsPhieuChiOpen] = useState(false);
  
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
      <nav className="nav">
        <a className="nav-logo" href="#">
          <div className="nav-logo-icon">KT</div>
          <div>
            <div className="nav-logo-text">Kế toán Báo chí</div>
            <div className="nav-logo-sub">TT24/2024/TT-BTC</div>
          </div>
        </a>
        <div className="nav-sep"></div>
        <button className="nav-item" onClick={navigateToDashboard}>⊞ Dashboard</button>
        <div className="nav-dropdown">
          <button className="nav-item active">📒 Kế toán TH ▾</button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--purple)"} as any}></span>Phiếu hạch toán</div>
            <div className="nav-dropdown-item" style={{"background":"var(--bg4)","color":"var(--text)"} as any}><span className="dot" style={{"background":"var(--purple)"} as any}></span>Bút toán cuối kỳ</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--purple)"} as any}></span>Sổ nhật ký chung</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--purple)"} as any}></span>Sổ cái / Chi tiết TK</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--purple)"} as any}></span>Bảng cân đối TK</div>
          </div>
        </div>
        <div className="nav-dropdown">
          <button className="nav-item">💵 Vốn bằng tiền ▾</button>
          <div className="nav-dropdown-menu">
            <a href="/so-quy-tien-mat?open=phieu-thu" onClick={(e) => { e.preventDefault(); setIsPhieuThuOpen(true); }} className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--green)"} as any}></span>Phiếu thu</a>
            <a href="/so-quy-tien-mat?open=phieu-chi" onClick={(e) => { e.preventDefault(); setIsPhieuChiOpen(true); }} className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--green)"} as any}></span>Phiếu chi / UNC</a>
            <a href="/so-quy-tien-mat" className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--green)"} as any}></span>Sổ quỹ</a>
          </div>
        </div>
        <div className="nav-dropdown">
          <button className="nav-item">🛒 Mua / Bán ▾</button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Phiếu mua hàng</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Hóa đơn bán hàng</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Công nợ phải trả / thu</div>
          </div>
        </div>
        <div className="nav-dropdown">
          <button className="nav-item">📦 Kho / TSCĐ ▾</button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--cyan)"} as any}></span>Danh mục TSCĐ</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--cyan)"} as any}></span>Tính khấu hao</div>
          </div>
        </div>
        <div className="nav-dropdown">
          <button className="nav-item">📊 Báo cáo ▾</button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>BCTC — B01/B02</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>Thuế GTGT</div>
          </div>
        </div>
        <div className="nav-right">
          <div className="nav-period">📅 Tháng 5/2025 ▾</div>
          <div className="nav-btn">🔔<div className="notif-dot"></div></div>
          <div className="nav-dropdown" style={{ marginLeft: "auto", position: "relative" }}>
            <div className="nav-user" style={{ marginLeft: 0 }}>
              
            <div className="nav-avatar">NG</div>
            <span className="nav-username">Nguyễn Văn An</span>
          
            </div>
            <div className="nav-dropdown-menu" style={{ right: 0, left: "auto" }}>
              <div className="nav-dropdown-item"><span className="dot" style={{ background: "var(--accent)" }}></span>Hồ sơ cá nhân</div>
              <div className="nav-dropdown-item"><span className="dot" style={{ background: "var(--yellow)" }}></span>Cài đặt</div>
              <div style={{ height: "1px", background: "var(--border)", margin: "4px 0" }}></div>
              <a href="/" className="nav-dropdown-item" style={{ textDecoration: "none" }}>
                <span className="dot" style={{ background: "var(--red)" }}></span>Đăng xuất
              </a>
            </div>
          </div>
          </div>
          </nav>
      
      {/* CONTENT */}
      <div className="content">
        <div className="page-header">
          <div>
            <div className="page-title">Bút Toán Cuối Kỳ / Điều Chỉnh <span className="tag">ĐIỀU CHỈNH</span></div>
            <div className="page-sub">Kế toán tổng hợp · Tháng 5/2025 · TT24/2024/TT-BTC</div>
          </div>
          <div className="page-actions">
            <button className="btn btn-ghost">⬇ Xuất Excel</button>
            <button className="btn btn-ghost">🖨 In danh sách</button>
            <button className="btn btn-purple" onClick={(e: any) => { openPopup() }}>＋ Tạo bút toán</button>
          </div>
        </div>
      
        {/* Filters */}
        <div className="filter-row">
          <input type="text" placeholder="🔍  Tìm theo mô tả, số bút toán..." />
          <select className="filter-select">
            <option>Tất cả loại</option>
            <option>ĐIỀU CHỈNH</option>
            <option>ĐÍNH CHÍNH</option>
            <option>TĂNG/GIẢM</option>
            <option>ĐẢO BÚT TOÁN</option>
          </select>
          <select className="filter-select">
            <option>Tất cả trạng thái</option>
            <option>Nháp</option>
            <option>Chờ duyệt</option>
            <option>Đã duyệt</option>
            <option>Đã ghi sổ</option>
          </select>
          <select className="filter-select">
            <option>Kỳ 05/2025</option>
            <option>Kỳ 04/2025</option>
            <option>Kỳ 03/2025</option>
          </select>
        </div>
      
        {/* List table */}
        <div className="card">
          <div className="section-hdr">
            <h3>Danh sách bút toán</h3>
            <a>7 bút toán</a>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Số bút toán</th>
                <th>Loại</th>
                <th>Ngày</th>
                <th>Kỳ</th>
                <th>Mô tả</th>
                <th style={{"textAlign":"right"} as any}>Tổng Nợ</th>
                <th>Trạng thái</th>
                <th>Người tạo</th>
              </tr>
            </thead>
            <tbody>
              <tr onClick={(e: any) => { openPopup() }}>
                <td className="mono" style={{"color":"var(--accent2)"} as any}>ADJ-2025-0041</td>
                <td><span className="type-badge type-adj">ĐIỀU CHỈNH</span></td>
                <td className="mono">31/05/2025</td>
                <td className="mono">05/2025</td>
                <td className="name">Accrual nhuận bút CTV tháng 5/2025</td>
                <td className="mono" style={{"textAlign":"right","color":"var(--text)"} as any}>5.000.000</td>
                <td><span className="status-badge s-pending"><span className="sdot"></span>Chờ duyệt</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"} as any}>Nguyễn V. An</td>
              </tr>
              <tr onClick={(e: any) => { openPopup() }}>
                <td className="mono" style={{"color":"var(--accent2)"} as any}>ADJ-2025-0040</td>
                <td><span className="type-badge type-rec">ĐỊNH KỲ</span></td>
                <td className="mono">31/05/2025</td>
                <td className="mono">05/2025</td>
                <td className="name">Khấu hao TSCĐ tháng 5 — Máy in XYZ</td>
                <td className="mono" style={{"textAlign":"right","color":"var(--text)"} as any}>2.000.000</td>
                <td><span className="status-badge s-approved"><span className="sdot"></span>Đã duyệt</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"} as any}>Hệ thống</td>
              </tr>
              <tr onClick={(e: any) => { openPopup() }}>
                <td className="mono" style={{"color":"var(--orange)"} as any}>COR-2025-0012</td>
                <td><span className="type-badge type-cor">ĐÍNH CHÍNH</span></td>
                <td className="mono">28/05/2025</td>
                <td className="mono">05/2025</td>
                <td className="name">Đính chính TK 211 → TK 627 (chi phí in ấn)</td>
                <td className="mono" style={{"textAlign":"right","color":"var(--text)"} as any}>2.000.000</td>
                <td><span className="status-badge s-posted"><span className="sdot"></span>Đã ghi sổ</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"} as any}>Trần T. Hương</td>
              </tr>
              <tr onClick={(e: any) => { openPopup() }}>
                <td className="mono" style={{"color":"var(--accent2)"} as any}>ADJ-2025-0039</td>
                <td><span className="type-badge type-adj">ĐIỀU CHỈNH</span></td>
                <td className="mono">31/05/2025</td>
                <td className="mono">05/2025</td>
                <td className="name">Phân bổ chi phí thuê VP tháng 5</td>
                <td className="mono" style={{"textAlign":"right","color":"var(--text)"} as any}>20.000.000</td>
                <td><span className="status-badge s-posted"><span className="sdot"></span>Đã ghi sổ</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"} as any}>Nguyễn V. An</td>
              </tr>
              <tr onClick={(e: any) => { openPopup() }}>
                <td className="mono" style={{"color":"var(--purple)"} as any}>REV-2025-0008</td>
                <td><span className="type-badge type-tg">ĐẢO BÚT TOÁN</span></td>
                <td className="mono">01/05/2025</td>
                <td className="mono">05/2025</td>
                <td className="name">Auto-reverse ADJ-2025-0031 (accrual T4)</td>
                <td className="mono" style={{"textAlign":"right","color":"var(--text)"} as any}>5.000.000</td>
                <td><span className="status-badge s-posted"><span className="sdot"></span>Đã ghi sổ</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"} as any}>Hệ thống</td>
              </tr>
              <tr onClick={(e: any) => { openPopup() }}>
                <td className="mono" style={{"color":"var(--purple)"} as any}>TGA-2025-0003</td>
                <td><span className="type-badge type-tg">TĂNG/GIẢM</span></td>
                <td className="mono">31/05/2025</td>
                <td className="mono">05/2025</td>
                <td className="name">Kiểm kê quỹ tiền mặt — thiếu 500k</td>
                <td className="mono" style={{"textAlign":"right","color":"var(--text)"} as any}>500.000</td>
                <td><span className="status-badge s-pending"><span className="sdot"></span>Chờ duyệt</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"} as any}>Lê T. Mai</td>
              </tr>
              <tr onClick={(e: any) => { openPopup() }}>
                <td className="mono" style={{"color":"var(--accent2)"} as any}>ADJ-2025-0038</td>
                <td><span className="type-badge type-adj">ĐIỀU CHỈNH</span></td>
                <td className="mono">31/05/2025</td>
                <td className="mono">05/2025</td>
                <td className="name">Accrual lương CTV báo in chưa thanh toán</td>
                <td className="mono" style={{"textAlign":"right","color":"var(--text)"} as any}>18.500.000</td>
                <td><span className="status-badge s-draft"><span className="sdot"></span>Nháp</span></td>
                <td style={{"color":"var(--text3)","fontSize":"11px"} as any}>Nguyễn V. An</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      {/* BOTTOM BAR */}
      <div className="bottom-bar">
        <div className="bottom-kpi">
          <div className="bk-label">Entries T5</div>
          <div className="bk-value">7<span className="unit"> bút toán</span></div>
          <div className="bk-change" style={{"color":"var(--text3)"} as any}>3 đã ghi sổ</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Chờ duyệt</div>
          <div className="bk-value" style={{"color":"var(--yellow)"} as any}>2<span className="unit"> bút toán</span></div>
          <div className="bk-change warn">⚠ Cần xử lý</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Tổng Nợ/Có</div>
          <div className="bk-value">53.0<span className="unit"> Tr</span></div>
          <div className="bk-change up">✓ Cân bằng</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Khấu hao T5</div>
          <div className="bk-value" style={{"color":"var(--cyan)"} as any}>2.0<span className="unit"> Tr</span></div>
          <div className="bk-change" style={{"color":"var(--text3)"} as any}>1 TSCĐ</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Kỳ kế toán</div>
          <div className="bk-value" style={{"color":"var(--purple)"} as any}>05<span className="unit">/2025</span></div>
          <div className="bk-change" style={{"color":"var(--green2)"} as any}>✓ Đang mở</div>
        </div>
        <div className="bottom-status">
          <div className="live-dot"></div>
          <span className="bottom-status-text">Trực tuyến · Tháng 5/2025</span>
        </div>
        <div className="bottom-time" id="clock">--:--:--</div>
      </div>
      
      <div className="wm">PHẦN MỀM KẾ TOÁN BÁO CHÍ · TT24/2024/TT-BTC</div>
      
      {/* ══════════════════════ POPUP ══════════════════════ */}
      <div className="overlay" id="overlay" onClick={(e: any) => { handleOverlayClick(event) }}>
      <div className="popup" id="popup">
      
        {/* POPUP HEADER */}
        <div className="popup-header" style={{"position":"relative"} as any}>
          <div className="popup-title">
            Tạo bút toán điều chỉnh
            <span className="ptag">ĐIỀU CHỈNH</span>
            <span className="popup-draft">NHÁP</span>
          </div>
          <div className="popup-period">🔒 Kỳ hiện tại: 05/2025</div>
          <button className="popup-close" onClick={(e: any) => { closePopup() }} style={{"marginLeft":"10px"} as any}>✕</button>
        </div>
      
        {/* POPUP BODY */}
        <div className="popup-body">
      
          {/* SECTION 1: THÔNG TIN CHUNG */}
          <div className="psec">
            <div className="psec-label">Thông tin chung</div>
      
            {/* Entry type pills */}
            <div className="field" style={{"marginBottom":"12px"} as any}>
              <label>Loại bút toán <span className="req">*</span></label>
              <div className="type-pills" id="pills">
                <button className="type-pill active-adj" data-type="ADJUSTING" onClick={(e: any) => { setType('ADJUSTING',e.currentTarget) }}>Điều chỉnh</button>
                <button className="type-pill" data-type="CORRECTING" onClick={(e: any) => { setType('CORRECTING',e.currentTarget) }}>Đính chính</button>
                <button className="type-pill" data-type="ADJUSTMENT" onClick={(e: any) => { setType('ADJUSTMENT',e.currentTarget) }}>Tăng/Giảm</button>
                <button className="type-pill disabled" title="Tự động sinh từ Adjusting — không tạo thủ công">Đảo — tự động</button>
              </div>
              <div className="type-hint hint-adj show" id="hint-ADJUSTING">Cuối kỳ — ghi nhận DT/CP phát sinh nhưng tiền chưa thu/trả. Bắt buộc ghi <strong style={{"color":"var(--text)"} as any}>lý do</strong>. Có thể kèm bút toán đảo đầu kỳ sau.</div>
              <div className="type-hint hint-cor" id="hint-CORRECTING">Sửa bút toán đã ghi <strong style={{"color":"var(--text)"} as any}>sai</strong>. Phải chọn bút toán nguồn bị sai. Bắt buộc ghi lý do cụ thể.</div>
              <div className="type-hint hint-tg" id="hint-ADJUSTMENT">Kiểm kê, đối chiếu phát hiện <strong style={{"color":"var(--text)"} as any}>lệch thực tế vs sổ sách</strong>. Không sửa bút toán cũ.</div>
            </div>
      
            {/* Source entry (chỉ hiện khi CORRECTING) */}
            <div className="source-row" id="source-row">
              <div className="field">
                <label>Bút toán nguồn (bị sai) <span className="req">*</span></label>
                <div className="source-search">
                  <input type="text" id="source-input" placeholder="Tìm theo số bút toán, mô tả..." style={{"flex":"1"} as any} />
                  <button className="btn btn-ghost btn-sm" onClick={(e: any) => { showSourcePreview() }}>🔍 Tra cứu</button>
                </div>
                <div className="source-preview" id="source-preview">
                  <div className="source-preview-title">ADJ-2024-0100 — Chi phí in ấn tháng 12/2024</div>
                  <div className="source-preview-meta">05/01/2025 · Kỳ 12/2024 · Nợ TK 211 / Có TK 111 — 2.000.000đ · Đã ghi sổ</div>
                </div>
                <div className="hint">Chỉ cho phép chọn bút toán đã duyệt và chưa bị đính chính trước đó</div>
              </div>
            </div>
      
            {/* Dates */}
            <div className="form-row col2" style={{"marginTop":"4px"} as any}>
              <div className="field">
                <label>Ngày hạch toán <span className="req">*</span></label>
                <input type="date" defaultValue="2025-05-31" id="entry-date" />
              </div>
              <div className="field">
                <label>Kỳ kế toán <span className="req">*</span></label>
                <div style={{"display":"flex","gap":"8px","alignItems":"center"} as any}>
                  <input type="month" value="2025-05" id="period-input" style={{"flex":"1"} as any} onInput={(e: any) => { checkPeriod(e.currentTarget) }} />
                  <span className="period-warn" id="period-warn">⚠ Bổ sung sau khóa sổ</span>
                </div>
                <div className="hint" id="period-hint">Mặc định = kỳ hiện tại. Thay đổi nếu bổ sung sau khóa sổ</div>
              </div>
            </div>
      
            {/* Description */}
            <div className="form-row" style={{"marginTop":"12px"} as any}>
              <div className="field">
                <label>Mô tả bút toán <span className="req">*</span></label>
                <input type="text" placeholder="VD: Accrual nhuận bút CTV tháng 5/2025, trả ngày 15/6" />
              </div>
            </div>
      
            {/* Reason */}
            <div className="form-row" style={{"marginTop":"12px"} as any}>
              <div className="field">
                <label>Lý do / Căn cứ <span className="req">*</span> <span style={{"fontSize":"10px","fontWeight":"400","color":"var(--text3)"} as any}>(bắt buộc với mọi bút toán không phải gốc)</span></label>
                <textarea placeholder="Ghi rõ: phát hiện khi nào, căn cứ tài liệu nào, ai yêu cầu..."></textarea>
              </div>
            </div>
      
            {/* Auto reverse (chỉ hiện khi ADJUSTING) */}
            <div className="auto-rev-box" id="auto-rev-box">
              <label className="checkbox-row">
                <input type="checkbox" id="auto-rev-chk" onChange={(e: any) => { toggleRevDate() }} />
                <span className="checkbox-label">Tự động tạo bút toán đảo (Reversing) vào ngày 01 tháng sau</span>
              </label>
              <div className="rev-date-row" id="rev-date-row">
                <div className="field" style={{"minWidth":"160px"} as any}>
                  <label>Ngày thực hiện đảo</label>
                  <input type="date" defaultValue="2025-06-01" />
                </div>
                <div className="rev-info">Hệ thống sẽ tự tạo bút toán đảo — đảo ngược toàn bộ dòng Nợ/Có</div>
              </div>
            </div>
          </div>
      
          {/* SECTION 2: DÒNG BÚT TOÁN */}
          <div className="psec">
            <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","marginBottom":"12px"} as any}>
              <div className="psec-label" style={{"marginBottom":"0"} as any}>Dòng bút toán</div>
              <span className="balance-badge bal-ok" id="bal-badge">✓ Cân bằng</span>
            </div>
            <div className="jtbl-wrap">
              <table className="jtbl">
                <thead>
                  <tr>
                    <th style={{"width":"26px"} as any}>#</th>
                    <th style={{"width":"90px"} as any}>Tài khoản <span style={{"color":"var(--red2)"} as any}>*</span></th>
                    <th>Diễn giải dòng</th>
                    <th className="r" style={{"width":"120px"} as any}><span style={{"color":"var(--accent2)"} as any}>Nợ</span></th>
                    <th className="r" style={{"width":"120px"} as any}><span style={{"color":"var(--green2)"} as any}>Có</span></th>
                    <th style={{"width":"30px"} as any}></th>
                  </tr>
                </thead>
                <tbody id="jtbl-body">
                  <tr className="dr-row">
                    <td className="row-num">1</td>
                    <td><input type="text" defaultValue="642" style={{"fontFamily":"var(--mono)"} as any} /></td>
                    <td><input type="text" defaultValue="Chi phí nhuận bút CTV tháng 5" placeholder="Diễn giải..." /></td>
                    <td><input className="amount" type="text" defaultValue="5.000.000" /></td>
                    <td><input className="amount" type="text" defaultValue="" placeholder="—" /></td>
                    <td><button className="del-btn" onClick={(e: any) => { delRow(e.currentTarget) }}>✕</button></td>
                  </tr>
                  <tr className="cr-row">
                    <td className="row-num">2</td>
                    <td><input type="text" defaultValue="335" style={{"fontFamily":"var(--mono)"} as any} /></td>
                    <td><input type="text" defaultValue="Phải trả nhuận bút CTV" placeholder="Diễn giải..." /></td>
                    <td><input className="amount" type="text" defaultValue="" placeholder="—" /></td>
                    <td><input className="amount" type="text" defaultValue="5.000.000" /></td>
                    <td><button className="del-btn" onClick={(e: any) => { delRow(e.currentTarget) }}>✕</button></td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} style={{"textAlign":"right","color":"var(--text3)","fontSize":"11px"} as any}>Tổng cộng</td>
                    <td className="r" style={{"color":"var(--accent2)"} as any} id="total-d">5.000.000</td>
                    <td className="r" style={{"color":"var(--green2)"} as any} id="total-c">5.000.000</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <button className="add-line" onClick={(e: any) => { addRow() }}>＋ Thêm dòng</button>
          </div>
      
          {/* SECTION 3: LUỒNG PHÊ DUYỆT */}
          <div className="psec">
            <div className="psec-label">Luồng phê duyệt</div>
            <div style={{"fontSize":"11px","color":"var(--text3)","marginBottom":"10px"} as any}>Bút toán điều chỉnh vẫn qua đầy đủ workflow ký duyệt — chữ ký số RSA-PSS gắn tại mỗi bước</div>
            <div className="approval-chain">
              <div className="ap-step done">✓ Kế toán viên</div>
              <div className="ap-arrow">›</div>
              <div className="ap-step current">⏳ Kế toán trưởng</div>
              <div className="ap-arrow">›</div>
              <div className="ap-step">Kế toán phó</div>
              <div className="ap-arrow">›</div>
              <div className="ap-step">Giám đốc</div>
            </div>
            <div className="ap-note">Bút toán chỉ được <strong style={{"color":"var(--text)"} as any}>ghi sổ</strong> sau khi phê duyệt cấp cuối. Bút toán thực sự chỉ được ghi vào CSDL tại thời điểm đó.</div>
          </div>
      
        </div>{/* /popup-body */}
      
        {/* POPUP FOOTER */}
        <div className="popup-footer">
          <div className="footer-left">
            <button className="btn btn-ghost btn-sm">💾 Lưu nháp</button>
            <button className="btn btn-ghost btn-sm">👁 Xem trước</button>
          </div>
          <div className="footer-right">
            <button className="btn btn-danger btn-sm" onClick={(e: any) => { closePopup() }}>✕ Hủy</button>
            <button className="btn btn-purple btn-sm">✍ Trình ký ↗</button>
          </div>
        </div>
      
      </div>{/* /popup */}
      </div>{/* /overlay */}
      
      
      
    <PhieuThuPopup isOpen={isPhieuThuOpen} onClose={() => setIsPhieuThuOpen(false)} />
      <PhieuChiPopup isOpen={isPhieuChiOpen} onClose={() => setIsPhieuChiOpen(false)} />
    </>
  );
}
