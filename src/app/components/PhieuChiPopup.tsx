/* eslint-disable no-undef */
"use client";

import { useEffect } from "react";
import "./popups.css";

declare let pcAddChiTiet: any;
declare let pcDelChiTiet: any;
declare let pcAddTK: any;
declare let pcDelTK: any;
declare let pcCalcTK: any;
declare let pcCalcTotal: any;
declare let renum: any;
declare let fmtMoney: any;
declare let n2w: any;
declare let pcSaveDraft: any;
declare let pcSubmit: any;
declare let pcResetForm: any;
declare let printPhieuChi: any;

interface PhieuChiPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PhieuChiPopup({ isOpen, onClose }: PhieuChiPopupProps) {
  useEffect(() => {
    if (!isOpen) return;

    let ctCount = 1;
    let tkCount = 1;

    const TK_NO_CHI = `<option value="331">331 — Phải trả NCC</option><option value="621">621 — CP NVL TT</option><option value="622">622 — CP NC TT</option><option value="627">627 — CP SXC</option><option value="641">641 — CP bán hàng</option><option value="642">642 — CP QLDN</option><option value="141">141 — Tạm ứng</option><option value="211">211 — TSCĐ HH</option><option value="811">811 — CP khác</option>`;
    const TK_CO_CHI = `<option value="111">111 — Tiền mặt</option><option value="112">112 — Tiền gửi NH</option><option value="113">113 — Tiền đang CK</option>`;
    const KM_CP = `<option value="">— Chọn —</option><option value="621">621 — CP NVL TT</option><option value="622">622 — CP NC TT</option><option value="627">627 — CP SXC</option><option value="641">641 — CP bán hàng</option><option value="642">642 — CP QLDN</option><option value="811">811 — CP khác</option>`;

    (window as any).fmtMoney = (inp: HTMLInputElement) => {
      const raw = inp.value.replace(/[^\d]/g, "");
      inp.value = raw ? parseInt(raw).toLocaleString("vi-VN") : "";
    };

    (window as any).renum = (id: string) => {
      document.querySelectorAll("#" + id + " tr").forEach((r: any, i) => {
        if (r.cells[0]) r.cells[0].textContent = (i + 1).toString();
      });
    };

    (window as any).n2w = (n: number) => {
      if (!n) return "Không đồng";
      const u = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
      const t = [
        "mười",
        "mười một",
        "mười hai",
        "mười ba",
        "mười bốn",
        "mười lăm",
        "mười sáu",
        "mười bảy",
        "mười tám",
        "mười chín",
      ];
      function g(x: number) {
        if (!x) return "";
        const h = Math.floor(x / 100);
        const tens = Math.floor((x % 100) / 10);
        const ones = x % 10;
        let s = "";
        if (h) s += u[h] + " trăm ";
        if (tens === 1) s += t[ones] + " ";
        else if (tens > 1) {
          s += u[tens] + " mươi ";
          s += (ones === 5 ? "lăm" : ones ? u[ones] : "") + " ";
        } else if (ones && h) s += "lẻ " + u[ones] + " ";
        else if (ones) s += u[ones] + " ";
        return s;
      }
      const B = Math.floor(n / 1e9);
      const M = Math.floor((n % 1e9) / 1e6);
      const K = Math.floor((n % 1e6) / 1e3);
      const R = n % 1e3;
      let r = "";
      if (B) r += g(B) + "tỷ ";
      if (M) r += g(M) + "triệu ";
      if (K) r += g(K) + "nghìn ";
      if (R) r += g(R);
      r = r.trim();
      return r.charAt(0).toUpperCase() + r.slice(1) + " đồng";
    };

    (window as any).toast = (msg: string, type: string) => {
      const c = {
        green: "var(--green2)",
        yellow: "var(--yellow)",
        blue: "var(--accent2)",
        red: "var(--red2)",
        orange: "var(--chi2)",
      };
      const el = document.createElement("div");
      el.style.cssText = `position:fixed;bottom:24px;right:20px;z-index:9999;
        background:var(--bg3);border:1px solid var(--border2);
        border-left:3px solid ${(c as any)[type] || c.green};border-radius:8px;
        padding:10px 16px;font-size:12.5px;color:var(--text);font-family:var(--font);
        box-shadow:0 8px 32px rgba(0,0,0,0.5);
        transform:translateX(120%);transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1);max-width:300px;`;
      el.textContent = msg;
      document.body.appendChild(el);
      requestAnimationFrame(() => {
        el.style.transform = "translateX(0)";
      });
      setTimeout(() => {
        el.style.transform = "translateX(120%)";
        setTimeout(() => el.remove(), 350);
      }, 2800);
    };

    (window as any).pcAddChiTiet = () => {
      ctCount++;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="center" style="color:var(--text3);font-size:11px;font-family:var(--mono)">${ctCount}</td>
        <td><input class="pp-td-input" placeholder="Nội dung chi tiền…"></td>
        <td><select class="pp-td-select">${KM_CP}</select></td>
        <td><input class="pp-td-input mono" placeholder="0"></td>
        <td><input class="pp-td-input" placeholder=""></td>
        <td class="center"><button class="pp-row-del">×</button></td>`;
      
      const amountInput = tr.querySelectorAll("input")[1];
      if (amountInput) {
        amountInput.addEventListener("input", (e: any) => {
          (window as any).fmtMoney(e.currentTarget);
          (window as any).pcCalcTotal();
        });
      }

      const delBtn = tr.querySelector(".pp-row-del");
      if (delBtn) {
        delBtn.addEventListener("click", (e: any) => {
          (window as any).pcDelChiTiet(e.currentTarget);
        });
      }

      const body = document.getElementById("pcChiTietBody");
      if (body) body.appendChild(tr);
    };

    (window as any).pcDelChiTiet = (btn: HTMLElement) => {
      const rows = document.querySelectorAll("#pcChiTietBody tr");
      if (rows.length <= 1) {
        const row = btn.closest("tr");
        if (row) {
          row.querySelectorAll("input").forEach((i) => (i.value = ""));
        }
        (window as any).pcCalcTotal();
        return;
      }
      btn.closest("tr")?.remove();
      (window as any).renum("pcChiTietBody");
      (window as any).pcCalcTotal();
    };

    (window as any).pcAddTK = () => {
      tkCount++;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="center" style="color:var(--text3);font-size:11px;font-family:var(--mono)">${tkCount}</td>
        <td><select class="pp-td-select">${TK_NO_CHI}</select></td>
        <td><select class="pp-td-select">${TK_CO_CHI}</select></td>
        <td><input class="pp-td-input" placeholder="NCC001"></td>
        <td><input class="pp-td-input mono" placeholder="0"></td>
        <td><input class="pp-td-input mono" placeholder="0"></td>
        <td class="center"><button class="pp-row-del">×</button></td>`;

      const inputs = tr.querySelectorAll("input");
      const inputNo = inputs[1];
      const inputCo = inputs[2];

      const onInputHandler = (e: any) => {
        (window as any).fmtMoney(e.currentTarget);
        (window as any).pcCalcTK();
      };

      if (inputNo) inputNo.addEventListener("input", onInputHandler);
      if (inputCo) inputCo.addEventListener("input", onInputHandler);

      const delBtn = tr.querySelector(".pp-row-del");
      if (delBtn) {
        delBtn.addEventListener("click", (e: any) => {
          (window as any).pcDelTK(e.currentTarget);
        });
      }

      const body = document.getElementById("pcTKBody");
      if (body) body.appendChild(tr);
    };

    (window as any).pcDelTK = (btn: HTMLElement) => {
      const rows = document.querySelectorAll("#pcTKBody tr");
      if (rows.length <= 1) {
        const row = btn.closest("tr");
        if (row) {
          row.querySelectorAll("input").forEach((i) => (i.value = ""));
        }
        (window as any).pcCalcTK();
        return;
      }
      btn.closest("tr")?.remove();
      (window as any).renum("pcTKBody");
      (window as any).pcCalcTK();
    };

    (window as any).pcCalcTK = () => {
      let no = 0;
      let co = 0;
      document.querySelectorAll("#pcTKBody tr").forEach((r: any) => {
        const inpNo = r.cells[4]?.querySelector("input");
        const inpCo = r.cells[5]?.querySelector("input");
        if (inpNo) no += parseInt(inpNo.value.replace(/[^\d]/g, "")) || 0;
        if (inpCo) co += parseInt(inpCo.value.replace(/[^\d]/g, "")) || 0;
      });

      const noEl = document.getElementById("pcTongNo");
      const coEl = document.getElementById("pcTongCo");
      const tagEl = document.getElementById("pcBalanceTag");

      if (noEl) noEl.textContent = no.toLocaleString("vi-VN");
      if (coEl) coEl.textContent = co.toLocaleString("vi-VN");

      if (tagEl) {
        if (no === 0 && co === 0) {
          if (noEl) noEl.style.color = "var(--text2)";
          if (coEl) coEl.style.color = "var(--text2)";
          tagEl.className = "tk-balance-tag";
          tagEl.textContent = "";
        } else if (no === co) {
          if (noEl) noEl.style.color = "var(--text2)";
          if (coEl) coEl.style.color = "var(--text2)";
          tagEl.className = "tk-balance-tag ok";
          tagEl.textContent = "✓ Cân bằng";
        } else {
          if (noEl) noEl.style.color = "var(--red2)";
          if (coEl) coEl.style.color = "var(--green2)";
          tagEl.className = "tk-balance-tag warn";
          tagEl.textContent =
            "⚠ Lệch " + Math.abs(no - co).toLocaleString("vi-VN");
        }
      }
    };

    (window as any).pcCalcTotal = () => {
      let total = 0;
      document.querySelectorAll("#pcChiTietBody tr").forEach((r: any) => {
        const inp = r.cells[3]?.querySelector("input");
        if (inp) total += parseInt(inp.value.replace(/[^\d]/g, "")) || 0;
      });
      const pcTongHang = document.getElementById("pcTongHang");
      const pcThanhTien = document.getElementById("pcThanhTien");
      const pcBangChu = document.getElementById("pcBangChu");
      if (pcTongHang) pcTongHang.textContent = total.toLocaleString("vi-VN");
      if (pcThanhTien) pcThanhTien.textContent = total.toLocaleString("vi-VN");
      if (pcBangChu) pcBangChu.textContent = (window as any).n2w(total);
    };

    (window as any).pcSaveDraft = () => {
      const b = document.getElementById("pcStatus");
      if (b) {
        b.className = "pp-status-badge pending";
        b.textContent = "CHỜ DUYỆT";
      }
      (window as any).toast("💾 Đã lưu nháp phiếu chi", "yellow");
    };

    (window as any).pcSubmit = () => {
      const b = document.getElementById("pcStatus");
      if (b) {
        b.className = "pp-status-badge done";
        b.textContent = "ĐÃ GHI SỔ";
      }
      const seq = String(Math.floor(Math.random() * 900) + 100);
      const el = document.getElementById("pcSoPhieu");
      if (el) el.textContent = "PC-2025-" + seq;
      (window as any).toast("✔ Ghi sổ phiếu chi thành công", "orange");
    };

    (window as any).pcResetForm = () => {
      if (!confirm("Xoá trắng toàn bộ dữ liệu phiếu chi?")) return;
      ["pcNguoiNhan", "pcDonVi", "pcTKNH", "pcMaNCC", "pcDienGiai"].forEach((id) => {
        const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement;
        if (el) el.value = "";
      });
      document.querySelectorAll("#pcChiTietBody input, #pcTKBody input").forEach((i) => {
        (i as HTMLInputElement).value = "";
      });
      (window as any).pcCalcTotal();
      (window as any).pcCalcTK();
      const b = document.getElementById("pcStatus");
      if (b) {
        b.className = "pp-status-badge draft";
        b.textContent = "NHÁP";
      }
      const el = document.getElementById("pcSoPhieu");
      if (el) el.textContent = "PC-2025-____";
    };

    (window as any).printPhieuChi = () => {
      (window as any).toast("🖨 Đang chuẩn bị file in…", "blue");
    };

    // Initial calculations
    (window as any).pcCalcTotal();
    (window as any).pcCalcTK();

    // Escape listener
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      // Clean up
      delete (window as any).fmtMoney;
      delete (window as any).renum;
      delete (window as any).n2w;
      delete (window as any).toast;
      delete (window as any).pcAddChiTiet;
      delete (window as any).pcDelChiTiet;
      delete (window as any).pcAddTK;
      delete (window as any).pcDelTK;
      delete (window as any).pcCalcTK;
      delete (window as any).pcCalcTotal;
      delete (window as any).pcSaveDraft;
      delete (window as any).pcSubmit;
      delete (window as any).pcResetForm;
      delete (window as any).printPhieuChi;
    };
  }, [isOpen, onClose]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={`popup-overlay ${isOpen ? "open" : ""}`}
      id="phieuChiOverlay"
      onClick={handleOverlayClick}
    >
      <div className="popup-panel">
        {/* HEADER */}
        <div className="pp-header">
          <div className="pp-header-left">
            <div className="pp-icon">💸</div>
            <div>
              <div className="pp-title">
                Phiếu Chi
                <span className="pp-tag">PC</span>
                <span className="pp-status-badge draft" id="pcStatus">
                  NHÁP
                </span>
              </div>
              <div
                style={
                  {
                    fontSize: "10px",
                    color: "var(--text3)",
                    marginTop: "2px",
                    fontFamily: "var(--mono)",
                  } as any
                }
              >
                Số:{" "}
                <span id="pcSoPhieu" style={{ color: "var(--chi2)" } as any}>
                  PC-2025-____
                </span>
              </div>
            </div>
          </div>
          <div className="pp-header-right">
            <button
              className="pp-btn pp-btn-ghost"
              onClick={() => {
                printPhieuChi();
              }}
            >
              🖨 In
            </button>
            <button className="pp-close" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        {/* BODY */}
        <div className="pp-body">
          {/* ROW 1: fields + total */}
          <div
            style={
              {
                display: "grid",
                gridTemplateColumns: "1fr 220px",
                gap: "14px",
                marginBottom: "12px",
              } as any
            }
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" } as any}
            >
              <div
                style={
                  {
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: "10px",
                  } as any
                }
              >
                <div>
                  <div className="pp-label">
                    Ngày chi <span className="req">*</span>
                  </div>
                  <input
                    className="pp-input"
                    type="date"
                    id="pcNgayChi"
                    defaultValue="2025-05-31"
                  />
                </div>
                <div>
                  <div className="pp-label">Hình thức</div>
                  <select className="pp-select" id="pcLoai">
                    <option value="TM">Tiền mặt</option>
                    <option value="NH">Chuyển khoản</option>
                    <option value="CK">Séc</option>
                    <option value="TU">Tạm ứng</option>
                  </select>
                </div>
                <div>
                  <div className="pp-label">Tài khoản NH</div>
                  <input
                    className="pp-input mono"
                    id="pcTKNH"
                    placeholder="Số TK (nếu CK/NH)"
                  />
                </div>
              </div>

