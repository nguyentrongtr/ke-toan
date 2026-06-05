/* eslint-disable no-undef */
"use client";

import { useState, useEffect } from "react";
import "./page.css";
import PhieuThuPopup from "../components/PhieuThuPopup";
import PhieuChiPopup from "../components/PhieuChiPopup";

export default function SoQuyTienMatPage() {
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
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const openParam = params.get("open");
      if (openParam === "phieu-thu") {
        setIsPhieuThuOpen(true);
      } else if (openParam === "phieu-chi") {
        setIsPhieuChiOpen(true);
      }
    }
  }, []);
  return (
    <>
      
      
      {/* ── NAV ── */}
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
          <button className="nav-item active">💵 Vốn bằng tiền ▾</button>
          <div className="nav-dropdown-menu">
            <a 
              href="/so-quy-tien-mat?open=phieu-thu" 
              className="nav-dropdown-item" 
              style={{ textDecoration: "none" }}
              onClick={(e) => {
                e.preventDefault();
                setIsPhieuThuOpen(true);
              }}
            >
              <span className="dot" style={{"background":"var(--green)"} as any}></span>Phiếu thu
            </a>
            <a 
              href="/so-quy-tien-mat?open=phieu-chi" 
              className="nav-dropdown-item" 
              style={{ textDecoration: "none" }}
              onClick={(e) => {
                e.preventDefault();
                setIsPhieuChiOpen(true);
              }}
            >
              <span className="dot" style={{"background":"var(--green)"} as any}></span>Phiếu chi / UNC
            </a>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--green)"} as any}></span>Tạm ứng</div>
            <div className="nav-dropdown-item" style={{"background":"rgba(59,130,246,0.1)","color":"var(--accent2)"} as any}><span className="dot" style={{"background":"var(--accent2)"} as any}></span>Sổ quỹ</div>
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
          <div className="nav-btn">🔔<div className="notif-dot"></div></div>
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
      
      {/* ── CONTENT ── */}
      <div className="content">
      
        {/* PAGE HEADER */}
        <div className="page-header">
          <div>
            <div className="page-title">
              Sổ Quỹ Tiền Mặt
              <span className="page-tag">S11-H</span>
              <span className="page-tag" style={{"background":"rgba(16,185,129,.12)","color":"var(--green2)","borderColor":"rgba(16,185,129,.3)"} as any}>TK 111</span>
              <span className="page-tag" style={{"background":"rgba(139,92,246,.1)","color":"#a78bfa","borderColor":"rgba(139,92,246,.3)"} as any}>VND</span>
            </div>
            <div className="page-sub">Tháng 5/2025 · Quỹ chính — Tòa soạn · Thủ quỹ: Lê Thị Hoa</div>
          </div>
          <div className="page-actions">
            <button className="btn btn-ghost">⬇ Xuất Excel</button>
            <button className="btn btn-ghost">🖨 In sổ quỹ</button>
            <div className="nav-sep"></div>
            <button className="btn btn-green" onClick={() => setIsPhieuThuOpen(true)}>+ Phiếu thu</button>
            <button className="btn btn-red" onClick={() => setIsPhieuChiOpen(true)}>− Phiếu chi</button>
          </div>
        </div>
      
        {/* KPI ROW */}
        <div className="kpi-row">
          <div className="kpi-card">
            <div className="kpi-accent" style={{"background":"var(--accent)"} as any}></div>
            <div className="kpi-label">💰 Tồn đầu kỳ</div>
            <div className="kpi-value">45,200<span className="unit">K</span></div>
            <div className="kpi-meta" style={{"color":"var(--text3)"} as any}>Số dư ngày 01/05/2025</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-accent" style={{"background":"var(--green)"} as any}></div>
            <div className="kpi-label"><span style={{"color":"var(--green2)"} as any}>▲</span> Tổng nhập quỹ</div>
            <div className="kpi-value" style={{"color":"var(--green2)"} as any}>312,750<span className="unit">K</span></div>
            <div className="kpi-meta"><span className="up">↑ 8.4%</span> so cùng kỳ năm trước</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-accent" style={{"background":"var(--red)"} as any}></div>
            <div className="kpi-label"><span style={{"color":"var(--red2)"} as any}>▼</span> Tổng xuất quỹ</div>
            <div className="kpi-value" style={{"color":"var(--red2)"} as any}>287,440<span className="unit">K</span></div>
            <div className="kpi-meta"><span className="warn">↑ 5.1%</span> so cùng kỳ năm trước</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-accent" style={{"background":"var(--cyan)"} as any}></div>
            <div className="kpi-label">🏦 Tồn cuối kỳ</div>
            <div className="kpi-value" style={{"color":"var(--accent2)"} as any}>70,510<span className="unit">K</span></div>
            <div className="prog-bar"><div className="prog-fill" style={{"width":"62%","background":"linear-gradient(90deg,var(--cyan),var(--accent))"} as any}></div></div>
            <div className="kpi-meta"><span style={{"color":"var(--cyan)"} as any}>62%</span> hạn mức quỹ (114 Tr)</div>
          </div>
        </div>
      
        {/* MAIN GRID */}
        <div className="main-grid">
      
          {/* LEFT: SỔ GIAO DỊCH */}
          <div className="card">
            <div className="section-hdr">
              <h3>Giao dịch tháng 5/2025</h3>
              <div style={{"display":"flex","alignItems":"center","gap":"10px"} as any}>
                <span style={{"fontSize":"11px","color":"var(--text3)","fontFamily":"var(--mono)"} as any}>47 dòng / 11 hiển thị</span>
                <a className="section-link">Xem tất cả →</a>
              </div>
            </div>
      
            <div className="chip-row">
              <div className="chip all">● Tất cả (47)</div>
              <div className="chip thu">▲ Thu (22)</div>
              <div className="chip chi">▼ Chi (25)</div>
              <div className="chip ck">↔ Nội bộ (0)</div>
            </div>
      
            <div className="toolbar">
              <div className="search-box">
                <span style={{"color":"var(--text3)","fontSize":"13px"} as any}>🔍</span>
                <input placeholder="Số PT/PC, người nộp/nhận, diễn giải..." />
              </div>
              <button className="filter-btn">📅 01/05 – 31/05</button>
              <button className="filter-btn active">✓ Đã duyệt</button>
              <button className="filter-btn">Tất cả trạng thái</button>
            </div>
      
            <div className="tbl-wrap">
              <table>
                <thead>
                  <tr>
                    <th className="L" style={{"width":"52px"} as any}>Ngày GS</th>
                    <th className="L" style={{"width":"72px"} as any}>Số CT</th>
                    <th className="L">Đối tượng / Diễn giải</th>
                    <th className="L" style={{"width":"60px"} as any}>TK ĐƯ</th>
                    <th style={{"width":"90px"} as any}>Nhập quỹ (K)</th>
                    <th style={{"width":"90px"} as any}>Xuất quỹ (K)</th>
                    <th style={{"width":"90px"} as any}>Tồn quỹ (K)</th>
                    <th className="L" style={{"width":"92px"} as any}>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="L date-col">01/05</td>
                    <td className="L"><span className="tbl-num">PT0208</span></td>
                    <td className="L"><span className="ct-name">Cty CP TT ABC</span><span className="ct-sub">Thu QC báo giấy T5 theo HĐ-48/2025</span></td>
                    <td className="L tk-code">511</td>
                    <td className="t-thu">+15,000</td>
                    <td className="t-dash">—</td>
                    <td className="t-ton">60,200</td>
                    <td className="L"><span className="badge duyet"><span className="badge-dot"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="L date-col">02/05</td>
                    <td className="L"><span className="tbl-num">PC0181</span></td>
                    <td className="L"><span className="ct-name">Nguyễn Thị Lan</span><span className="ct-sub">Tạm ứng công tác phí Hà Nội T5</span></td>
                    <td className="L tk-code">141</td>
                    <td className="t-dash">—</td>
                    <td className="t-chi">-3,500</td>
                    <td className="t-ton">56,700</td>
                    <td className="L"><span className="badge duyet"><span className="badge-dot"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="L date-col">05/05</td>
                    <td className="L"><span className="tbl-num">PT0209</span></td>
                    <td className="L"><span className="ct-name">ĐL Phát hành MN</span><span className="ct-sub">Thanh toán tiền báo kỳ 04/2025</span></td>
                    <td className="L tk-code">131</td>
                    <td className="t-thu">+28,500</td>
                    <td className="t-dash">—</td>
                    <td className="t-ton">85,200</td>
                    <td className="L"><span className="badge duyet"><span className="badge-dot"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="L date-col">07/05</td>
                    <td className="L"><span className="tbl-num">PC0182</span></td>
                    <td className="L"><span className="ct-name">Nhà in Tiến Bộ</span><span className="ct-sub">Thanh toán in ấn kỳ 18–20/05/2025</span></td>
                    <td className="L tk-code">331</td>
                    <td className="t-dash">—</td>
                    <td className="t-chi">-42,100</td>
                    <td className="t-ton">43,100</td>
                    <td className="L"><span className="badge duyet"><span className="badge-dot"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="L date-col">10/05</td>
                    <td className="L"><span className="tbl-num">PC0183</span></td>
                    <td className="L"><span className="ct-name">Chi lương tháng 4</span><span className="ct-sub">Lương CBCNV tháng 4/2025 (178 người)</span></td>
                    <td className="L tk-code">334</td>
                    <td className="t-dash">—</td>
                    <td className="t-chi">-120,500</td>
                    <td className="t-ton neg">-77,400</td>
                    <td className="L"><span className="badge duyet"><span className="badge-dot"></span>Đã duyệt</span></td>
                  </tr>
                  <tr style={{"background":"rgba(59,130,246,.03)"} as any}>
                    <td className="L date-col">12/05</td>
                    <td className="L"><span className="tbl-num">PT0210</span></td>
                    <td className="L"><span className="ct-name">Rút MB Bank bổ sung quỹ</span><span className="ct-sub">Rút tiền NH bổ sung quỹ tiền mặt</span></td>
                    <td className="L tk-code">112</td>
                    <td className="t-thu">+150,000</td>
                    <td className="t-dash">—</td>
                    <td className="t-ton">72,600</td>
                    <td className="L"><span className="badge duyet"><span className="badge-dot"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="L date-col">15/05</td>
                    <td className="L"><span className="tbl-num">PC0184</span></td>
                    <td className="L"><span className="ct-name">VP & Điện nước T5</span><span className="ct-sub">Chi phí văn phòng, điện, nước tháng 5</span></td>
                    <td className="L tk-code">642</td>
                    <td className="t-dash">—</td>
                    <td className="t-chi">-8,900</td>
                    <td className="t-ton">63,700</td>
                    <td className="L"><span className="badge duyet"><span className="badge-dot"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="L date-col">18/05</td>
                    <td className="L"><span className="tbl-num">PT0211</span></td>
                    <td className="L"><span className="ct-name">Online Media JSC</span><span className="ct-sub">Thu QC digital tháng 5/2025</span></td>
                    <td className="L tk-code">511</td>
                    <td className="t-thu">+22,000</td>
                    <td className="t-dash">—</td>
                    <td className="t-ton">85,700</td>
                    <td className="L"><span className="badge duyet"><span className="badge-dot"></span>Đã duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="L date-col">22/05</td>
                    <td className="L"><span className="tbl-num">PC0185</span></td>
                    <td className="L"><span className="ct-name">Trần Văn Bình</span><span className="ct-sub">Hoàn tạm ứng công tác phí T4</span></td>
                    <td className="L tk-code">141</td>
                    <td className="t-dash">—</td>
                    <td className="t-chi">-4,200</td>
                    <td className="t-ton">81,500</td>
                    <td className="L"><span className="badge cho"><span className="badge-dot"></span>Chờ duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="L date-col">25/05</td>
                    <td className="L"><span className="tbl-num">PT0212</span></td>
                    <td className="L"><span className="ct-name">Nguyễn Văn A — NV002</span><span className="ct-sub">Thu lại tạm ứng chưa quyết toán</span></td>
                    <td className="L tk-code">141</td>
                    <td className="t-thu">+2,500</td>
                    <td className="t-dash">—</td>
                    <td className="t-ton">84,000</td>
                    <td className="L"><span className="badge cho"><span className="badge-dot"></span>Chờ duyệt</span></td>
                  </tr>
                  <tr>
                    <td className="L date-col">28/05</td>
                    <td className="L"><span className="tbl-num">PC0186</span></td>
                    <td className="L"><span className="ct-name">Nộp BHXH + BHYT T4</span><span className="ct-sub">Phần đơn vị đóng tháng 4/2025</span></td>
                    <td className="L tk-code">338</td>
                    <td className="t-dash">—</td>
                    <td className="t-chi">-13,490</td>
                    <td className="t-ton">70,510</td>
                    <td className="L"><span className="badge nhap"><span className="badge-dot"></span>Nháp</span></td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={4} className="L">Cộng phát sinh tháng 5/2025</td>
                    <td className="t-thu">+312,750</td>
                    <td className="t-chi">-287,440</td>
                    <td className="t-ton">70,510</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
      
            <div className="export-row">
              <button className="btn btn-ghost" style={{"fontSize":"11px"} as any}>📤 Xuất danh sách</button>
              <button className="btn btn-ghost" style={{"fontSize":"11px"} as any}>📋 In bảng kê</button>
              <button className="btn btn-ghost" style={{"fontSize":"11px"} as any}>✅ Đối chiếu thủ quỹ</button>
              <button className="btn btn-ghost" style={{"fontSize":"11px","marginLeft":"auto","color":"var(--yellow2)","borderColor":"rgba(245,158,11,.3)"} as any}>🔒 Khóa sổ T5</button>
            </div>
          </div>
      
          {/* SIDEBAR */}
          <div className="sidebar">
      
            {/* TỔNG HỢP */}
            <div className="card">
              <div className="section-hdr"><h3>Tổng hợp quỹ</h3><span className="section-link">T5/2025</span></div>
              <div className="info-row">
                <span className="info-label">Tồn đầu kỳ</span>
                <span className="info-val">45,200,000</span>
              </div>
              <div className="info-row">
                <span className="info-label" style={{"color":"var(--green2)"} as any}>▲ Tổng nhập quỹ</span>
                <span className="info-val" style={{"color":"var(--green2)"} as any}>312,750,000</span>
              </div>
              <div className="info-row">
                <span className="info-label" style={{"color":"var(--red2)"} as any}>▼ Tổng xuất quỹ</span>
                <span className="info-val" style={{"color":"var(--red2)"} as any}>287,440,000</span>
              </div>
              <div style={{"height":"1px","background":"var(--border2)","margin":"4px 0"} as any}></div>
              <div className="info-row">
                <span className="info-label" style={{"fontWeight":"600","color":"var(--text2)"} as any}>Tồn cuối kỳ (sổ)</span>
                <span className="info-val" style={{"color":"var(--accent2)","fontSize":"14px"} as any}>70,510,000</span>
              </div>
              <div className="info-row">
                <span className="info-label">Kiểm kê thực tế</span>
                <span className="info-val" style={{"color":"var(--yellow2)"} as any}>Chưa kiểm kê</span>
              </div>
              <div className="info-row">
                <span className="info-label">Chênh lệch</span>
                <span className="info-val" style={{"color":"var(--text3)"} as any}>—</span>
              </div>
      
              <div className="divider"></div>
              <div style={{"fontSize":"10px","color":"var(--text3)","marginBottom":"8px","fontWeight":"600","letterSpacing":".5px","textTransform":"uppercase"} as any}>Thu/Chi 6 tháng gần nhất</div>
              <div className="mini-chart">
                <div className="bar-row">
                  <span className="bar-label">T12</span>
                  <div className="bar-track"><div className="bar-fill" style={{"width":"55%","background":"linear-gradient(90deg,var(--green),#0d9488)"} as any}></div></div>
                  <span className="bar-val" style={{"color":"var(--green2)"} as any}>+274Tr</span>
                </div>
                <div className="bar-row">
                  <span className="bar-label">T1</span>
                  <div className="bar-track"><div className="bar-fill" style={{"width":"60%","background":"linear-gradient(90deg,var(--red),#f97316)"} as any}></div></div>
                  <span className="bar-val" style={{"color":"var(--red2)"} as any}>-298Tr</span>
                </div>
                <div className="bar-row">
                  <span className="bar-label">T2</span>
                  <div className="bar-track"><div className="bar-fill" style={{"width":"45%","background":"linear-gradient(90deg,var(--green),#0d9488)"} as any}></div></div>
                  <span className="bar-val" style={{"color":"var(--green2)"} as any}>+223Tr</span>
                </div>
                <div className="bar-row">
                  <span className="bar-label">T3</span>
                  <div className="bar-track"><div className="bar-fill" style={{"width":"62%","background":"linear-gradient(90deg,var(--green),#0d9488)"} as any}></div></div>
                  <span className="bar-val" style={{"color":"var(--green2)"} as any}>+308Tr</span>
                </div>
                <div className="bar-row">
                  <span className="bar-label">T4</span>
                  <div className="bar-track"><div className="bar-fill" style={{"width":"57%","background":"linear-gradient(90deg,var(--red),#f97316)"} as any}></div></div>
                  <span className="bar-val" style={{"color":"var(--red2)"} as any}>-285Tr</span>
                </div>
                <div className="bar-row">
                  <span className="bar-label" style={{"color":"var(--accent2)","fontWeight":"600"} as any}>T5</span>
                  <div className="bar-track"><div className="bar-fill" style={{"width":"63%","background":"linear-gradient(90deg,var(--accent),var(--cyan))"} as any}></div></div>
                  <span className="bar-val" style={{"color":"var(--accent2)"} as any}>+313Tr</span>
                </div>
              </div>
            </div>
      
            {/* CẢNH BÁO */}
            <div className="card">
              <div className="section-hdr"><h3>Lưu ý & Cảnh báo</h3><a className="section-link">Tất cả →</a></div>
              <div className="alert-item">
                <div className="alert-dot" style={{"background":"var(--yellow2)"} as any}></div>
                <div className="alert-text"><strong>PC0185, PC0186</strong> — 2 phiếu chi chờ KT trưởng ký duyệt</div>
                <span className="alert-time">hôm nay</span>
              </div>
              <div className="alert-item">
                <div className="alert-dot" style={{"background":"var(--red2)"} as any}></div>
                <div className="alert-text"><strong>10/05</strong> — Tồn quỹ âm <span style={{"color":"var(--red2)","fontWeight":"600"} as any}>-77.4Tr</span> trước khi rút NH. Cần xem xét</div>
                <span className="alert-time">10/05</span>
              </div>
              <div className="alert-item">
                <div className="alert-dot" style={{"background":"var(--accent2)"} as any}></div>
                <div className="alert-text"><strong>Kiểm kê quỹ</strong> — Chưa thực hiện kiểm kê cuối tháng 5</div>
                <span className="alert-time">31/05</span>
              </div>
              <div className="alert-item">
                <div className="alert-dot" style={{"background":"var(--green2)"} as any}></div>
                <div className="alert-text"><strong>47/47 phiếu</strong> đã ghi sổ. Khớp nhật ký chung</div>
                <span className="alert-time">01/06</span>
              </div>
            </div>
      
            {/* XÁC NHẬN */}
            <div className="card">
              <div className="section-hdr"><h3>Xác nhận khóa sổ tháng 5</h3></div>
              <div className="sig-grid">
                <div className="sig-box">
                  <div className="sig-role">Thủ quỹ</div>
                  <div className="sig-name">Chưa ký</div>
                  <div className="sig-who">Lê Thị Hoa</div>
                </div>
                <div className="sig-box">
                  <div className="sig-role">KT Trưởng</div>
                  <div className="sig-name">Chưa ký</div>
                  <div className="sig-who">Phạm Quốc Tuấn</div>
                </div>
              </div>
              <button className="btn btn-primary" style={{"width":"100%","justifyContent":"center","marginTop":"10px","height":"32px","fontSize":"12.5px"} as any}>
                🔒 Khóa sổ tháng 5/2025
              </button>
            </div>
      
          </div>
        </div>
      
      </div>

      <PhieuThuPopup isOpen={isPhieuThuOpen} onClose={() => setIsPhieuThuOpen(false)} />
      <PhieuChiPopup isOpen={isPhieuChiOpen} onClose={() => setIsPhieuChiOpen(false)} />
      
    </>
  );
}
