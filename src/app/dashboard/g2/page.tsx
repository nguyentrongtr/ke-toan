"use client";
import PhieuThuPopup from "../../components/PhieuThuPopup";
import PhieuChiPopup from "../../components/PhieuChiPopup";
/* eslint-disable no-undef */


import { useState, useEffect } from "react";
import "./page.css";

declare let tick: any;

export default function DashboardG2Page() {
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
      scriptEl.textContent = "// Clock\n  function tick() {\n    const now = new Date();\n    document.getElementById('clock').textContent =\n      now.toLocaleTimeString('vi-VN', {hour:'2-digit',minute:'2-digit',second:'2-digit'});\n  }\n  tick(); setInterval(tick, 1000);\n\n  // Chart tab toggle\n  document.querySelectorAll('.chart-tab').forEach(tab => {\n    tab.addEventListener('click', function() {\n      this.closest('.card').querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });\n\n  // Nav dropdown items click\n  document.querySelectorAll('.nav-dropdown-item').forEach(item => {\n    item.addEventListener('click', () => {\n      // placeholder navigation\n    });\n  });\n\n  // Animate progress bars on load\n  window.addEventListener('load', () => {\n    document.querySelectorAll('.prog-fill').forEach(bar => {\n      const target = bar.style.width;\n      bar.style.width = '0';\n      setTimeout(() => { bar.style.width = target; }, 100);\n    });\n  });";
      document.body.appendChild(scriptEl);
      return () => {
        document.body.removeChild(scriptEl);
      };
    }, []);
  
  return (
    <>
      
      
      {/* ─────────────────── TOP NAV ─────────────────── */}
      <nav className="nav">
        <a className="nav-logo" href="#">
          <div className="nav-logo-icon">KT</div>
          <div>
            <div className="nav-logo-text">Kế toán Báo chí</div>
            <div className="nav-logo-sub">TT24/2024/TT-BTC</div>
          </div>
        </a>
        <div className="nav-sep"></div>
      
        <button className="nav-item active" onClick={navigateToDashboard}>⊞ Dashboard</button>
      
        <div className="nav-dropdown">
          <button className="nav-item">🗂 Quản trị ▾</button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Tham số hệ thống</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Tháng hoạt động</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Hệ thống tài khoản</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Quản lý người dùng</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Phân quyền</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Danh mục NCC / KH / NV</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Khai báo tỉ giá</div>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item">📒 Kế toán TH ▾</button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--purple)"} as any}></span>Phiếu hạch toán</div>
            <a href="/but-toan-cuoi-ky" className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--purple)"} as any}></span>Bút toán cuối kỳ</a>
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
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--green)"} as any}></span>Tạm ứng</div>
            <a href="/so-quy-tien-mat" className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--green)"} as any}></span>Sổ quỹ</a>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item">🛒 Mua / Bán ▾</button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Phiếu mua hàng</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Hóa đơn bán hàng</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Công nợ phải trả</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Công nợ phải thu</div>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item">📦 Kho / TSCĐ ▾</button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--cyan)"} as any}></span>Phiếu nhập / xuất kho</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--cyan)"} as any}></span>Tồn kho hiện tại</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--cyan)"} as any}></span>Danh mục TSCĐ</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--cyan)"} as any}></span>Tính khấu hao</div>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item">🗞 Báo chí ▾</button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--yellow)"} as any}></span>Phát hành báo</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--yellow)"} as any}></span>Doanh thu quảng cáo</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--yellow)"} as any}></span>Quỹ công đoàn</div>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item">📊 Báo cáo ▾</button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>BCTC — B01/B02</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>Thuế GTGT</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>Phân tích chi phí</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>Phân tích lãi lỗ</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>Dashboard KPI</div>
          </div>
        </div>
      
        <button className="nav-item">⚙ Tiện ích <span className="badge">3</span></button>
      
        <div className="nav-right">
          <div className="nav-period">📅 Tháng 5/2025 ▾</div>
          <div className="nav-btn">🔔 <div className="notif-dot"></div></div>
          <div className="nav-btn">🔍</div>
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
      
      {/* ─────────────────── SCROLLABLE CONTENT ─────────────────── */}
      <div className="content">
      
        {/* Page Header */}
        <div className="page-header">
          <div>
            <div className="page-title">
              Dashboard Tổng Quan
              <span className="tag">G2</span>
            </div>
            <div className="page-sub">Dữ liệu tháng 5/2025 · Cập nhật lúc 14:23 · TT24/2024/TT-BTC</div>
          </div>
          <div className="page-actions">
            <button className="btn btn-ghost">⬇ Xuất Excel</button>
            <button className="btn btn-ghost">🖨 In báo cáo</button>
            <button className="btn btn-primary">↻ Làm mới</button>
          </div>
        </div>
      
        {/* ── ROW 1: 4 KPI lớn ── */}
        <div className="grid-4">
          {/* Doanh thu */}
          <div className="card" style={{"borderTop":"2px solid var(--accent)"} as any}>
            <div className="card-label"><span className="icon">📈</span>Tổng Doanh Thu</div>
            <div className="card-value">629.5<span className="unit">Tr</span></div>
            <div className="card-meta">
              <span className="up">▲ 4.2%</span> so tháng trước
            </div>
            <div className="prog-wrap">
              <div className="prog-bar"><div className="prog-fill green" style={{"width":"95%"} as any}></div></div>
              <div className="prog-label"><span>KH: 660Tr</span><span className="up">95.4%</span></div>
            </div>
            <div style={{"marginTop":"10px"} as any}>
              <div className="mini-bars">
                <div className="mini-bar" style={{"height":"55%"} as any}></div>
                <div className="mini-bar" style={{"height":"62%"} as any}></div>
                <div className="mini-bar" style={{"height":"48%"} as any}></div>
                <div className="mini-bar" style={{"height":"72%"} as any}></div>
                <div className="mini-bar active" style={{"height":"95%"} as any}></div>
              </div>
            </div>
          </div>
      
          {/* Chi phí */}
          <div className="card" style={{"borderTop":"2px solid var(--orange)"} as any}>
            <div className="card-label"><span className="icon">📉</span>Tổng Chi Phí</div>
            <div className="card-value">483.0<span className="unit">Tr</span></div>
            <div className="card-meta">
              <span className="down">▲ 2.1%</span> tăng vs tháng trước
            </div>
            <div className="prog-wrap">
              <div className="prog-bar"><div className="prog-fill red" style={{"width":"82%"} as any}></div></div>
              <div className="prog-label"><span>Hạn mức: 590Tr</span><span className="warn">81.9%</span></div>
            </div>
            <div style={{"marginTop":"10px"} as any}>
              <div className="mini-bars">
                <div className="mini-bar" style={{"height":"60%","background":"rgba(249,115,22,0.4)"} as any}></div>
                <div className="mini-bar" style={{"height":"55%","background":"rgba(249,115,22,0.4)"} as any}></div>
                <div className="mini-bar" style={{"height":"70%","background":"rgba(249,115,22,0.4)"} as any}></div>
                <div className="mini-bar" style={{"height":"75%","background":"rgba(249,115,22,0.4)"} as any}></div>
                <div className="mini-bar" style={{"height":"82%","background":"var(--orange)"} as any}></div>
              </div>
            </div>
          </div>
      
          {/* Chênh lệch */}
          <div className="card" style={{"borderTop":"2px solid var(--green)"} as any}>
            <div className="card-label"><span className="icon">⚖</span>Chênh Lệch DT–CP</div>
            <div className="card-value" style={{"color":"var(--green2)"} as any}>+146.5<span className="unit">Tr</span></div>
            <div className="card-meta">
              <span className="up">▲ 12.4%</span> so tháng trước
            </div>
            <div className="prog-wrap">
              <div className="prog-bar"><div className="prog-fill green" style={{"width":"73%"} as any}></div></div>
              <div className="prog-label"><span>Mục tiêu: 200Tr</span><span>73.3%</span></div>
            </div>
            <div style={{"marginTop":"10px"} as any}>
              <div className="mini-bars">
                <div className="mini-bar" style={{"height":"40%","background":"rgba(16,185,129,0.3)"} as any}></div>
                <div className="mini-bar" style={{"height":"55%","background":"rgba(16,185,129,0.3)"} as any}></div>
                <div className="mini-bar" style={{"height":"45%","background":"rgba(16,185,129,0.3)"} as any}></div>
                <div className="mini-bar" style={{"height":"60%","background":"rgba(16,185,129,0.3)"} as any}></div>
                <div className="mini-bar" style={{"height":"73%","background":"var(--green)"} as any}></div>
              </div>
            </div>
          </div>
      
          {/* Tiền tồn */}
          <div className="card" style={{"borderTop":"2px solid var(--cyan)"} as any}>
            <div className="card-label"><span className="icon">🏦</span>Tiền Tồn Quỹ</div>
            <div className="card-value">411.2<span className="unit">Tr</span></div>
            <div className="card-meta">
              TM: 56.3Tr  |  NH: 354.9Tr
            </div>
            <div style={{"marginTop":"14px","display":"flex","gap":"6px","alignItems":"center"} as any}>
              <div style={{"flex":"56.3","height":"6px","background":"var(--accent)","borderRadius":"3px 0 0 3px"} as any}></div>
              <div style={{"flex":"354.9","height":"6px","background":"var(--cyan)","borderRadius":"0 3px 3px 0"} as any}></div>
            </div>
            <div style={{"display":"flex","justifyContent":"space-between","marginTop":"4px","fontSize":"10px","color":"var(--text3)"} as any}>
              <span>● TM 13.7%</span><span>● NH 86.3%</span>
            </div>
            <div style={{"marginTop":"8px","fontSize":"11px","color":"var(--text3)"} as any}>Tỉ giá USD/VND: <span style={{"color":"var(--text2)","fontFamily":"var(--mono)"} as any}>25,840</span></div>
          </div>
        </div>
      
        {/* ── ROW 2: Charts + Alert ── */}
        <div className="grid-3-2">
          {/* Bar chart KH vs TH */}
          <div className="card">
            <div className="chart-title">
              So Sánh Doanh Thu — KH vs TH (6 tháng đầu năm 2025)
              <div className="tabs">
                <button className="chart-tab active">Tháng</button>
                <button className="chart-tab">Quý</button>
                <button className="chart-tab">Năm</button>
              </div>
            </div>
            {/* SVG bar chart */}
            <svg viewBox="0 0 580 110" xmlns="http://www.w3.org/2000/svg" style={{"width":"100%","height":"110px"} as any}>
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
            <div className="chart-legend">
              <div className="legend-item"><div className="legend-dot" style={{"background":"rgba(59,130,246,0.3)","border":"1px solid var(--accent)"} as any}></div>Kế hoạch</div>
              <div className="legend-item"><div className="legend-dot" style={{"background":"var(--accent)"} as any}></div>Thực hiện</div>
              <div className="legend-item"><div className="legend-dot" style={{"background":"var(--green)"} as any}></div>Vượt KH</div>
              <div className="legend-item"><div className="legend-dot" style={{"background":"rgba(59,130,246,0.2)","border":"1px dashed var(--accent)"} as any}></div>Dự kiến</div>
            </div>
          </div>
      
          {/* Alert & Cảnh báo */}
          <div className="card">
            <div className="section-hdr" style={{"marginBottom":"10px"} as any}>
              <h3>Cảnh Báo & Thông Báo</h3>
              <a>Tất cả →</a>
            </div>
            <div className="alert-list">
              <div className="alert-item red">
                <span className="alert-icon">🔴</span>
                <div className="alert-text">
                  <strong>NCC Nhà in Tiến Bộ</strong> — Công nợ phải trả quá hạn <strong style={{"color":"var(--red2)"} as any}>42.1 Tr</strong>, đã 35 ngày
                </div>
                <div className="alert-time">08:14</div>
              </div>
              <div className="alert-item yellow">
                <span className="alert-icon">🟡</span>
                <div className="alert-text">
                  <strong>Phiếu chi PC-0312</strong> — Chờ duyệt cấp 2, đã 2 ngày. Người ký: GĐ Lê Quốc Minh
                </div>
                <div className="alert-time">hôm qua</div>
              </div>
              <div className="alert-item yellow">
                <span className="alert-icon">🟡</span>
                <div className="alert-text">
                  <strong>Tháng 5/2025</strong> — Chi phí in ấn vượt hạn mức <strong style={{"color":"var(--yellow)"} as any}>+9.9Tr</strong> (104.9% KH)
                </div>
                <div className="alert-time">hôm qua</div>
              </div>
              <div className="alert-item blue">
                <span className="alert-icon">🔵</span>
                <div className="alert-text">
                  <strong>Import sao kê NH</strong> — 28 giao dịch chưa đối chiếu từ MB Bank ngày 31/05
                </div>
                <div className="alert-time">09:00</div>
              </div>
              <div className="alert-item green">
                <span className="alert-icon">🟢</span>
                <div className="alert-text">
                  <strong>DT Quảng cáo T5</strong> — Vượt kế hoạch <strong style={{"color":"var(--green2)"} as any}>+15Tr</strong> (106%) — Xuất sắc
                </div>
                <div className="alert-time">07:30</div>
              </div>
              <div className="alert-item blue">
                <span className="alert-icon">🔵</span>
                <div className="alert-text">
                  <strong>3 TSCĐ</strong> — Đến kỳ tính khấu hao tháng 5, chưa xử lý
                </div>
                <div className="alert-time">06:00</div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ── ROW 3: KPI bảng + Doanh thu ấn phẩm ── */}
        <div className="grid-2">
          {/* KPI Table */}
          <div className="card">
            <div className="section-hdr">
              <h3>Chi Tiết KPI Tháng 5/2025</h3>
              <a>Xem full →</a>
            </div>
            <table className="kpi-table">
              <thead>
                <tr>
                  <th>Chỉ tiêu</th>
                  <th>Kế hoạch</th>
                  <th>Thực hiện</th>
                  <th>%</th>
                  <th>Cùng kỳ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="name">DT Quảng cáo báo giấy</td>
                  <td>250,000,000</td>
                  <td>265,000,000</td>
                  <td><span className="badge-pct green">106.0%</span></td>
                  <td>+8.2%</td>
                </tr>
                <tr>
                  <td className="name">DT Phát hành báo ND</td>
                  <td>300,000,000</td>
                  <td>288,750,000</td>
                  <td><span className="badge-pct yellow">96.3%</span></td>
                  <td>−1.5%</td>
                </tr>
                <tr>
                  <td className="name">DT Dịch vụ khác</td>
                  <td>110,000,000</td>
                  <td>75,750,000</td>
                  <td><span className="badge-pct red">68.9%</span></td>
                  <td>−12.1%</td>
                </tr>
                <tr>
                  <td className="name">CP In ấn sản xuất</td>
                  <td>200,000,000</td>
                  <td>209,820,000</td>
                  <td><span className="badge-pct red">104.9%</span></td>
                  <td>+5.4%</td>
                </tr>
                <tr>
                  <td className="name">CP Lương & BHXH</td>
                  <td>180,000,000</td>
                  <td>178,400,000</td>
                  <td><span className="badge-pct green">99.1%</span></td>
                  <td>+2.0%</td>
                </tr>
                <tr>
                  <td className="name">CP Quản lý chung</td>
                  <td>95,000,000</td>
                  <td>94,780,000</td>
                  <td><span className="badge-pct green">99.8%</span></td>
                  <td>−0.5%</td>
                </tr>
                <tr>
                  <td className="name">Số kỳ phát hành Báo ND</td>
                  <td>26 kỳ</td>
                  <td>26 kỳ</td>
                  <td><span className="badge-pct green">100.0%</span></td>
                  <td>—</td>
                </tr>
              </tbody>
            </table>
          </div>
      
          {/* Doanh thu theo ấn phẩm */}
          <div className="card">
            <div className="section-hdr">
              <h3>Cơ Cấu Doanh Thu Theo Ấn Phẩm</h3>
              <a>Chi tiết →</a>
            </div>
            <div style={{"marginBottom":"14px"} as any}>
              {/* Donut chart */}
              <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" style={{"width":"180px","height":"180px","display":"block","margin":"0 auto"} as any}>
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
            <div style={{"display":"flex","flexDirection":"column","gap":"8px"} as any}>
              <div style={{"display":"flex","alignItems":"center","gap":"8px"} as any}>
                <div style={{"width":"10px","height":"10px","borderRadius":"2px","background":"var(--accent)","flexShrink":"0"} as any}></div>
                <div style={{"flex":"1","fontSize":"12px","color":"var(--text2)"} as any}>Phát hành Báo Nhân Dân</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"12px","color":"var(--text)"} as any}>288.8Tr</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"11px","color":"var(--text3)"} as any}>45.9%</div>
              </div>
              <div style={{"display":"flex","alignItems":"center","gap":"8px"} as any}>
                <div style={{"width":"10px","height":"10px","borderRadius":"2px","background":"var(--purple)","flexShrink":"0"} as any}></div>
                <div style={{"flex":"1","fontSize":"12px","color":"var(--text2)"} as any}>Quảng cáo (giấy + online)</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"12px","color":"var(--text)"} as any}>265.0Tr</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"11px","color":"var(--text3)"} as any}>42.1%</div>
              </div>
              <div style={{"display":"flex","alignItems":"center","gap":"8px"} as any}>
                <div style={{"width":"10px","height":"10px","borderRadius":"2px","background":"var(--cyan)","flexShrink":"0"} as any}></div>
                <div style={{"flex":"1","fontSize":"12px","color":"var(--text2)"} as any}>Dịch vụ khác</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"12px","color":"var(--text)"} as any}>75.7Tr</div>
                <div style={{"fontFamily":"var(--mono)","fontSize":"11px","color":"var(--text3)"} as any}>12.0%</div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ── ROW 4: Tình trạng module + Công nợ + Tài sản ── */}
        <div className="grid-3">
          {/* Trạng thái module */}
          <div className="card">
            <div className="section-hdr">
              <h3>Trạng Thái Module</h3>
              <span style={{"fontSize":"10px","color":"var(--text3)"} as any}>Tháng 5/2025</span>
            </div>
            <div className="mod-grid">
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot green"></div><span>Đã xử lý</span></div>
                <div className="mod-name">Kế toán TH</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"} as any}>47 bút toán</div>
              </div>
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot yellow"></div><span>Chờ duyệt</span></div>
                <div className="mod-name">Vốn bằng tiền</div>
                <div style={{"fontSize":"10px","color":"var(--yellow)","fontFamily":"var(--mono)"} as any}>3 phiếu</div>
              </div>
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot green"></div><span>Hoàn thành</span></div>
                <div className="mod-name">Tiền lương</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"} as any}>T5 đã chi</div>
              </div>
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot green"></div><span>Cập nhật</span></div>
                <div className="mod-name">Hàng tồn kho</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"} as any}>12 phiếu</div>
              </div>
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot red"></div><span>Chưa xử lý</span></div>
                <div className="mod-name">TSCĐ — KH</div>
                <div style={{"fontSize":"10px","color":"var(--red2)","fontFamily":"var(--mono)"} as any}>3 tài sản</div>
              </div>
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot yellow"></div><span>Chờ đối chiếu</span></div>
                <div className="mod-name">Ngân hàng</div>
                <div style={{"fontSize":"10px","color":"var(--yellow)","fontFamily":"var(--mono)"} as any}>28 GD</div>
              </div>
            </div>
            <div style={{"marginTop":"12px","paddingTop":"10px","borderTop":"1px solid var(--border)","display":"flex","gap":"16px"} as any}>
              <div style={{"textAlign":"center"} as any}>
                <div style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--green2)"} as any}>47</div>
                <div style={{"fontSize":"9px","color":"var(--text3)"} as any}>CT hôm nay</div>
              </div>
              <div style={{"textAlign":"center"} as any}>
                <div style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--yellow)"} as any}>3</div>
                <div style={{"fontSize":"9px","color":"var(--text3)"} as any}>Chờ duyệt</div>
              </div>
              <div style={{"textAlign":"center"} as any}>
                <div style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--text2)"} as any}>5</div>
                <div style={{"fontSize":"9px","color":"var(--text3)"} as any}>User online</div>
              </div>
              <div style={{"textAlign":"center"} as any}>
                <div style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--accent2)"} as any}>28</div>
                <div style={{"fontSize":"9px","color":"var(--text3)"} as any}>NH chờ</div>
              </div>
            </div>
          </div>
      
          {/* Công nợ */}
          <div className="card">
            <div className="section-hdr">
              <h3>Tổng Hợp Công Nợ</h3>
              <a>Xem chi tiết →</a>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"12px"} as any}>
              <div>
                <div style={{"display":"flex","justifyContent":"space-between","marginBottom":"6px"} as any}>
                  <span style={{"fontSize":"12px","color":"var(--text2)"} as any}>📥 Phải Thu (KH)</span>
                  <span style={{"fontFamily":"var(--mono)","fontSize":"13px","fontWeight":"700","color":"var(--text)"} as any}>89.4<span style={{"fontSize":"10px","color":"var(--text3)"} as any}> Tr</span></span>
                </div>
                <div className="prog-bar"><div className="prog-fill" style={{"width":"60%","background":"linear-gradient(90deg,var(--accent),var(--purple))"} as any}></div></div>
                <div style={{"display":"flex","justifyContent":"space-between","fontSize":"10px","color":"var(--text3)","marginTop":"3px"} as any}>
                  <span>5 khách hàng</span><span className="warn">12 HĐ quá hạn</span>
                </div>
              </div>
              <div>
                <div style={{"display":"flex","justifyContent":"space-between","marginBottom":"6px"} as any}>
                  <span style={{"fontSize":"12px","color":"var(--text2)"} as any}>📤 Phải Trả (NCC)</span>
                  <span style={{"fontFamily":"var(--mono)","fontSize":"13px","fontWeight":"700","color":"var(--text)"} as any}>25.1<span style={{"fontSize":"10px","color":"var(--text3)"} as any}> Tr</span></span>
                </div>
                <div className="prog-bar"><div className="prog-fill red" style={{"width":"25%"} as any}></div></div>
                <div style={{"display":"flex","justifyContent":"space-between","fontSize":"10px","color":"var(--text3)","marginTop":"3px"} as any}>
                  <span>3 nhà cung cấp</span><span className="down">1 NCC quá hạn</span>
                </div>
              </div>
              <div>
                <div style={{"display":"flex","justifyContent":"space-between","marginBottom":"6px"} as any}>
                  <span style={{"fontSize":"12px","color":"var(--text2)"} as any}>🔄 Tạm Ứng NV chưa QT</span>
                  <span style={{"fontFamily":"var(--mono)","fontSize":"13px","fontWeight":"700","color":"var(--yellow)"} as any}>4.3<span style={{"fontSize":"10px","color":"var(--text3)"} as any}> Tr</span></span>
                </div>
                <div className="prog-bar"><div className="prog-fill yellow" style={{"width":"43%"} as any}></div></div>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginTop":"3px"} as any}>2 nhân viên — NV002, NV004</div>
              </div>
              <div style={{"paddingTop":"10px","borderTop":"1px solid var(--border)","display":"flex","justifyContent":"space-between","alignItems":"center"} as any}>
                <div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>Số dư thuần</div>
                  <div style={{"fontSize":"16px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--green2)"} as any}>+64.3 Tr</div>
                </div>
                <div style={{"textAlign":"right"} as any}>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>Hóa đơn GTGT T5</div>
                  <div style={{"fontSize":"16px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--accent2)"} as any}>143 HĐ</div>
                </div>
              </div>
            </div>
          </div>
      
          {/* Tài sản + TSCĐ */}
          <div className="card">
            <div className="section-hdr">
              <h3>Tổng Quan Tài Sản</h3>
              <a>TSCĐ →</a>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"10px"} as any}>
              <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","padding":"9px 10px","background":"var(--bg3)","borderRadius":"7px"} as any}>
                <div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>TSCĐ Hữu hình</div>
                  <div style={{"fontSize":"15px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--text)"} as any}>3.57 Tỷ</div>
                </div>
                <div style={{"textAlign":"right"} as any}>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>KH lũy kế</div>
                  <div style={{"fontSize":"13px","fontWeight":"700","fontFamily":"var(--mono)","color":"var(--orange)"} as any}>1.81 Tỷ</div>
                </div>
              </div>
              <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","padding":"9px 10px","background":"var(--bg3)","borderRadius":"7px"} as any}>
                <div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>CCDC / Vật rẻ tiền</div>
                  <div style={{"fontSize":"15px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--text)"} as any}>124.5 Tr</div>
                </div>
                <div style={{"textAlign":"right"} as any}>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>Tổng TSCĐ</div>
                  <div style={{"fontSize":"13px","fontWeight":"700","fontFamily":"var(--mono)","color":"var(--text2)"} as any}>48 TS</div>
                </div>
              </div>
              <div style={{"display":"flex","alignItems":"center","justifyContent":"space-between","padding":"9px 10px","background":"var(--bg3)","borderRadius":"7px"} as any}>
                <div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>Hàng tồn kho</div>
                  <div style={{"fontSize":"15px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--text)"} as any}>87.3 Tr</div>
                </div>
                <div style={{"textAlign":"right"} as any}>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>Nhập kho T5</div>
                  <div style={{"fontSize":"13px","fontWeight":"700","fontFamily":"var(--mono)","color":"var(--green2)"} as any}>12 phiếu</div>
                </div>
              </div>
              <div style={{"padding":"9px 10px","background":"linear-gradient(135deg,rgba(59,130,246,0.1),rgba(139,92,246,0.08))","border":"1px solid rgba(59,130,246,0.2)","borderRadius":"7px"} as any}>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginBottom":"4px"} as any}>Tổng Tài Sản (B01 — mục A)</div>
                <div style={{"fontSize":"20px","fontWeight":"800","fontFamily":"var(--mono)","color":"var(--accent2)"} as any}>4.08 Tỷ</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","marginTop":"2px"} as any}>Nguồn vốn: 4.08 Tỷ ✓ Cân bằng</div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ── ROW 5: Trend chi phí 12 tháng ── */}
        <div className="card" style={{"marginBottom":"0"} as any}>
          <div className="chart-title">
            Xu Hướng Doanh Thu & Chi Phí — 12 Tháng Cuộn
            <div className="tabs">
              <button className="chart-tab active">DT & CP</button>
              <button className="chart-tab">Lãi gộp</button>
              <button className="chart-tab">Cùng kỳ</button>
            </div>
          </div>
          <svg viewBox="0 0 900 90" xmlns="http://www.w3.org/2000/svg" style={{"width":"100%","height":"90px"} as any}>
            {/* grid */}
            <line x1="0" y1="0" x2="900" y2="0" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
            <line x1="0" y1="30" x2="900" y2="30" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
            <line x1="0" y1="60" x2="900" y2="60" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      
            {/* Area DT */}
            <defs>
              <linearGradient id="gradDT" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{"stopColor":"#3b82f6","stopOpacity":"0.3"} as any}/>
                <stop offset="100%" style={{"stopColor":"#3b82f6","stopOpacity":"0.02"} as any}/>
              </linearGradient>
              <linearGradient id="gradCP" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{"stopColor":"#f97316","stopOpacity":"0.2"} as any}/>
                <stop offset="100%" style={{"stopColor":"#f97316","stopOpacity":"0.02"} as any}/>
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
          <div className="chart-legend">
            <div className="legend-item"><div className="legend-dot" style={{"background":"var(--accent)"} as any}></div>Doanh thu</div>
            <div className="legend-item"><div className="legend-dot" style={{"background":"var(--orange)","opacity":"0.7"} as any}></div>Chi phí</div>
            <div style={{"marginLeft":"auto","fontSize":"10px","color":"var(--text3)","fontStyle":"italic"} as any}>* T6/2025 — Dự báo</div>
          </div>
        </div>
      
      </div>
      {/* end .content */}
      
      {/* ─────────────────── BOTTOM BAR ─────────────────── */}
      <div className="bottom-bar">
        <div className="bottom-kpi">
          <div className="bk-label">Doanh Thu T5</div>
          <div className="bk-value">629.5<span className="unit"> Tr</span></div>
          <div className="bk-change up">▲ 4.2% so T4</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Chi Phí T5</div>
          <div className="bk-value">483.0<span className="unit"> Tr</span></div>
          <div className="bk-change" style={{"color":"var(--yellow)"} as any}>▲ 2.1% vs kỳ trước</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Chênh Lệch</div>
          <div className="bk-value" style={{"color":"var(--green2)"} as any}>+146.5<span className="unit"> Tr</span></div>
          <div className="bk-change up">▲ 12.4%</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Tiền Tồn Quỹ</div>
          <div className="bk-value" style={{"color":"var(--cyan)"} as any}>411.2<span className="unit"> Tr</span></div>
          <div className="bk-change" style={{"color":"var(--text3)"} as any}>TM: 56.3 | NH: 354.9</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Phải Thu</div>
          <div className="bk-value" style={{"color":"var(--accent2)"} as any}>89.4<span className="unit"> Tr</span></div>
          <div className="bk-change" style={{"color":"var(--yellow)"} as any}>12 HĐ quá hạn</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Phải Trả</div>
          <div className="bk-value" style={{"color":"var(--orange)"} as any}>25.1<span className="unit"> Tr</span></div>
          <div className="bk-change down">1 NCC quá hạn</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Tổng Tài Sản</div>
          <div className="bk-value">4.08<span className="unit"> Tỷ</span></div>
          <div className="bk-change up">✓ Cân bằng</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">KH DT Năm</div>
          <div className="bk-value" style={{"color":"var(--purple)"} as any}>78.2<span className="unit">%</span></div>
          <div className="bk-change" style={{"color":"var(--text3)"} as any}>Lũy kế: 3.13/4.0 Tỷ</div>
        </div>
      
        <div className="bottom-status">
          <div className="live-dot"></div>
          <span className="bottom-status-text">Live · Tháng 5/2025</span>
        </div>
        <div className="bottom-time" id="clock">--:--:--</div>
      </div>
      
      <div className="wm">PHẦN MỀM KẾ TOÁN BÁO CHÍ · TT24/2024/TT-BTC</div>
      
      
      
    <PhieuThuPopup isOpen={isPhieuThuOpen} onClose={() => setIsPhieuThuOpen(false)} />
      <PhieuChiPopup isOpen={isPhieuChiOpen} onClose={() => setIsPhieuChiOpen(false)} />
    </>
  );
}