              <div
                style={
                  {
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "10px",
                  } as any
                }
              >
                <div>
                  <div className="pp-label">
                    Người nhận <span className="req">*</span>
                  </div>
                  <input
                    className="pp-input"
                    id="pcNguoiNhan"
                    placeholder="Họ tên người nhận tiền"
                  />
                </div>
                <div>
                  <div className="pp-label">Đơn vị / Nhà cung cấp</div>
                  <input
                    className="pp-input"
                    id="pcDonVi"
                    placeholder="Tên đơn vị / NCC"
                  />
                </div>
              </div>

              <div
                style={
                  {
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "10px",
                  } as any
                }
              >
                <div>
                  <div className="pp-label">Mã đối tượng</div>
                  <input
                    className="pp-input mono"
                    id="pcMaNCC"
                    placeholder="NCC001 / NV002…"
                  />
                </div>
                <div>
                  <div className="pp-label">Bộ phận / Dự án</div>
                  <select className="pp-select" id="pcBoPhan">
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

            <div className="pp-total-box">
              <div className="pp-total-row">
                <span className="lbl">Tổng tiền hàng</span>
                <span className="val" id="pcTongHang">
                  0
                </span>
              </div>
              <div className="pp-total-sep2"></div>
              <div className="pp-total-row grand">
                <span className="lbl">Số tiền chi</span>
                <span className="val" id="pcThanhTien">
                  0
                </span>
              </div>
              <div className="pp-bangchu">
                Bằng chữ: <span id="pcBangChu">Không đồng</span>
              </div>
            </div>
          </div>

