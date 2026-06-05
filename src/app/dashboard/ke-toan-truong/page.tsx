"use client";
import PhieuThuPopup from "../../components/PhieuThuPopup";
import PhieuChiPopup from "../../components/PhieuChiPopup";
/* eslint-disable no-undef */


import { useState, useEffect } from "react";
import "./page.css";

declare let tick: any;
declare let refreshDash: any;

export default function DashboardKeToanTruongPage() {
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
      scriptEl.textContent = "function tick() {\n    const now = new Date();\n    document.getElementById('clock').textContent =\n      now.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});\n    document.getElementById('last-update').textContent =\n      now.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});\n  }\n  tick(); setInterval(tick, 1000);\n\n  document.querySelectorAll('.chart-tab').forEach(tab => {\n    tab.addEventListener('click', function() {\n      this.closest('.card').querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });\n\n  window.addEventListener('load', () => {\n    document.querySelectorAll('.prog-fill').forEach(bar => {\n      const target = bar.style.width;\n      bar.style.width = '0';\n      setTimeout(() => { bar.style.width = target; }, 150);\n    });\n  });\n\n  function refreshDash() {\n    const btn = event.target;\n    btn.textContent = '↻ Đang tải...';\n    btn.disabled = true;\n    setTimeout(() => { btn.textContent = '↻ Làm mới'; btn.disabled = false; }, 800);\n  }";
      document.body.appendChild(scriptEl);
      return () => {
        document.body.removeChild(scriptEl);
      };
    }, []);
  
  return (
    <>
      
      
      {/* ── TOP NAV ── */}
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
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Tháng hoạt động & Khóa sổ</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Hệ thống tài khoản</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Quản lý người dùng</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Phân quyền chức năng</div>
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
            <a href="/so-quy-tien-mat?open=phieu-thu" onClick={(e) => { e.preventDefault(); setIsPhieuThuOpen(true); }} className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--green)"} as any}></span>Phiếu thu (TM / NH)</a>
            <a href="/so-quy-tien-mat?open=phieu-chi" onClick={(e) => { e.preventDefault(); setIsPhieuChiOpen(true); }} className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--green)"} as any}></span>Phiếu chi / UNC</a>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--green)"} as any}></span>Tạm ứng nhân viên</div>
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
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>Tờ khai thuế GTGT</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>Phân tích chi phí</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>Phân tích lãi/lỗ</div>
          </div>
        </div>
      
        <button className="nav-item">⚙ Tiện ích <span className="badge">5</span></button>
      
        <div className="nav-right">
          <div className="nav-period">📅 Tháng 6/2025 ▾</div>
          <div className="nav-btn">🔔<div className="notif-dot"></div></div>
          <div className="nav-btn">🔍</div>
          <div className="nav-dropdown" style={{ marginLeft: "auto", position: "relative" }}>
            <div className="nav-user" style={{ marginLeft: 0 }}>
              
            <div className="nav-avatar">NA</div>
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
      
      {/* ── CONTENT ── */}
      <div className="content">
      
        {/* Page Header */}
        <div className="page-header">
          <div>
            <div className="page-title">
              Dashboard Tổng Quan
              <span className="tag">G2</span>
              <span className="live-badge"><span className="dot"></span>LIVE</span>
            </div>
            <div className="page-sub">Kỳ kế toán đang mở: Tháng 6/2025 · Cập nhật lúc <span id="last-update">--:--:--</span> · KT Trưởng: Nguyễn Văn An</div>
          </div>
          <div className="page-actions">
            <button className="btn btn-ghost">⬇ Xuất Excel</button>
            <button className="btn btn-ghost">🖨 In tổng hợp</button>
            <button className="btn btn-primary" onClick={(e: any) => { refreshDash() }}>↻ Làm mới</button>
          </div>
        </div>
      
        {/* ══ ROW 1: 4 KPI lớn - Tồn quỹ & Pulse tài chính ══ */}
        <div className="grid-4">
          {/* Tồn quỹ tổng */}
          <div className="card" style={{"borderTop":"2px solid var(--cyan)"} as any}>
            <div className="card-label">🏦 Tổng tiền tồn quỹ</div>
            <div className="card-value">403.3<span className="unit">Tr</span></div>
            <div className="card-meta">TM: <span style={{"color":"var(--text)"} as any}>48.3Tr</span>  |  NH: <span style={{"color":"var(--text)"} as any}>354.9Tr</span></div>
            <div style={{"marginTop":"10px","display":"flex","gap":"4px","alignItems":"center"} as any}>
              <div style={{"flex":"48.3","height":"5px","background":"var(--accent)","borderRadius":"3px 0 0 3px"} as any}></div>
              <div style={{"flex":"354.9","height":"5px","background":"var(--cyan)","borderRadius":"0 3px 3px 0"} as any}></div>
            </div>
            <div style={{"display":"flex","justifyContent":"space-between","marginTop":"4px","fontSize":"10px","color":"var(--text3)"} as any}>
              <span>● TM 12.0%</span><span>● NH 88.0%</span>
            </div>
            <div style={{"marginTop":"8px","padding":"6px 8px","background":"rgba(245,158,11,0.08)","border":"1px solid rgba(245,158,11,0.2)","borderRadius":"6px","fontSize":"11px"} as any}>
              <span style={{"color":"var(--yellow)"} as any}>⚠ MB Bank: 12.3Tr</span> <span style={{"color":"var(--text3)"} as any}>— dưới hạn mức 50Tr</span>
            </div>
          </div>
      
          {/* Doanh thu tháng */}
          <div className="card" style={{"borderTop":"2px solid var(--accent)"} as any}>
            <div className="card-label">📈 Doanh thu tháng 6</div>
            <div className="card-value">642.8<span className="unit">Tr</span></div>
            <div className="card-meta"><span className="up">▲ 2.1%</span> so tháng trước</div>
            <div className="prog-wrap">
              <div className="prog-bar"><div className="prog-fill green" style={{"width":"88%"} as any}></div></div>
              <div className="prog-label"><span>KH: 730Tr</span><span className="warn">88.1%</span></div>
            </div>
            <div style={{"marginTop":"10px"} as any}>
              <div className="mini-bars">
                <div className="mini-bar" style={{"height":"55%"} as any}></div>
                <div className="mini-bar" style={{"height":"68%"} as any}></div>
                <div className="mini-bar" style={{"height":"72%"} as any}></div>
                <div className="mini-bar" style={{"height":"80%"} as any}></div>
                <div className="mini-bar active" style={{"height":"88%"} as any}></div>
              </div>
            </div>
          </div>
      
          {/* Chi phí tháng */}
          <div className="card" style={{"borderTop":"2px solid var(--orange)"} as any}>
            <div className="card-label">📉 Chi phí tháng 6</div>
            <div className="card-value">498.4<span className="unit">Tr</span></div>
            <div className="card-meta"><span className="down">▲ 3.2%</span> tăng vs tháng trước</div>
            <div className="prog-wrap">
              <div className="prog-bar"><div className="prog-fill red" style={{"width":"85%"} as any}></div></div>
              <div className="prog-label"><span>Hạn mức: 590Tr</span><span>84.5%</span></div>
            </div>
            <div style={{"marginTop":"10px"} as any}>
              <div className="mini-bars">
                <div className="mini-bar" style={{"height":"60%","background":"rgba(249,115,22,0.4)"} as any}></div>
                <div className="mini-bar" style={{"height":"65%","background":"rgba(249,115,22,0.4)"} as any}></div>
                <div className="mini-bar" style={{"height":"75%","background":"rgba(249,115,22,0.4)"} as any}></div>
                <div className="mini-bar" style={{"height":"80%","background":"rgba(249,115,22,0.4)"} as any}></div>
                <div className="mini-bar" style={{"height":"85%","background":"var(--orange)"} as any}></div>
              </div>
            </div>
          </div>
      
          {/* Trạng thái tháng kế toán */}
          <div className="card" style={{"borderTop":"2px solid var(--green)"} as any}>
            <div className="card-label">📅 Trạng thái kỳ kế toán</div>
            <div className="month-track" style={{"marginBottom":"10px"} as any}>
              <div className="month-box closed"><div className="mn">T1</div><div className="ml">KHÓA</div></div>
              <div className="month-box closed"><div className="mn">T2</div><div className="ml">KHÓA</div></div>
              <div className="month-box closed"><div className="mn">T3</div><div className="ml">KHÓA</div></div>
              <div className="month-box closed"><div className="mn">T4</div><div className="ml">KHÓA</div></div>
              <div className="month-box closed"><div className="mn">T5</div><div className="ml">KHÓA</div></div>
              <div className="month-box open"><div className="mn">T6</div><div className="ml">MỞ</div></div>
              <div className="month-box future"><div className="mn">T7</div><div className="ml">—</div></div>
            </div>
            <div style={{"fontSize":"11px","color":"var(--text3)","marginBottom":"6px"} as any}>
              Chênh lệch DT–CP ước tính:
            </div>
            <div style={{"fontFamily":"var(--mono)","fontSize":"20px","fontWeight":"800","color":"var(--green2)"} as any}>+144.4<span style={{"fontSize":"12px","color":"var(--text3)","fontWeight":"400"} as any}> Tr</span></div>
            <div style={{"fontSize":"11px","color":"var(--text3)","marginTop":"2px"} as any}>KH: +200Tr — Đạt <span style={{"color":"var(--yellow)"} as any}>72.2%</span></div>
          </div>
        </div>
      
        {/* ══ ROW 2: Việc chờ xử lý (3 col) + Cảnh báo (2 col) ══ */}
        <div className="grid-3-2">
      
          {/* Việc chờ xử lý */}
          <div className="card">
            <div className="section-hdr">
              <h3>Việc Chờ Xử Lý — Hôm Nay</h3>
              <span style={{"fontSize":"10px","color":"var(--text3)"} as any}>KT Trưởng: Nguyễn Văn An</span>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"7px"} as any}>
      
              <div className="queue-item red">
                <div>
                  <div className="queue-label">Phiếu thu chờ duyệt <span className="live-badge" style={{"fontSize":"8px"} as any}><span className="dot"></span>KHẨN</span></div>
                  <div className="queue-sub">Module 3.1c · Tổng: 87.500.000 VND · Có 1 phiếu &gt; 50Tr</div>
                </div>
                <div style={{"textAlign":"right"} as any}>
                  <div className="queue-count red">5</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>phiếu</div>
                </div>
              </div>
      
              <div className="queue-item yellow">
                <div>
                  <div className="queue-label">Phiếu chi chờ duyệt cấp 2</div>
                  <div className="queue-sub">Module 3.2b · Tổng: 34.200.000 VND</div>
                </div>
                <div style={{"textAlign":"right"} as any}>
                  <div className="queue-count yellow">3</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>phiếu</div>
                </div>
              </div>
      
              <div className="queue-item yellow">
                <div>
                  <div className="queue-label">Chứng từ hạch toán nháp</div>
                  <div className="queue-sub">Module 2.1a · KT viên đã nhập, chờ KT Trưởng duyệt</div>
                </div>
                <div style={{"textAlign":"right"} as any}>
                  <div className="queue-count yellow">8</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>bút toán</div>
                </div>
              </div>
      
              <div className="queue-item red">
                <div>
                  <div className="queue-label">Tạm ứng quá hạn thanh toán <span className="live-badge" style={{"fontSize":"8px","background":"rgba(239,68,68,0.15)"} as any}><span className="dot"></span>QUÁ 30N</span></div>
                  <div className="queue-sub">Module 3.4a · NV002 — 2.1Tr  |  NV004 — 2.2Tr</div>
                </div>
                <div style={{"textAlign":"right"} as any}>
                  <div className="queue-count red">2</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>nhân sự</div>
                </div>
              </div>
      
              <div className="queue-item blue">
                <div>
                  <div className="queue-label">Hóa đơn mua hàng chờ xác nhận</div>
                  <div className="queue-sub">Module 4.1a · Tổng: 18.700.000 VND</div>
                </div>
                <div style={{"textAlign":"right"} as any}>
                  <div className="queue-count blue">4</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>phiếu</div>
                </div>
              </div>
      
              <div className="queue-item blue">
                <div>
                  <div className="queue-label">Bút toán cuối kỳ chưa chạy</div>
                  <div className="queue-sub">Module 2.1c · KC DT/CP, phân bổ KH, thuế TNDN tháng 5</div>
                </div>
                <div style={{"textAlign":"right"} as any}>
                  <div className="queue-count blue">!</div>
                  <div style={{"fontSize":"10px","color":"var(--text3)"} as any}>nhắc nhở</div>
                </div>
              </div>
      
            </div>
          </div>
      
          {/* Cảnh báo & Thông báo */}
          <div className="card">
            <div className="section-hdr">
              <h3>Cảnh Báo & Thông Báo</h3>
              <a>Tất cả →</a>
            </div>
            <div className="alert-list">
              <div className="alert-item red">
                <span className="alert-icon">🔴</span>
                <div className="alert-text">
                  <strong>Khai GTGT T5/2025</strong> — Hạn nộp còn <strong style={{"color":"var(--red2)"} as any}>3 ngày</strong>. Module 9.2b chưa xử lý
                </div>
                <div className="alert-time">Khẩn</div>
              </div>
              <div className="alert-item red">
                <span className="alert-icon">🔴</span>
                <div className="alert-text">
                  <strong>NCC Nhà in Tiến Bộ</strong> — Phải trả <strong style={{"color":"var(--red2)"} as any}>120Tr</strong>, đến hạn 3 ngày nữa
                </div>
                <div className="alert-time">08:14</div>
              </div>
              <div className="alert-item yellow">
                <span className="alert-icon">🟡</span>
                <div className="alert-text">
                  <strong>MB Bank TK1122</strong> — Số dư 12.3Tr, dưới mức tối thiểu 50Tr
                </div>
                <div className="alert-time">08:02</div>
              </div>
              <div className="alert-item yellow">
                <span className="alert-icon">🟡</span>
                <div className="alert-text">
                  <strong>Cty CP TT ABC</strong> — Công nợ phải thu 85Tr, quá hạn <strong style={{"color":"var(--yellow)"} as any}>45 ngày</strong>
                </div>
                <div className="alert-time">hôm qua</div>
              </div>
              <div className="alert-item blue">
                <span className="alert-icon">🔵</span>
                <div className="alert-text">
                  <strong>Import sao kê NH</strong> — 28 giao dịch MB Bank ngày 31/05 chưa đối chiếu
                </div>
                <div className="alert-time">09:00</div>
              </div>
              <div className="alert-item green">
                <span className="alert-icon">🟢</span>
                <div className="alert-text">
                  <strong>DT Quảng cáo T5</strong> — Vượt KH <strong style={{"color":"var(--green2)"} as any}>+15Tr</strong> (106%) — Xuất sắc
                </div>
                <div className="alert-time">07:30</div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ══ ROW 3: Biểu đồ KH vs TH 6 tháng + KPI Table ══ */}
        <div className="grid-2-1">
          {/* Bar chart */}
          <div className="card">
            <div className="chart-title">
              So Sánh Doanh Thu — Kế Hoạch vs Thực Hiện (6 tháng 2025)
              <div className="tabs">
                <button className="chart-tab active">Tháng</button>
                <button className="chart-tab">Quý</button>
                <button className="chart-tab">Năm</button>
              </div>
            </div>
            <svg viewBox="0 0 580 110" xmlns="http://www.w3.org/2000/svg" style={{"width":"100%","height":"110px"} as any}>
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
            <div className="chart-legend">
              <div className="legend-item"><div className="legend-dot" style={{"background":"rgba(59,130,246,0.3)","border":"1px solid var(--accent)"} as any}></div>Kế hoạch</div>
              <div className="legend-item"><div className="legend-dot" style={{"background":"var(--accent)"} as any}></div>Thực hiện</div>
              <div className="legend-item"><div className="legend-dot" style={{"background":"var(--green)"} as any}></div>Vượt KH</div>
              <div className="legend-item"><div className="legend-dot" style={{"background":"rgba(59,130,246,0.2)","border":"1px dashed var(--accent)"} as any}></div>Dự kiến</div>
            </div>
          </div>
      
          {/* KPI Table chi tiết */}
          <div className="card">
            <div className="section-hdr">
              <h3>KPI Tháng 6/2025</h3>
              <a href="#">Xem full →</a>
            </div>
            <table className="kpi-table">
              <thead>
                <tr>
                  <th>Chỉ tiêu</th>
                  <th>KH</th>
                  <th>TH</th>
                  <th>%</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="name">DT Quảng cáo</td>
                  <td>280Tr</td>
                  <td>271Tr</td>
                  <td><span className="badge-pct yellow">96.8%</span></td>
                </tr>
                <tr>
                  <td className="name">DT Phát hành</td>
                  <td>330Tr</td>
                  <td>296Tr</td>
                  <td><span className="badge-pct yellow">89.7%</span></td>
                </tr>
                <tr>
                  <td className="name">DT Dịch vụ</td>
                  <td>120Tr</td>
                  <td>75.8Tr</td>
                  <td><span className="badge-pct red">63.2%</span></td>
                </tr>
                <tr>
                  <td className="name">CP In ấn</td>
                  <td>210Tr</td>
                  <td>212Tr</td>
                  <td><span className="badge-pct red">100.9%</span></td>
                </tr>
                <tr>
                  <td className="name">CP Lương</td>
                  <td>185Tr</td>
                  <td>182Tr</td>
                  <td><span className="badge-pct green">98.4%</span></td>
                </tr>
                <tr>
                  <td className="name">CP Quản lý</td>
                  <td>98Tr</td>
                  <td>97.4Tr</td>
                  <td><span className="badge-pct green">99.4%</span></td>
                </tr>
              </tbody>
            </table>
            <div style={{"marginTop":"10px","paddingTop":"8px","borderTop":"1px solid var(--border)","display":"flex","justifyContent":"space-between","alignItems":"center"} as any}>
              <span style={{"fontSize":"11px","color":"var(--text3)"} as any}>Lãi gộp ước tính</span>
              <span style={{"fontFamily":"var(--mono)","fontSize":"16px","fontWeight":"800","color":"var(--green2)"} as any}>+144.4Tr</span>
            </div>
          </div>
        </div>
      
        {/* ══ ROW 4: Công nợ + Tài sản + Module status ══ */}
        <div className="grid-3">
      
          {/* Công nợ phải thu */}
          <div className="card">
            <div className="section-hdr">
              <h3>Công Nợ Phải Thu (TK 131)</h3>
              <a href="#">5.2b →</a>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"6px"} as any}>
              <div className="cn-row">
                <div>
                  <div className="cn-name">Cty CP Truyền Thông ABC</div>
                  <div className="cn-type">Quảng cáo báo giấy</div>
                </div>
                <div>
                  <div className="cn-amount" style={{"color":"var(--red2)"} as any}>85.000.000</div>
                  <div className="cn-status" style={{"color":"var(--red2)"} as any}>⚠ Quá hạn 45 ngày</div>
                </div>
              </div>
              <div className="cn-row">
                <div>
                  <div className="cn-name">Cty XYZ Media</div>
                  <div className="cn-type">Quảng cáo online</div>
                </div>
                <div>
                  <div className="cn-amount" style={{"color":"var(--yellow)"} as any}>42.500.000</div>
                  <div className="cn-status" style={{"color":"var(--yellow)"} as any}>⚠ Quá hạn 12 ngày</div>
                </div>
              </div>
              <div className="cn-row">
                <div>
                  <div className="cn-name">ĐL Phát hành MN</div>
                  <div className="cn-type">Phát hành báo</div>
                </div>
                <div>
                  <div className="cn-amount">28.200.000</div>
                  <div className="cn-status" style={{"color":"var(--green2)"} as any}>✓ Trong hạn</div>
                </div>
              </div>
              <div className="cn-row">
                <div>
                  <div className="cn-name" style={{"color":"var(--text3)"} as any}>+ 8 khách hàng khác</div>
                </div>
                <div>
                  <div className="cn-amount" style={{"color":"var(--text2)"} as any}>112.000.000</div>
                </div>
              </div>
            </div>
            <div style={{"marginTop":"8px","padding":"8px 10px","background":"var(--bg3)","borderRadius":"7px","display":"flex","justifyContent":"space-between","alignItems":"center"} as any}>
              <span style={{"fontSize":"11px","color":"var(--text3)"} as any}>Tổng phải thu</span>
              <span style={{"fontFamily":"var(--mono)","fontSize":"18px","fontWeight":"800","color":"var(--accent2)"} as any}>267.7Tr</span>
            </div>
          </div>
      
          {/* Công nợ phải trả */}
          <div className="card">
            <div className="section-hdr">
              <h3>Công Nợ Phải Trả (TK 331)</h3>
              <a href="#">4.2b →</a>
            </div>
            <div style={{"display":"flex","flexDirection":"column","gap":"6px"} as any}>
              <div className="cn-row">
                <div>
                  <div className="cn-name">Cty In ấn Tiến Bộ</div>
                  <div className="cn-type">In ấn sản xuất</div>
                </div>
                <div>
                  <div className="cn-amount" style={{"color":"var(--red2)"} as any}>120.000.000</div>
                  <div className="cn-status" style={{"color":"var(--red2)"} as any}>⚠ Đến hạn 3 ngày</div>
                </div>
              </div>
              <div className="cn-row">
                <div>
                  <div className="cn-name">NCC Vật tư CCDC</div>
                  <div className="cn-type">Vật tư văn phòng</div>
                </div>
                <div>
                  <div className="cn-amount" style={{"color":"var(--yellow)"} as any}>35.400.000</div>
                  <div className="cn-status" style={{"color":"var(--yellow)"} as any}>⚠ Đến hạn 7 ngày</div>
                </div>
              </div>
              <div className="cn-row">
                <div>
                  <div className="cn-name">Dịch vụ phân phối</div>
                  <div className="cn-type">Dịch vụ</div>
                </div>
                <div>
                  <div className="cn-amount">18.900.000</div>
                  <div className="cn-status" style={{"color":"var(--green2)"} as any}>✓ Còn 15 ngày</div>
                </div>
              </div>
              <div className="cn-row">
                <div>
                  <div className="cn-name" style={{"color":"var(--text3)"} as any}>+ 5 NCC khác</div>
                </div>
                <div>
                  <div className="cn-amount" style={{"color":"var(--text2)"} as any}>52.300.000</div>
                </div>
              </div>
            </div>
            <div style={{"marginTop":"8px","padding":"8px 10px","background":"var(--bg3)","borderRadius":"7px","display":"flex","justifyContent":"space-between","alignItems":"center"} as any}>
              <span style={{"fontSize":"11px","color":"var(--text3)"} as any}>Tổng phải trả</span>
              <span style={{"fontFamily":"var(--mono)","fontSize":"18px","fontWeight":"800","color":"var(--red2)"} as any}>226.6Tr</span>
            </div>
          </div>
      
          {/* Deadline thuế + Module status */}
          <div className="card">
            <div className="section-hdr" style={{"marginBottom":"10px"} as any}>
              <h3>Deadline Thuế & Báo Cáo</h3>
            </div>
            <div style={{"marginBottom":"14px"} as any}>
              <div className="deadline-row">
                <div>
                  <div className="dl-name">Tờ khai GTGT T5/2025</div>
                  <div className="dl-detail">Module 9.2b · Chưa nộp · HT ngay</div>
                </div>
                <div>
                  <div className="dl-days alert">3</div>
                  <div className="dl-unit">ngày còn</div>
                </div>
              </div>
              <div className="deadline-row">
                <div>
                  <div className="dl-name">Báo cáo BCTC Q2/2025</div>
                  <div className="dl-detail">Module 9.1a · Hạn 30/07/2025</div>
                </div>
                <div>
                  <div className="dl-days warn">26</div>
                  <div className="dl-unit">ngày còn</div>
                </div>
              </div>
              <div className="deadline-row">
                <div>
                  <div className="dl-name">Khóa sổ T6/2025</div>
                  <div className="dl-detail">Module 1.1b · Cuối tháng</div>
                </div>
                <div>
                  <div className="dl-days ok">27</div>
                  <div className="dl-unit">ngày còn</div>
                </div>
              </div>
            </div>
      
            <div className="section-hdr" style={{"marginBottom":"8px"} as any}>
              <h3>Trạng Thái Module</h3>
            </div>
            <div className="mod-grid">
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot green"></div>Đã xử lý</div>
                <div className="mod-name">Kế toán TH</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"} as any}>67 bút toán</div>
              </div>
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot yellow"></div>Chờ duyệt</div>
                <div className="mod-name">Vốn bằng tiền</div>
                <div style={{"fontSize":"10px","color":"var(--yellow)","fontFamily":"var(--mono)"} as any}>8 phiếu</div>
              </div>
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot red"></div>Chưa xử lý</div>
                <div className="mod-name">TSCĐ — KH</div>
                <div style={{"fontSize":"10px","color":"var(--red2)","fontFamily":"var(--mono)"} as any}>3 tài sản</div>
              </div>
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot yellow"></div>Chờ đối chiếu</div>
                <div className="mod-name">Ngân hàng</div>
                <div style={{"fontSize":"10px","color":"var(--yellow)","fontFamily":"var(--mono)"} as any}>28 GD</div>
              </div>
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot green"></div>Hoàn thành</div>
                <div className="mod-name">Tiền lương</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"} as any}>T5 đã chi</div>
              </div>
              <div className="mod-item">
                <div className="mod-stat"><div className="status-dot green"></div>Cập nhật</div>
                <div className="mod-name">Hàng tồn kho</div>
                <div style={{"fontSize":"10px","color":"var(--text3)","fontFamily":"var(--mono)"} as any}>12 phiếu</div>
              </div>
            </div>
          </div>
        </div>
      
        {/* ══ ROW 5: Trend 12 tháng + Activity Log ══ */}
        <div className="grid-3-2" style={{"marginBottom":"0"} as any}>
          {/* Trend chart */}
          <div className="card" style={{"marginBottom":"0"} as any}>
            <div className="chart-title">
              Xu Hướng Doanh Thu & Chi Phí — 12 Tháng Cuộn
              <div className="tabs">
                <button className="chart-tab active">DT & CP</button>
                <button className="chart-tab">Lãi gộp</button>
                <button className="chart-tab">Cùng kỳ</button>
              </div>
            </div>
            <svg viewBox="0 0 680 90" xmlns="http://www.w3.org/2000/svg" style={{"width":"100%","height":"90px"} as any}>
              <line x1="0" y1="0"  x2="680" y2="0"  stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              <line x1="0" y1="30" x2="680" y2="30" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              <line x1="0" y1="60" x2="680" y2="60" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              <defs>
                <linearGradient id="gDT" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%"   style={{"stopColor":"#3b82f6","stopOpacity":"0.3"} as any}/>
                  <stop offset="100%" style={{"stopColor":"#3b82f6","stopOpacity":"0.02"} as any}/>
                </linearGradient>
                <linearGradient id="gCP" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%"   style={{"stopColor":"#f97316","stopOpacity":"0.2"} as any}/>
                  <stop offset="100%" style={{"stopColor":"#f97316","stopOpacity":"0.02"} as any}/>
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
            <div className="chart-legend">
              <div className="legend-item"><div className="legend-dot" style={{"background":"var(--accent)"} as any}></div>Doanh thu</div>
              <div className="legend-item"><div className="legend-dot" style={{"background":"var(--orange)","opacity":"0.7"} as any}></div>Chi phí</div>
              <div style={{"marginLeft":"auto","fontSize":"10px","color":"var(--text3)","fontStyle":"italic"} as any}>* T7/2025 — Dự báo</div>
            </div>
          </div>
      
          {/* Activity log */}
          <div className="card" style={{"marginBottom":"0"} as any}>
            <div className="section-hdr">
              <h3>Nhật Ký Thao Tác</h3>
              <a href="#">G4 →</a>
            </div>
            <div>
              <div className="activity-row">
                <span className="act-time">08:24</span>
                <span className="act-text"><strong>tran.binh</strong> nhập phiếu hạch toán <span className="ct">HT-0067</span></span>
              </div>
              <div className="activity-row">
                <span className="act-time">08:18</span>
                <span className="act-text"><strong>le.cuc</strong> lập phiếu thu <span className="ct">PT-0044</span> — 22.000.000 VND</span>
              </div>
              <div className="activity-row">
                <span className="act-time">08:15</span>
                <span className="act-text"><strong>nguyen.an</strong> duyệt phiếu chi <span className="ct">PC-0038</span></span>
              </div>
              <div className="activity-row">
                <span className="act-time">07:55</span>
                <span className="act-text"><strong>tran.binh</strong> nhập hóa đơn mua hàng <span className="ct">MH-0031</span></span>
              </div>
              <div className="activity-row">
                <span className="act-time">07:40</span>
                <span className="act-text"><strong>le.cuc</strong> lập phiếu chi <span className="ct">PC-0037</span> — 8.500.000 VND</span>
              </div>
              <div className="activity-row">
                <span className="act-time">Hôm qua</span>
                <span className="act-text"><strong>nguyen.an</strong> khóa sổ tháng 5/2025 hoàn tất</span>
              </div>
              <div className="activity-row">
                <span className="act-time">Hôm qua</span>
                <span className="act-text"><strong>giam.doc</strong> duyệt phiếu chi <span className="ct">PC-0035</span> cấp GĐ</span>
              </div>
              <div className="activity-row">
                <span className="act-time">Hôm qua</span>
                <span className="act-text"><strong>tran.binh</strong> nhập <span style={{"color":"var(--text)"} as any}>5 bút toán</span> hạch toán lương T5</span>
              </div>
            </div>
          </div>
        </div>
      
      </div>
      {/* end .content */}
      
      {/* ── BOTTOM BAR ── */}
      <div className="bottom-bar">
        <div className="bottom-kpi">
          <div className="bk-label">Doanh Thu T6</div>
          <div className="bk-value">642.8<span className="unit"> Tr</span></div>
          <div className="bk-change up">▲ 2.1% so T5</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Chi Phí T6</div>
          <div className="bk-value">498.4<span className="unit"> Tr</span></div>
          <div className="bk-change" style={{"color":"var(--yellow)"} as any}>▲ 3.2% vs kỳ trước</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Chênh lệch</div>
          <div className="bk-value" style={{"color":"var(--green2)"} as any}>+144.4<span className="unit"> Tr</span></div>
          <div className="bk-change up">KH: 200Tr — 72.2%</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Tiền Tồn Quỹ</div>
          <div className="bk-value" style={{"color":"var(--cyan)"} as any}>403.3<span className="unit"> Tr</span></div>
          <div className="bk-change" style={{"color":"var(--text3)"} as any}>TM: 48.3 | NH: 354.9</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Phải Thu</div>
          <div className="bk-value" style={{"color":"var(--accent2)"} as any}>267.7<span className="unit"> Tr</span></div>
          <div className="bk-change" style={{"color":"var(--yellow)"} as any}>⚠ 2 KH quá hạn</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Phải Trả</div>
          <div className="bk-value" style={{"color":"var(--orange)"} as any}>226.6<span className="unit"> Tr</span></div>
          <div className="bk-change down">⚠ 1 NCC đến hạn 3N</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">Chờ Duyệt</div>
          <div className="bk-value" style={{"color":"var(--red2)"} as any}>22<span className="unit"> CT</span></div>
          <div className="bk-change down">5 phiếu thu khẩn</div>
        </div>
        <div className="bottom-kpi">
          <div className="bk-label">GTGT Hạn Nộp</div>
          <div className="bk-value" style={{"color":"var(--red2)"} as any}>3<span className="unit"> ngày</span></div>
          <div className="bk-change down">T5/2025 chưa nộp</div>
        </div>
      
        <div className="bottom-status">
          <div className="live-dot"></div>
          <span className="bottom-status-text">Live · T6/2025</span>
        </div>
        <div className="bottom-time" id="clock">--:--:--</div>
      </div>
      
      <div className="wm">PHẦN MỀM KẾ TOÁN BÁO CHÍ · TT24/2024/TT-BTC</div>
      
      
      
    <PhieuThuPopup isOpen={isPhieuThuOpen} onClose={() => setIsPhieuThuOpen(false)} />
      <PhieuChiPopup isOpen={isPhieuChiOpen} onClose={() => setIsPhieuChiOpen(false)} />
    </>
  );
}
