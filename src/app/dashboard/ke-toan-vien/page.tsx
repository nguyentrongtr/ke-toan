"use client";
import PhieuThuPopup from "../../components/PhieuThuPopup";
import PhieuChiPopup from "../../components/PhieuChiPopup";
/* eslint-disable no-undef */


import { useState, useEffect } from "react";
import "./page.css";

declare let tick: any;

export default function DashboardKeToanVienPage() {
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
  
    const [timeStr, setTimeStr] = useState<string>("--:--:--");
    const [dateStr, setDateStr] = useState<string>("");
  
    useEffect(() => {
      function tick() {
        const now = new Date();
        const t = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const d = now.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
        setTimeStr(t);
        const cap = d.charAt(0).toUpperCase() + d.slice(1);
        setDateStr(cap + ' · ' + t);
      }
      tick();
      const interval = setInterval(tick, 1000);
      return () => clearInterval(interval);
    }, []);
  
    const [activeNav, setActiveNav] = useState<string>("Dashboard");
    const [activeSidebar, setActiveSidebar] = useState<string>("Sổ quỹ tiền mặt");
  
    useEffect(() => {
      const scriptEl = document.createElement('script');
      scriptEl.textContent = "/* ── Clock ── */\n  function tick() {\n    const now = new Date();\n    const t = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });\n    const d = now.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });\n    const cl = document.getElementById('sb-clock');\n    if (cl) cl.textContent = t;\n    const dd = document.getElementById('date-display');\n    if (dd) {\n      const cap = d.charAt(0).toUpperCase() + d.slice(1);\n      dd.textContent = 'KT Tổng hợp · Nguyễn Thị An · ' + cap + ' · ' + t;\n    }\n  }\n  tick();\n  setInterval(tick, 1000);\n\n  /* ── Animate progress bars ── */\n  window.addEventListener('load', () => {\n    document.querySelectorAll('.pbar-fill[data-target]').forEach(bar => {\n      const target = bar.dataset.target + '%';\n      bar.style.width = '0';\n      setTimeout(() => { bar.style.width = target; }, 150);\n    });\n  });\n\n  /* ── Role tabs ── */\n  document.querySelectorAll('.rtab').forEach(tab => {\n    tab.addEventListener('click', function () {\n      document.querySelectorAll('.rtab').forEach(t => t.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });\n\n  /* ── Nav active ── */\n  document.querySelectorAll('.nav-item').forEach(item => {\n    item.addEventListener('click', function () {\n      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });\n\n  /* ── Sidebar active ── */\n  document.querySelectorAll('.sb-item').forEach(item => {\n    item.addEventListener('click', function () {\n      document.querySelectorAll('.sb-item').forEach(i => i.classList.remove('active'));\n      this.classList.add('active');\n    });\n  });";
      document.body.appendChild(scriptEl);
      return () => {
        document.body.removeChild(scriptEl);
      };
    }, []);
  
  return (
    <>
      
      <div className="shell">
      
      {/* ═══════════════════════ TOP NAV ═══════════════════════ */}
      <nav className="nav">
        <a className="nav-logo" href="#">
          <div className="nav-logo-icon">KT</div>
          <div>
            <div className="nav-logo-text">Kế toán Báo chí</div>
            <div className="nav-logo-sub">TT24/2024/TT-BTC</div>
          </div>
        </a>
        <div className="nav-sep"></div>
      
        <button className="nav-item active"><i className="ti ti-layout-dashboard"></i> Dashboard</button>
      
        <div className="nav-dropdown">
          <button className="nav-item"><i className="ti ti-settings"></i> Quản trị <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"} as any}></i></button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Tham số hệ thống</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Tháng hoạt động &amp; Khóa sổ</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Hệ thống tài khoản</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Quản lý người dùng</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Phân quyền</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Danh mục NCC / KH / NV</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--accent)"} as any}></span>Khai báo tỉ giá</div>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item"><i className="ti ti-notebook"></i> Kế toán TH <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"} as any}></i></button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--purple)"} as any}></span>Phiếu hạch toán</div>
            <a href="/but-toan-cuoi-ky" className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--purple)"} as any}></span>Bút toán cuối kỳ tự động</a>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--purple)"} as any}></span>Sổ nhật ký chung</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--purple)"} as any}></span>Sổ cái / Sổ chi tiết TK</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--purple)"} as any}></span>Bảng cân đối tài khoản</div>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item"><i className="ti ti-cash"></i> Vốn bằng tiền <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"} as any}></i></button>
          <div className="nav-dropdown-menu">
            <a href="/so-quy-tien-mat?open=phieu-thu" onClick={(e) => { e.preventDefault(); setIsPhieuThuOpen(true); }} className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--green)"} as any}></span>Phiếu thu</a>
            <a href="/so-quy-tien-mat?open=phieu-chi" onClick={(e) => { e.preventDefault(); setIsPhieuChiOpen(true); }} className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--green)"} as any}></span>Phiếu chi / Ủy nhiệm chi</a>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--green)"} as any}></span>Tạm ứng &amp; Quyết toán</div>
            <a href="/so-quy-tien-mat" className="nav-dropdown-item" style={{ textDecoration: "none" }}><span className="dot" style={{"background":"var(--green)"} as any}></span>Sổ quỹ tiền mặt</a>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item"><i className="ti ti-building-store"></i> Mua / Bán <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"} as any}></i></button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Phiếu mua hàng / Dịch vụ</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Hóa đơn bán hàng</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Công nợ phải trả</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--orange)"} as any}></span>Công nợ phải thu</div>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item"><i className="ti ti-box"></i> Kho / TSCĐ <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"} as any}></i></button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--cyan)"} as any}></span>Phiếu nhập / xuất kho</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--cyan)"} as any}></span>Tồn kho hiện tại</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--cyan)"} as any}></span>Danh mục TSCĐ</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--cyan)"} as any}></span>Tính &amp; Kết chuyển khấu hao</div>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item"><i className="ti ti-news"></i> Báo chí <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"} as any}></i></button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--yellow)"} as any}></span>Nhập báo in — Phát hành</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--yellow)"} as any}></span>Doanh thu quảng cáo</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--yellow)"} as any}></span>Quỹ công đoàn</div>
          </div>
        </div>
      
        <div className="nav-dropdown">
          <button className="nav-item"><i className="ti ti-chart-bar"></i> Báo cáo <i className="ti ti-chevron-down" style={{"fontSize":"11px","opacity":"0.5"} as any}></i></button>
          <div className="nav-dropdown-menu">
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>B01/BCTC — Tình hình tài chính</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>B02/BCTC — Kết quả hoạt động</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>Thuế GTGT — Mẫu 01/GTGT</div>
            <div className="nav-dropdown-item"><span className="dot" style={{"background":"var(--red)"} as any}></span>Phân tích chi phí / lãi lỗ</div>
          </div>
        </div>
      
        <button className="nav-item"><i className="ti ti-tool"></i> Tiện ích <span className="badge">3</span></button>
      
        <div className="nav-right">
          <div className="nav-period"><i className="ti ti-calendar" style={{"fontSize":"13px"} as any}></i> T6/2025 ▾</div>
          <div className="nav-btn"><i className="ti ti-bell"></i><div className="notif-dot"></div></div>
          <div className="nav-btn"><i className="ti ti-search"></i></div>
          <div className="nav-dropdown" style={{ marginLeft: "auto", position: "relative" }}>
            <div className="nav-user" style={{ marginLeft: 0 }}>
              
            <div className="nav-avatar">NTA</div>
            <div>
              <div className="nav-username">Nguyễn Thị An</div>
              <div className="nav-role">KT Tổng hợp</div>
            </div>
          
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
      
      {/* ═══════════════════════ BODY ═══════════════════════ */}
      <div className="body-wrap">
      
        {/* ── SIDEBAR ── */}
        <aside className="sidebar">
      
          <div className="sb-block">
            <div className="sb-heading">Việc của tôi</div>
            <div className="sb-item active"><i className="ti ti-inbox"></i> Worklist hôm nay <span className="sb-badge red">7</span></div>
            <div className="sb-item"><i className="ti ti-edit"></i> Phiếu hạch toán <span className="sb-badge yellow">3</span></div>
            <div className="sb-item"><i className="ti ti-checklist"></i> Chờ duyệt <span className="sb-badge red">2</span></div>
            <div className="sb-item"><i className="ti ti-history"></i> Đã xử lý hôm nay <span className="sb-badge green">9</span></div>
          </div>
      
          <div className="sb-block">
            <div className="sb-heading">Số dư tức thời</div>
            <div className="sb-kpi-block">
              <div className="sb-kpi">
                <div className="sb-kpi-label">Quỹ TM VND</div>
                <div className="sb-kpi-val" style={{"color":"var(--green2)"} as any}>56,320,000</div>
                <div className="sb-kpi-meta">Cập nhật 08:47 · Khớp sổ ✓</div>
              </div>
              <div className="sb-kpi">
                <div className="sb-kpi-label">TK MB Bank VND</div>
                <div className="sb-kpi-val" style={{"color":"var(--accent2)"} as any}>354,870,000</div>
                <div className="sb-kpi-meta">1234xxxx · 28 GD chờ đối chiếu</div>
              </div>
              <div className="sb-kpi" style={{"background":"rgba(16,185,129,0.05)","borderColor":"rgba(16,185,129,0.15)"} as any}>
                <div className="sb-kpi-label">Tổng tiền tồn</div>
                <div className="sb-kpi-val" style={{"color":"var(--text)"} as any}>411,190,000</div>
                <div className="sb-kpi-meta" style={{"color":"var(--green2)"} as any}>✓ Cân bằng TK 111/112</div>
              </div>
            </div>
          </div>
      
          <div className="sb-block">
            <div className="sb-heading">Cảnh báo</div>
            <div className="sb-alert">
              <i className="ti ti-alert-circle" style={{"color":"var(--red2)"} as any}></i>
              <div className="sb-alert-body">
                <div className="sb-alert-title">NCC quá hạn 35 ngày</div>
                <div className="sb-alert-desc">Nhà in Tiến Bộ · 42,100,000 VND</div>
              </div>
              <span className="sb-badge red" style={{"marginLeft":"auto","alignSelf":"flex-start","marginTop":"1px"} as any}>!</span>
            </div>
            <div className="sb-divider"></div>
            <div className="sb-alert">
              <i className="ti ti-clock" style={{"color":"var(--yellow2)"} as any}></i>
              <div className="sb-alert-body">
                <div className="sb-alert-title">Tạm ứng chưa quyết toán</div>
                <div className="sb-alert-desc">NV002, NV004 · 4,300,000 VND</div>
              </div>
              <span className="sb-badge yellow" style={{"marginLeft":"auto","alignSelf":"flex-start","marginTop":"1px"} as any}>2</span>
            </div>
            <div className="sb-divider"></div>
            <div className="sb-alert">
              <i className="ti ti-file-invoice" style={{"color":"var(--accent2)"} as any}></i>
              <div className="sb-alert-body">
                <div className="sb-alert-title">Sao kê NH chưa đối chiếu</div>
                <div className="sb-alert-desc">MB Bank · 28 giao dịch</div>
              </div>
              <span className="sb-badge blue" style={{"marginLeft":"auto","alignSelf":"flex-start","marginTop":"1px"} as any}>28</span>
            </div>
            <div className="sb-divider"></div>
            <div className="sb-alert">
              <i className="ti ti-building" style={{"color":"var(--text3)"} as any}></i>
              <div className="sb-alert-body">
                <div className="sb-alert-title">TSCĐ chưa tính KH</div>
                <div className="sb-alert-desc">3 tài sản · Tháng 6/2025</div>
              </div>
              <span className="sb-badge yellow" style={{"marginLeft":"auto","alignSelf":"flex-start","marginTop":"1px"} as any}>3</span>
            </div>
          </div>
      
          <div className="sb-block">
            <div className="sb-heading">Truy cập nhanh</div>
            <div className="sb-item"><i className="ti ti-plus"></i> Lập phiếu hạch toán</div>
            <a href="/so-quy-tien-mat?open=phieu-thu" onClick={(e) => { e.preventDefault(); setIsPhieuThuOpen(true); }} className="sb-item" style={{ textDecoration: "none" }}><i className="ti ti-receipt"></i> Lập phiếu thu</a>
            <a href="/so-quy-tien-mat?open=phieu-chi" onClick={(e) => { e.preventDefault(); setIsPhieuChiOpen(true); }} className="sb-item" style={{ textDecoration: "none" }}><i className="ti ti-receipt-2"></i> Lập phiếu chi</a>
            <div className="sb-item"><i className="ti ti-book"></i> Sổ nhật ký chung</div>
            <div className="sb-item"><i className="ti ti-scale"></i> Bảng cân đối TK</div>
          </div>
      
        </aside>
      
        {/* ── MAIN CONTENT ── */}
        <main className="content">
      
          {/* Page Header */}
          <div className="page-hdr">
            <div>
              <div className="page-title">
                WORKLIST HÔM NAY
                <span className="page-tag">G2 · DASHBOARD</span>
              </div>
              <div className="page-sub" id="date-display">KT Tổng hợp · Nguyễn Thị An · {dateStr}</div>
            </div>
            <div className="page-actions">
              <button className="btn btn-ghost"><i className="ti ti-refresh" style={{"fontSize":"13px"} as any}></i> Làm mới</button>
              <button className="btn btn-ghost"><i className="ti ti-printer" style={{"fontSize":"13px"} as any}></i> In</button>
            </div>
          </div>
      
          {/* Role Tabs */}
          <div className="role-tabs">
            <button className="rtab active" data-role="kth">KT Tổng hợp</button>
            <button className="rtab" data-role="tq">Thủ quỹ</button>
            <button className="rtab" data-role="cn">KT Công nợ</button>
            <button className="rtab" data-role="ktt">KT trưởng</button>
          </div>
      
          {/* ROW 1: 4 KPI nhanh */}
          <div className="g4">
            <div className="card t-red">
              <div className="card-label"><i className="ti ti-urgent" style={{"fontSize":"11px"} as any}></i> Việc cần xử lý</div>
              <div className="card-val red">7</div>
              <div className="card-meta"><span className="dn">3 quá hạn</span> · 4 hôm nay</div>
            </div>
            <div className="card t-yellow">
              <div className="card-label"><i className="ti ti-clock-pause" style={{"fontSize":"11px"} as any}></i> Chờ duyệt</div>
              <div className="card-val yellow">2</div>
              <div className="card-meta"><span className="wn">PC-0312 · PT-0044</span></div>
            </div>
            <div className="card t-blue">
              <div className="card-label"><i className="ti ti-file-check" style={{"fontSize":"11px"} as any}></i> CT nhập hôm nay</div>
              <div className="card-val">12</div>
              <div className="card-meta">9 đã duyệt · <span className="wn">3 nháp</span></div>
            </div>
            <div className="card t-green">
              <div className="card-label"><i className="ti ti-calendar-check" style={{"fontSize":"11px"} as any}></i> Tháng đang mở</div>
              <div className="card-val green" style={{"fontSize":"18px","paddingTop":"3px"} as any}>T6/2025</div>
              <div className="card-meta" style={{"marginTop":"3px"} as any}><span className="up">● ĐANG MỞ</span> · Deadline 15/07</div>
            </div>
          </div>
      
          {/* ROW 2: Worklist + Sidebar phải */}
          <div className="g2x1">
      
            {/* Worklist chính */}
            <div className="card">
              <div className="sec-hdr">
                <h3>Worklist cá nhân — cần xử lý hôm nay</h3>
                <a href="#">Xem tất cả →</a>
              </div>
              <div className="worklist">
      
                <div className="wl-item high">
                  <div className="wl-code r">PC-0312</div>
                  <div className="wl-body">
                    <div className="wl-title">Phiếu chi chờ duyệt cấp 2 — GĐ Lê Quốc Minh</div>
                    <div className="wl-desc">Chi phí sản xuất báo T6 · 35,000,000 VND · Đã chờ 2 ngày</div>
                  </div>
                  <div className="wl-meta">
                    <span className="wl-time">hôm qua</span>
                    <span className="pill red">Quá hạn</span>
                  </div>
                </div>
      
                <div className="wl-item high">
                  <div className="wl-code r">TU-NV002</div>
                  <div className="wl-body">
                    <div className="wl-title">Tạm ứng chưa quyết toán — Trần Văn B</div>
                    <div className="wl-desc">Tạm ứng từ 12/05 · 2,800,000 VND · 24 ngày chưa quyết toán</div>
                  </div>
                  <div className="wl-meta">
                    <span className="wl-time">24 ngày</span>
                    <span className="pill red">Nhắc nhở</span>
                  </div>
                </div>
      
                <div className="wl-item med">
                  <div className="wl-code y">HT-0158</div>
                  <div className="wl-body">
                    <div className="wl-title">Phiếu hạch toán nháp — Chi phí điện nước T6</div>
                    <div className="wl-desc">Thiếu hóa đơn đầu vào · Cần bổ sung trước khi duyệt</div>
                  </div>
                  <div className="wl-meta">
                    <span className="wl-time">hôm nay</span>
                    <span className="pill yellow">Nháp</span>
                  </div>
                </div>
      
                <div className="wl-item med">
                  <div className="wl-code y">NH-T6</div>
                  <div className="wl-body">
                    <div className="wl-title">Đối chiếu sao kê ngân hàng tháng 6</div>
                    <div className="wl-desc">MB Bank · 28 giao dịch chưa ghép · Import ngày 31/05</div>
                  </div>
                  <div className="wl-meta">
                    <span className="wl-time">09:00</span>
                    <span className="pill yellow">Chờ xử lý</span>
                  </div>
                </div>
      
                <div className="wl-item low">
                  <div className="wl-code b">KH-T6</div>
                  <div className="wl-body">
                    <div className="wl-title">Khấu hao TSCĐ tháng 6 chưa tính</div>
                    <div className="wl-desc">3 tài sản · TS001, TS008, TS014 · Cần tạo bút toán kết chuyển</div>
                  </div>
                  <div className="wl-meta">
                    <span className="wl-time">hôm nay</span>
                    <span className="pill blue">Định kỳ</span>
                  </div>
                </div>
      
                <div className="wl-item low">
                  <div className="wl-code b">PT-0044</div>
                  <div className="wl-body">
                    <div className="wl-title">Phiếu thu chờ xác nhận — Cty XYZ Truyền thông</div>
                    <div className="wl-desc">Thu QC tháng 6 · 22,000,000 VND · Đã nhận TK, chờ lập phiếu</div>
                  </div>
                  <div className="wl-meta">
                    <span className="wl-time">08:15</span>
                    <span className="pill blue">Nhắc</span>
                  </div>
                </div>
      
                <div className="wl-item done">
                  <div className="wl-code d">BTK-T5</div>
                  <div className="wl-body">
                    <div className="wl-title">Bút toán cuối kỳ tháng 5 — Kiểm tra chênh lệch</div>
                    <div className="wl-desc">KC doanh thu / chi phí · Chênh lệch +2,300 VND đã xử lý</div>
                  </div>
                  <div className="wl-meta">
                    <span className="wl-time">hôm qua</span>
                    <span className="pill gray">Đã xong</span>
                  </div>
                </div>
      
              </div>
            </div>
      
            {/* Cột phải: Tiền tồn + Công nợ */}
            <div style={{"display":"flex","flexDirection":"column","gap":"10px"} as any}>
      
              <div className="card">
                <div className="sec-hdr">
                  <h3>Quỹ &amp; Ngân hàng</h3>
                  <a href="#">Sổ quỹ →</a>
                </div>
                <div className="kpi-box">
                  <div className="kpi-box-label">Quỹ TM VND</div>
                  <div className="kpi-box-val" style={{"color":"var(--green2)"} as any}>56,320,000</div>
                  <div className="kpi-box-meta">Thu hôm nay: +0 · Chi: -0</div>
                </div>
                <div className="kpi-box">
                  <div className="kpi-box-label">TK MB Bank VND</div>
                  <div className="kpi-box-val" style={{"color":"var(--accent2)"} as any}>354,870,000</div>
                  <div className="kpi-box-meta">28 GD chưa đối chiếu</div>
                </div>
                <div className="kpi-box hi">
                  <div className="kpi-box-label">Tổng tiền tồn</div>
                  <div className="kpi-box-val" style={{"color":"var(--text)"} as any}>411,190,000</div>
                  <div className="kpi-box-meta" style={{"color":"var(--green2)"} as any}>✓ Khớp sổ cái TK 111/112</div>
                </div>
              </div>
      
              <div className="card">
                <div className="sec-hdr">
                  <h3>Công nợ phải thu</h3>
                  <a href="#">Chi tiết →</a>
                </div>
                <div className="mini-stat-list">
                  <div className="msl-row">
                    <span className="msl-name">Tổng phải thu</span>
                    <span className="msl-val">89,400,000</span>
                  </div>
                  <div className="msl-row">
                    <span className="msl-name" style={{"color":"var(--red2)"} as any}>Quá hạn</span>
                    <span className="msl-val" style={{"color":"var(--red2)"} as any}>12 HĐ</span>
                  </div>
                  <div className="msl-row">
                    <span className="msl-name">Đến hạn tuần này</span>
                    <span className="msl-val" style={{"color":"var(--yellow2)"} as any}>3 HĐ</span>
                  </div>
                </div>
                <div className="pbar-wrap">
                  <div className="pbar"><div className="pbar-fill blue" style={{"width":"0%"} as any} data-target="60"></div></div>
                  <div className="pbar-lbl"><span>5 khách hàng</span><span className="wn">60% tổng phải thu</span></div>
                </div>
              </div>
      
            </div>
          </div>
      
          {/* ROW 3: Tháng kế toán + Queue duyệt */}
          <div className="g2">
      
            <div className="card">
              <div className="sec-hdr">
                <h3>Trạng thái tháng kế toán 2025</h3>
                <a href="#">Quản lý →</a>
              </div>
              <div className="month-grid">
                <div className="month-cell locked"><div className="mc-label">T1</div><div className="mc-status">Đã khóa</div></div>
                <div className="month-cell locked"><div className="mc-label">T2</div><div className="mc-status">Đã khóa</div></div>
                <div className="month-cell locked"><div className="mc-label">T3</div><div className="mc-status">Đã khóa</div></div>
                <div className="month-cell locked"><div className="mc-label">T4</div><div className="mc-status">Đã khóa</div></div>
                <div className="month-cell locked"><div className="mc-label">T5</div><div className="mc-status">Đã khóa</div></div>
                <div className="month-cell open"><div className="mc-label">T6 ◀</div><div className="mc-status">Đang mở</div></div>
                <div className="month-cell future"><div className="mc-label">T7</div><div className="mc-status">—</div></div>
                <div className="month-cell future"><div className="mc-label">T8</div><div className="mc-status">—</div></div>
                <div className="month-cell future"><div className="mc-label">T9</div><div className="mc-status">—</div></div>
                <div className="month-cell future"><div className="mc-label">T10</div><div className="mc-status">—</div></div>
                <div className="month-cell future"><div className="mc-label">T11</div><div className="mc-status">—</div></div>
                <div className="month-cell future"><div className="mc-label">T12</div><div className="mc-status">—</div></div>
              </div>
              <div style={{"marginTop":"10px","display":"flex","gap":"18px","fontFamily":"var(--mono)","fontSize":"10px","color":"var(--text3)"} as any}>
                <span><span style={{"color":"var(--green2)"} as any}>●</span> Đã khóa: 5</span>
                <span><span style={{"color":"var(--accent2)"} as any}>●</span> Đang mở: T6/2025</span>
                <span><span style={{"color":"var(--text3)"} as any}>●</span> Chưa mở: 6</span>
                <span style={{"marginLeft":"auto","color":"var(--text3)"} as any}>Năm tài chính 2025</span>
              </div>
            </div>
      
            <div className="card">
              <div className="sec-hdr">
                <h3>Phiếu đang chờ duyệt</h3>
                <a href="#">Xem queue →</a>
              </div>
              <div className="queue-list">
                <div className="q-row">
                  <div className="q-num" style={{"color":"var(--red2)"} as any}>PC-0312</div>
                  <div className="q-desc">Chi CP sản xuất báo T6</div>
                  <div className="q-amt">35,000,000</div>
                  <div className="q-age" style={{"color":"var(--red2)"} as any}>2 ngày</div>
                </div>
                <div className="q-row">
                  <div className="q-num" style={{"color":"var(--yellow2)"} as any}>PT-0044</div>
                  <div className="q-desc">Thu QC — Cty XYZ Truyền thông</div>
                  <div className="q-amt">22,000,000</div>
                  <div className="q-age">hôm nay</div>
                </div>
                <div className="q-row">
                  <div className="q-num" style={{"color":"var(--text2)"} as any}>UNC-018</div>
                  <div className="q-desc">Chuyển khoản NCC Nhà in Tiến Bộ</div>
                  <div className="q-amt">18,500,000</div>
                  <div className="q-age">hôm nay</div>
                </div>
              </div>
              <div style={{"marginTop":"10px","paddingTop":"8px","borderTop":"1px solid var(--border)","fontFamily":"var(--mono)","fontSize":"10.5px","color":"var(--text3)"} as any}>
                Tổng: <span style={{"color":"var(--yellow2)","fontWeight":"600"} as any}>75,500,000 VND</span>
                 ·  Người ký: <span style={{"color":"var(--text2)"} as any}>GĐ Lê Quốc Minh</span>
              </div>
            </div>
      
          </div>
      
        </main>
      </div>
      
      {/* ═══════════════════════ STATUS BAR ═══════════════════════ */}
      <div className="statusbar">
        <div className="sb-seg"><span className="sb-hi">KT Tổng hợp</span></div>
        <div className="sb-seg">Tháng: <span className="sb-b">T6/2025 ĐANG MỞ</span></div>
        <div className="sb-seg">TK 111/112: <span className="sb-g">Cân bằng ✓</span></div>
        <div className="sb-seg">CT hôm nay: <span className="sb-hi">12</span> · Nháp: <span className="sb-y">3</span></div>
        <div className="sb-seg">Chờ duyệt: <span className="sb-r">2 phiếu</span></div>
        <div className="sb-seg">Phải trả quá hạn: <span className="sb-r">42.1 Tr</span></div>
        <div className="sb-seg">USD/VND: <span className="sb-b">25,840</span></div>
        <div className="sb-seg">
          <div className="live-dot"></div>
          <span id="sb-clock">{timeStr}</span>
        </div>
      </div>
      
      </div>{/* .shell */}
      
      
      
    <PhieuThuPopup isOpen={isPhieuThuOpen} onClose={() => setIsPhieuThuOpen(false)} />
      <PhieuChiPopup isOpen={isPhieuChiOpen} onClose={() => setIsPhieuChiOpen(false)} />
    </>
  );
}