          {/* Diễn giải */}
          <div style={{ marginBottom: "4px" } as any}>
            <div className="pp-label">
              Diễn giải <span className="req">*</span>
            </div>
            <textarea
              className="pp-textarea"
              id="pcDienGiai"
              placeholder="Nội dung diễn giải phiếu chi…"
            ></textarea>
          </div>

          {/* CHI TIẾT */}
          <div className="pp-section">
            <div className="pp-section-label">Chi tiết</div>
            <div className="pp-section-line"></div>
          </div>
          <div className="pp-table-wrap">
            <table className="pp-table">
              <thead>
                <tr>
                  <th style={{ width: "32px", textAlign: "center" } as any}>#</th>
                  <th>Nội dung chi</th>
                  <th style={{ width: "150px" } as any}>Khoản mục CP</th>
                  <th className="right" style={{ width: "150px" } as any}>
                    Số tiền (VNĐ)
                  </th>
                  <th style={{ width: "110px" } as any}>Ghi chú</th>
                  <th style={{ width: "36px" } as any}></th>
                </tr>
              </thead>
              <tbody id="pcChiTietBody">
                <tr>
                  <td
                    className="center"
                    style={
                      {
                        color: "var(--text3)",
                        fontSize: "11px",
                        fontFamily: "var(--mono)",
                      } as any
                    }
                  >
                    1
                  </td>
                  <td>
                    <input className="pp-td-input" placeholder="Nội dung chi tiền…" />
                  </td>
                  <td>
                    <select className="pp-td-select">
                      <option value="">— Chọn —</option>
                      <option value="621">621 — CP NVL TT</option>
                      <option value="622">622 — CP NC TT</option>
                      <option value="627">627 — CP SXC</option>
                      <option value="641">641 — CP bán hàng</option>
                      <option value="642">642 — CP QLDN</option>
                      <option value="811">811 — CP khác</option>
                    </select>
                  </td>
                  <td>
                    <input
                      className="pp-td-input mono"
                      placeholder="0"
                      onInput={(e: any) => {
                        fmtMoney(e.currentTarget);
                        pcCalcTotal();
                      }}
                    />
                  </td>
                  <td>
                    <input className="pp-td-input" placeholder="" />
                  </td>
                  <td className="center">
                    <button
                      className="pp-row-del"
                      onClick={(e: any) => {
                        pcDelChiTiet(e.currentTarget);
                      }}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
            <div
              className="pp-add-row"
              onClick={() => {
                pcAddChiTiet();
              }}
            >
              <span style={{ fontSize: "15px" } as any}>＋</span> Thêm dòng
            </div>
          </div>

