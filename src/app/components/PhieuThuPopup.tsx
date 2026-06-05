/* eslint-disable no-undef */
"use client";

import { useEffect } from "react";
import "./popups.css";

declare let addChiTiet: any;
declare let delChiTiet: any;
declare let addTK: any;
declare let delTK: any;
declare let calcTK: any;
declare let renum: any;
declare let fmtMoney: any;
declare let calcTotal: any;
declare let n2w: any;
declare let saveDraft: any;
declare let submitPhieu: any;
declare let resetForm: any;
declare let printPhieuThu: any;

interface PhieuThuPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PhieuThuPopup({ isOpen, onClose }: PhieuThuPopupProps) {
  useEffect(() => {
    if (!isOpen) return;

    // Register global functions for inline HTML event handlers
    let ctCount = 1;
    let tkCount = 1;
    const TK_NO = `<option value="111">111 — Tiền mặt</option><option value="112">112 — Tiền gửi NH</option><option value="113">113 — Tiền đang CK</option>`;
    const TK_CO = `<option value="131">131 — Phải thu KH</option><option value="511">511 — DT bán hàng</option><option value="515">515 — DT tài chính</option><option value="711">711 — Thu nhập khác</option><option value="411">411 — Vốn góp CSH</option><option value="336">336 — Phải trả nội bộ</option>`;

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

    (window as any).calcTotal = () => {
      let total = 0;
      document.querySelectorAll("#ptChiTietBody tr").forEach((r: any) => {
        const inp = r.cells[2]?.querySelector("input");
        if (inp) total += parseInt(inp.value.replace(/[^\d]/g, "")) || 0;
      });
      const ptTongHang = document.getElementById("ptTongHang");
      const ptThanhTien = document.getElementById("ptThanhTien");
      const ptBangChu = document.getElementById("ptBangChu");
      if (ptTongHang) ptTongHang.textContent = total.toLocaleString("vi-VN");
      if (ptThanhTien) ptThanhTien.textContent = total.toLocaleString("vi-VN");
      if (ptBangChu) ptBangChu.textContent = (window as any).n2w(total);
    };

    (window as any).addChiTiet = () => {
      ctCount++;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="center" style="color:var(--text3);font-size:11px;font-family:var(--mono)">${ctCount}</td>
        <td><input class="pp-td-input" placeholder="Nội dung thu tiền…"></td>
        <td><input class="pp-td-input mono" placeholder="0"></td>
        <td><input class="pp-td-input" placeholder=""></td>
        <td class="center"><button class="pp-row-del">×</button></td>`;
      
      const inputs = tr.querySelectorAll("input");
      const amountInput = inputs[1];
      if (amountInput) {
        amountInput.addEventListener("input", (e: any) => {
          (window as any).fmtMoney(e.currentTarget);
          (window as any).calcTotal();
        });
      }

      const delBtn = tr.querySelector(".pp-row-del");
      if (delBtn) {
        delBtn.addEventListener("click", (e: any) => {
          (window as any).delChiTiet(e.currentTarget);
        });
      }

      const body = document.getElementById("ptChiTietBody");
      if (body) body.appendChild(tr);
    };

    (window as any).delChiTiet = (btn: HTMLElement) => {
      const rows = document.querySelectorAll("#ptChiTietBody tr");
      if (rows.length <= 1) {
        const row = btn.closest("tr");
        if (row) {
          row.querySelectorAll("input").forEach((i) => (i.value = ""));
        }
        (window as any).calcTotal();
        return;
      }
      btn.closest("tr")?.remove();
      (window as any).renum("ptChiTietBody");
      (window as any).calcTotal();
    };

    (window as any).calcTK = () => {
      let no = 0;
      let co = 0;
      document.querySelectorAll("#ptTKBody tr").forEach((r: any) => {
        const inpNo = r.cells[4]?.querySelector("input");
        const inpCo = r.cells[5]?.querySelector("input");
        if (inpNo) no += parseInt(inpNo.value.replace(/[^\d]/g, "")) || 0;
        if (inpCo) co += parseInt(inpCo.value.replace(/[^\d]/g, "")) || 0;
      });

      const noEl = document.getElementById("tkTongNo");
      const coEl = document.getElementById("tkTongCo");
      const tagEl = document.getElementById("tkBalanceTag");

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
          const diff = Math.abs(no - co).toLocaleString("vi-VN");
          tagEl.textContent = `⚠ Lệch ${diff}`;
        }
      }
    };

    (window as any).addTK = () => {
      tkCount++;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="center" style="color:var(--text3);font-size:11px;font-family:var(--mono)">${tkCount}</td>
        <td><select class="pp-td-select">${TK_NO}</select></td>
        <td><select class="pp-td-select">${TK_CO}</select></td>
        <td><input class="pp-td-input" placeholder="KH001"></td>
        <td><input class="pp-td-input mono" placeholder="0"></td>
        <td><input class="pp-td-input mono" placeholder="0"></td>
        <td class="center"><button class="pp-row-del">×</button></td>`;

      const inputs = tr.querySelectorAll("input");
      const inputNo = inputs[1];
      const inputCo = inputs[2];
      
      const onInputHandler = (e: any) => {
        (window as any).fmtMoney(e.currentTarget);
        (window as any).calcTK();
      };

      if (inputNo) inputNo.addEventListener("input", onInputHandler);
      if (inputCo) inputCo.addEventListener("input", onInputHandler);

      const delBtn = tr.querySelector(".pp-row-del");
      if (delBtn) {
        delBtn.addEventListener("click", (e: any) => {
          (window as any).delTK(e.currentTarget);
        });
      }

      const body = document.getElementById("ptTKBody");
      if (body) body.appendChild(tr);
    };

    (window as any).delTK = (btn: HTMLElement) => {
      const rows = document.querySelectorAll("#ptTKBody tr");
      if (rows.length <= 1) {
        const row = btn.closest("tr");
        if (row) {
          row.querySelectorAll("input").forEach((i) => (i.value = ""));
        }
        (window as any).calcTK();
        return;
      }
      btn.closest("tr")?.remove();
      (window as any).renum("ptTKBody");
      (window as any).calcTK();
    };

    (window as any).toast = (msg: string, type: string) => {
      const c = {
        green: "var(--green2)",
        yellow: "var(--yellow)",
        blue: "var(--accent2)",
        red: "var(--red2)",
      };
      const el = document.createElement("div");
      el.style.cssText = `position:fixed;bottom:90px;right:20px;z-index:9999;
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

    (window as any).saveDraft = () => {
      const b = document.getElementById("ptStatus");
      if (b) {
        b.className = "pp-status-badge pending";
        b.textContent = "CHỜ DUYỆT";
      }
      (window as any).toast("💾 Đã lưu nháp phiếu thu", "yellow");
    };

    (window as any).submitPhieu = () => {
      const b = document.getElementById("ptStatus");
      if (b) {
        b.className = "pp-status-badge done";
        b.textContent = "ĐÃ GHI SỔ";
      }
      (window as any).toast("✔ Ghi sổ thành công", "green");
    };

    (window as any).resetForm = () => {
      if (!confirm("Xoá trắng toàn bộ dữ liệu?")) return;
      ["ptNguoiNop", "ptDonVi", "ptTKNH", "ptDienGiai"].forEach((id) => {
        const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement;
        if (el) el.value = "";
      });
      document.querySelectorAll("#ptChiTietBody input, #ptTKBody input").forEach((i) => {
        (i as HTMLInputElement).value = "";
      });
      (window as any).calcTotal();
      (window as any).calcTK();
      const b = document.getElementById("ptStatus");
      if (b) {
        b.className = "pp-status-badge draft";
        b.textContent = "NHÁP";
      }
    };

    (window as any).printPhieuThu = () => {
      (window as any).toast("🖨 Đang chuẩn bị file in…", "blue");
    };

    // Initial calculations
    (window as any).calcTotal();
    (window as any).calcTK();

    // Escape key listener to close popup
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      // Clean up window bindings
      delete (window as any).fmtMoney;
      delete (window as any).renum;
      delete (window as any).n2w;
      delete (window as any).calcTotal;
      delete (window as any).addChiTiet;
      delete (window as any).delChiTiet;
      delete (window as any).calcTK;
      delete (window as any).addTK;
      delete (window as any).delTK;
      delete (window as any).toast;
      delete (window as any).saveDraft;
      delete (window as any).submitPhieu;
      delete (window as any).resetForm;
      delete (window as any).printPhieuThu;
    };
  }, [isOpen, onClose]);

  // Click on background overlay closes the modal
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={`popup-overlay ${isOpen ? "open" : ""}`}
      id="phieuThuOverlay"
      onClick={handleOverlayClick}
    >
      <div className="popup-panel">
        {/* HEADER */}
        <div className="pp-header">
          <div className="pp-header-left">
            <div className="pp-icon">💵</div>
            <div>
              <div className="pp-title">
                Phiếu Thu
                <span className="pp-tag">PT</span>
                <span className="pp-status-badge draft" id="ptStatus">
                  NHÁP
                </span>
              </div>
            </div>
          </div>
          <div className="pp-header-right">
            <button
              className="pp-btn pp-btn-ghost"
              onClick={() => {
                printPhieuThu();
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
          {/* Hàng trên: fields trái + tổng tiền phải */}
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
                    Ngày thu <span className="req">*</span>
                  </div>
                  <input
                    className="pp-input"
                    type="date"
                    id="ptNgayThu"
                    defaultValue="2025-05-31"
                  />
                </div>
                <div>
                  <div className="pp-label">Loại phiếu</div>
                  <select className="pp-select" id="ptLoai">
                    <option value="TM">Tiền mặt</option>
                    <option value="NH">Chuyển khoản</option>
                    <option value="CK">Séc</option>
                  </select>
                </div>
                <div>
                  <div className="pp-label">Tài khoản NH</div>
                  <input
                    className="pp-input mono"
                    id="ptTKNH"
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
                    Người nộp <span className="req">*</span>
                  </div>
                  <input
                    className="pp-input"
                    id="ptNguoiNop"
                    placeholder="Họ tên người nộp tiền"
                  />
                </div>
                <div>
                  <div className="pp-label">Đơn vị</div>
                  <input
                    className="pp-input"
                    id="ptDonVi"
                    placeholder="Tên đơn vị / cơ quan"
                  />
                </div>
              </div>
            </div>
            <div className="pp-total-box">
              <div className="pp-total-row">
                <span className="lbl">Tổng tiền hàng</span>
                <span className="val" id="ptTongHang">
                  0
                </span>
              </div>
              <div className="pp-total-sep"></div>
              <div className="pp-total-row grand">
                <span className="lbl">Số tiền thu</span>
                <span className="val" id="ptThanhTien">
                  0
                </span>
              </div>
              <div className="pp-bangchu">
                Bằng chữ: <span id="ptBangChu">Không đồng</span>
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
              id="ptDienGiai"
              placeholder="Nội dung diễn giải phiếu thu…"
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
                  <th>Nội dung</th>
                  <th className="right" style={{ width: "150px" } as any}>
                    Số tiền (VNĐ)
                  </th>
                  <th style={{ width: "110px" } as any}>Ghi chú</th>
                  <th style={{ width: "36px" } as any}></th>
                </tr>
              </thead>
              <tbody id="ptChiTietBody">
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
                    <input className="pp-td-input" placeholder="Nội dung thu tiền…" />
                  </td>
                  <td>
                    <input
                      className="pp-td-input mono"
                      placeholder="0"
                      onInput={(e: any) => {
                        fmtMoney(e.currentTarget);
                        calcTotal();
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
                        delChiTiet(e.currentTarget);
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
                addChiTiet();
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
              <tbody id="ptTKBody">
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
                      <option value="111">111 — Tiền mặt</option>
                      <option value="112">112 — Tiền gửi NH</option>
                      <option value="113">113 — Tiền đang CK</option>
                    </select>
                  </td>
                  <td>
                    <select className="pp-td-select">
                      <option value="131">131 — Phải thu KH</option>
                      <option value="511">511 — DT bán hàng</option>
                      <option value="515">515 — DT tài chính</option>
                      <option value="711">711 — Thu nhập khác</option>
                      <option value="411">411 — Vốn góp CSH</option>
                      <option value="336">336 — Phải trả nội bộ</option>
                    </select>
                  </td>
                  <td>
                    <input className="pp-td-input" placeholder="KH001" />
                  </td>
                  <td>
                    <input
                      className="pp-td-input mono"
                      placeholder="0"
                      onInput={(e: any) => {
                        fmtMoney(e.currentTarget);
                        calcTK();
                      }}
                    />
                  </td>
                  <td>
                    <input
                      className="pp-td-input mono"
                      placeholder="0"
                      onInput={(e: any) => {
                        fmtMoney(e.currentTarget);
                        calcTK();
                      }}
                    />
                  </td>
                  <td className="center">
                    <button
                      className="pp-row-del"
                      onClick={(e: any) => {
                        delTK(e.currentTarget);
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
                addTK();
              }}
            >
              <span style={{ fontSize: "15px" } as any}>＋</span> Thêm dòng
            </div>
            {/* Tổng Nợ / Tổng Có */}
            <div className="tk-total-bar">
              <div className="tk-total-side">
                <span className="tk-total-lbl">Tổng Nợ</span>
                <span
                  className="tk-total-val"
                  id="tkTongNo"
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
                  id="tkTongCo"
                  style={{ color: "var(--text2)" } as any}
                >
                  0
                </span>
              </div>
              <span className="tk-balance-tag" id="tkBalanceTag"></span>
            </div>
          </div>
        </div>
        {/* /pp-body */}

        {/* FOOTER */}
        <div className="pp-footer">
          <button
            className="pp-btn pp-btn-danger"
            onClick={() => {
              resetForm();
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
                saveDraft();
              }}
            >
              💾 Lưu nháp
            </button>
            <button
              className="pp-btn pp-btn-success"
              onClick={() => {
                submitPhieu();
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