          {/* TÀI KHOẢN KẾ TOÁN */}
          <div className="pp-section">
            <div className="pp-section-label">Tài khoản kế toán</div>
            <div className="pp-section-line"></div>
          </div>
          <div className="pp-table-wrap">
            <table className="pp-table">
              <thead>
                <tr>
                  <th style={{ width: "32px", textAlign: "center" } as any}>#</th>
                  <th style={{ width: "165px" } as any}>TK Nợ</th>
                  <th style={{ width: "165px" } as any}>TK Có</th>
                  <th>Mã đối tượng</th>
                  <th className="right" style={{ width: "125px" } as any}>
                    Số tiền Nợ
                  </th>
                  <th className="right" style={{ width: "125px" } as any}>
                    Số tiền Có
                  </th>
                  <th style={{ width: "36px" } as any}></th>
                </tr>
              </thead>
              <tbody id="pcTKBody">
                <tr>
                  <td
                    className="center"
                    style={
                      {
                        color: "var(--text3)",
                        fontSize: "11px",
                        fontFamily: "var(--mono)",
                      } as any
                    }
                  >
                    1
                  </td>
                  <td>
                    <select className="pp-td-select">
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
                  <td>
                    <select className="pp-td-select">
                      <option value="111">111 — Tiền mặt</option>
                      <option value="112">112 — Tiền gửi NH</option>
                      <option value="113">113 — Tiền đang CK</option>
                    </select>
                  </td>
                  <td>
                    <input className="pp-td-input" placeholder="NCC001" />
                  </td>
                  <td>
                    <input
                      className="pp-td-input mono"
                      placeholder="0"
                      onInput={(e: any) => {
                        fmtMoney(e.currentTarget);
                        pcCalcTK();
                      }}
                    />
                  </td>
                  <td>
                    <input
                      className="pp-td-input mono"
                      placeholder="0"
                      onInput={(e: any) => {
                        fmtMoney(e.currentTarget);
                        pcCalcTK();
                      }}
                    />
                  </td>
                  <td className="center">
                    <button
                      className="pp-row-del"
                      onClick={(e: any) => {
                        pcDelTK(e.currentTarget);
                      }}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
            <div
              className="pp-add-row"
              onClick={() => {
                pcAddTK();
              }}
            >
              <span style={{ fontSize: "15px" } as any}>＋</span> Thêm dòng
            </div>
            <div className="tk-total-bar">
              <div className="tk-total-side">
                <span className="tk-total-lbl">Tổng Nợ</span>
                <span
                  className="tk-total-val"
                  id="pcTongNo"
                  style={{ color: "var(--text2)" } as any}
                >
                  0
                </span>
              </div>
              <div className="tk-total-sep"></div>
              <div className="tk-total-side">
                <span className="tk-total-lbl">Tổng Có</span>
                <span
                  className="tk-total-val"
                  id="pcTongCo"
                  style={{ color: "var(--text2)" } as any}
                >
                  0
                </span>
              </div>
              <span className="tk-balance-tag" id="pcBalanceTag"></span>
            </div>
          </div>

          {/* CHỮ KÝ */}
          <div className="pp-section" style={{ marginTop: "20px" } as any}>
            <div className="pp-section-label">Ký duyệt</div>
            <div className="pp-section-line"></div>
          </div>
          <div className="pp-sign-row">
            <div className="pp-sign-box">
              <div className="pp-sign-title">Thủ quỹ</div>
              <div className="pp-sign-sub">(Ký, ghi rõ họ tên)</div>
              <div className="pp-sign-line"></div>
              <div className="pp-sign-name">Nguyễn Thị Hoa</div>
            </div>
            <div className="pp-sign-box">
              <div className="pp-sign-title">Kế toán trưởng</div>
              <div className="pp-sign-sub">(Ký, ghi rõ họ tên)</div>
              <div className="pp-sign-line"></div>
              <div className="pp-sign-name"></div>
            </div>
            <div className="pp-sign-box">
              <div className="pp-sign-title">Giám đốc</div>
              <div className="pp-sign-sub">(Ký, đóng dấu)</div>
              <div className="pp-sign-line"></div>
              <div className="pp-sign-name"></div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="pp-footer">
          <button
            className="pp-btn pp-btn-danger"
            onClick={() => {
              pcResetForm();
            }}
          >
            🗑 Xoá trắng
          </button>
          <div className="pp-footer-right">
            <button className="pp-btn pp-btn-ghost" onClick={onClose}>
              Huỷ
            </button>
            <button
              className="pp-btn pp-btn-warn"
              onClick={() => {
                pcSaveDraft();
              }}
            >
              💾 Lưu nháp
            </button>
            <button
              className="pp-btn pp-btn-chi"
              onClick={() => {
                pcSubmit();
              }}
            >
              ✔ Ghi sổ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
