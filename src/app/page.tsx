/* eslint-disable no-undef */
"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import "./page.css";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState("login"); // 'login' or 'otp'
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [progPct, setProgPct] = useState(0);
  const [isProgShow, setIsProgShow] = useState(false);
  const [btnText, setBtnText] = useState("↵  Đăng nhập");
  const [isBtnDisabled, setIsBtnDisabled] = useState(false);

  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];
  const userRef = useRef(null);
  const passRef = useRef(null);

  // Focus username input on mount
  useEffect(() => {
    if (userRef.current) {
      userRef.current.focus();
    }
  }, []);

  // Background Canvas logic
  useEffect(() => {
    const cv = document.getElementById('bgCanvas') as HTMLCanvasElement;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    let W = 0, H = 0;
    
    function resize() { 
      W = cv.width = cv.offsetWidth; 
      H = cv.height = cv.offsetHeight; 
    }
    resize();
    window.addEventListener('resize', resize);

    const COLORS = [
      { r: 59, g: 130, b: 246 },
      { r: 6, g: 182, b: 212 },
      { r: 16, g: 185, b: 129 },
      { r: 139, g: 92, b: 246 }
    ];

    function rnd(a, b) { return a + Math.random() * (b - a); }
    function ri(a, b) { return Math.floor(rnd(a, b + 1)); }

    function mkSignal() {
      const fromLeft = Math.random() < 0.5;
      const sx = fromLeft ? 0 : W;
      const ex = fromLeft ? W : 0;
      const dir = fromLeft ? 1 : -1;
      const sy = rnd(60, H - 40);
      const turns = ri(2, 5);
      const pts = [{ x: sx, y: sy }];
      let cx = sx, cy = sy;
      const totalDX = Math.abs(ex - sx);
      const hSegs = [];
      let rem = totalDX;
      
      for (let i = 0; i < turns; i++) {
        const minSeg = totalDX * 0.10;
        const maxSeg = rem - minSeg * (turns - i);
        const seg = rnd(minSeg, Math.max(minSeg + 1, maxSeg));
        hSegs.push(seg);
        rem -= seg;
      }
      hSegs.push(rem);

      for (let k = 0; k < hSegs.length; k++) {
        cx += dir * hSegs[k];
        cx = Math.max(0, Math.min(W, cx));
        pts.push({ x: cx, y: cy });
        if (k < hSegs.length - 1) {
          const jump = rnd(10, 40) * (Math.random() < 0.5 ? 1 : -1);
          cy = Math.max(60, Math.min(H - 40, cy + jump));
          pts.push({ x: cx, y: cy });
        }
      }

      let totalLen = 0;
      for (let j = 1; j < pts.length; j++) {
        const ddx = pts[j].x - pts[j - 1].x, ddy = pts[j].y - pts[j - 1].y;
        totalLen += Math.sqrt(ddx * ddx + ddy * ddy);
      }

      const col = COLORS[ri(0, COLORS.length - 1)];
      const alpha = rnd(0.5, 0.85);
      const tailL = rnd(18, 36);
      const speed = rnd(3, 14);
      return { pts, totalLen, progress: 0, tailLen: tailL, speed, col, alpha };
    }

    function ptAt(pts, dist) {
      let rem = Math.max(0, dist);
      for (let i = 1; i < pts.length; i++) {
        const ddx = pts[i].x - pts[i - 1].x, ddy = pts[i].y - pts[i - 1].y;
        const len = Math.sqrt(ddx * ddx + ddy * ddy);
        if (rem <= len) { 
          const t = rem / len; 
          return { x: pts[i - 1].x + ddx * t, y: pts[i - 1].y + ddy * t }; 
        }
        rem -= len;
      }
      return { x: pts[pts.length - 1].x, y: pts[pts.length - 1].y };
    }

    function drawSig(s) {
      const c = s.col, head = s.progress, tail = Math.max(0, head - s.tailLen);
      const steps = 8;
      for (let i = 0; i < steps; i++) {
        const d0 = tail + (head - tail) * (i / steps);
        const d1 = tail + (head - tail) * ((i + 1) / steps);
        const p0 = ptAt(s.pts, d0), p1 = ptAt(s.pts, d1);
        const a = (i / steps) * s.alpha;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a + ')';
        ctx.lineWidth = 1.2; ctx.stroke();
      }
      const hp = ptAt(s.pts, head);
      ctx.beginPath(); ctx.arc(hp.x, hp.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + s.alpha + ')';
      ctx.fill();
      ctx.beginPath(); ctx.arc(hp.x, hp.y, 0.9, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + (s.alpha * 0.85) + ')';
      ctx.fill();
    }

    function drawGrid() {
      ctx.strokeStyle = 'rgba(255,255,255,0.025)'; ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 44) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    }

    let pool = [];
    let timeoutId;
    
    function spawnBatch() {
      const n = ri(1, 5);
      for (let k = 0; k < n; k++) pool.push(mkSignal());
      timeoutId = setTimeout(spawnBatch, rnd(600, 2200));
    }
    spawnBatch();

    let animId;
    function frame() {
      ctx.clearRect(0, 0, W, H);
      drawGrid();
      for (let i = pool.length - 1; i >= 0; i--) {
        const s = pool[i];
        drawSig(s);
        s.progress += s.speed;
        if (s.progress > s.totalLen + s.tailLen) pool.splice(i, 1);
      }
      animId = requestAnimationFrame(frame);
    }
    frame();

    return () => {
      window.removeEventListener('resize', resize);
      clearTimeout(timeoutId);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Clock statusbar tick
  const [timeStr, setTimeStr] = useState("--:--:--");
  const [dateStr, setDateStr] = useState("--/--/----");
  
  useEffect(() => {
    function tick() {
      const now = new Date();
      const p = (n) => String(n).padStart(2, '0');
      setDateStr(`${p(now.getDate())}/${p(now.getMonth() + 1)}/${now.getFullYear()}`);
      setTimeStr(`${p(now.getHours())}:${p(now.getMinutes())}:${p(now.getSeconds())}`);
    }
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  // Hotkey triggers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        doReset();
      }
      if (e.key === "F1") {
        e.preventDefault();
        userRef.current?.focus();
      }
      if (e.key === "F2") {
        e.preventDefault();
        passRef.current?.focus();
      }
      if (e.key === "Enter") {
        if (e.target === userRef.current) {
          passRef.current?.focus();
        } else if (e.target === passRef.current) {
          doSubmit();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [username, password, step, otp]);

  const doReset = () => {
    setStep("login");
    setUsername("");
    setPassword("");
    setOtp(["", "", "", "", "", ""]);
    setMessage({ text: "", type: "" });
    setProgPct(0);
    setIsProgShow(false);
    setBtnText("↵  Đăng nhập");
    setIsBtnDisabled(false);
    setTimeout(() => userRef.current?.focus(), 50);
  };

  const doSubmit = () => {
    if (step === "login") {
      const u = username.trim();
      const p = password.trim();
      if (!u || !p) {
        setMessage({ text: "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.", type: "err" });
        return;
      }

      const validUsers = ["ktt", "ktv", "ktth"];
      if (!validUsers.includes(u) || p !== "123") {
        setMessage({ text: "Tên đăng nhập hoặc mật khẩu không chính xác (Thử: ktt/123 hoặc ktv/123).", type: "err" });
        return;
      }

      setMessage({ text: "", type: "" });
      setIsBtnDisabled(true);
      setBtnText("Đang xác thực…");
      setIsProgShow(true);
      setProgPct(20);

      setTimeout(() => setProgPct(65), 300);
      setTimeout(() => setProgPct(100), 700);

      setTimeout(() => {
        setIsProgShow(false);
        setProgPct(0);
        setIsBtnDisabled(false);
        setStep("otp");
        setBtnText("↵  Xác nhận OTP");
        setMessage({ text: "Xác thực thành công. Nhập mã OTP đã gửi về email (Mã test: 123456).", type: "ok" });
        setTimeout(() => otpRefs[0].current?.focus(), 50);
      }, 950);
    } else {
      const enteredOtp = otp.join("");
      if (enteredOtp.length < 6) {
        setMessage({ text: "Nhập đủ 6 chữ số OTP.", type: "err" });
        return;
      }

      if (enteredOtp !== "123456") {
        setMessage({ text: "Mã OTP không chính xác (Mã test là: 123456).", type: "err" });
        return;
      }

      setMessage({ text: "", type: "" });
      setIsBtnDisabled(true);
      setBtnText("Đang xác minh…");
      setIsProgShow(true);
      setProgPct(40);

      setTimeout(() => setProgPct(100), 500);

      setTimeout(() => {
        setIsProgShow(false);
        setProgPct(0);
        setIsBtnDisabled(false);
        setMessage({ text: "Đăng nhập thành công. Đang khởi động hệ thống…", type: "ok" });
        setBtnText("✓  Thành công");

        setTimeout(() => {
          if (username === "ktt") {
            localStorage.setItem("userRole", "ktt");
            router.push("/dashboard/ke-toan-truong");
          } else if (username === "ktv") {
            localStorage.setItem("userRole", "ktv");
            router.push("/dashboard/ke-toan-vien");
          } else if (username === "ktth") {
            localStorage.setItem("userRole", "ktth");
            router.push("/dashboard/ke-toan-tong-hop");
          } else {
            localStorage.setItem("userRole", "g2");
            router.push("/dashboard/g2");
          }
        }, 800);
      }, 950);
    }
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const v = e.target.value.replace(/[^0-9]/g, "");
    const newOtp = [...otp];
    newOtp[index] = v;
    setOtp(newOtp);

    if (v && index < 5) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
    if (e.key === "Enter") {
      doSubmit();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const raw = e.clipboardData.getData("text").replace(/[^0-9]/g, "");
    const newOtp = [...otp];
    for (let k = 0; k < 6 && k < raw.length; k++) {
      newOtp[k] = raw[k];
    }
    setOtp(newOtp);
    const focusIndex = Math.min(raw.length, 5);
    otpRefs[focusIndex].current?.focus();
  };

  return (
    <>
      <canvas id="bgCanvas"></canvas>
      
      <nav>
        <a className="nav-logo" href="#">
          <div className="nav-logo-icon">KT</div>
          <div>
            <div className="nav-logo-text">Kế toán Báo chí</div>
            <div className="nav-logo-sub">TT24/2024/TT-BTC</div>
          </div>
        </a>
        <div className="nav-sep"></div>
        <span className="nav-tag">ĐĂNG NHẬP HỆ THỐNG</span>
        <div className="nav-spacer"></div>
        <div className="nav-right">
          <div className="nav-btn">?</div>
        </div>
      </nav>
      
      <div className="main">
        <div className="watermark">
          <div className="wm-eyebrow">Bộ Tài Chính — Thông tư 24/2024/TT-BTC</div>
          <div className="wm-title">KẾ TOÁN</div>
          <div className="wm-title" style={{ fontSize: "18px", letterSpacing: "12px", color: "rgba(59,130,246,0.1)", marginTop: "4px" }}>BÁO CHÍ</div>
          <div className="wm-rule"></div>
          <div className="wm-sub">Hệ thống kế toán nội bộ — Đơn vị sự nghiệp loại I</div>
          <div className="wm-ver" style={{ marginTop: "6px" }}>v2.4.0 · Microservice · PostgreSQL · RabbitMQ</div>
        </div>
      
        <div className="login-win" id="loginWin">
          <div className="win-shell">
            <div className="win-bar">
              <div className="win-bar-title">Đăng nhập</div>
              <div className="win-bar-ctrls">
                <div className="win-ctrl">_</div>
                <div className="win-ctrl">□</div>
                <div className="win-ctrl" onClick={() => { document.getElementById('loginWin').style.opacity = '0.25' }}>✕</div>
              </div>
            </div>
            <div className="win-body">
              <div id="loginFields" style={{ display: step === "login" ? "" : "none" }}>
                <div className="field-row">
                  <div className="field-label"><span className="field-key">[F1]</span> Tên đăng nhập</div>
                  <div className="field-input-wrap">
                    <span className="field-input-arrow">›</span>
                    <input 
                      ref={userRef}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      id="inp-user" 
                      className="field-input" 
                      type="text" 
                      autoComplete="off" 
                      spellCheck="false" 
                      placeholder="username" 
                    />
                  </div>
                </div>
                <div className="field-row" style={{ marginBottom: "0" }}>
                  <div className="field-label"><span className="field-key">[F2]</span> Mật khẩu</div>
                  <div className="field-input-wrap">
                    <span className="field-input-arrow">›</span>
                    <input 
                      ref={passRef}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      id="inp-pass" 
                      className="field-input" 
                      type="password" 
                      autoComplete="off" 
                      placeholder="••••••••" 
                    />
                  </div>
                </div>
              </div>
              <div className="win-sep" style={{ display: step === "login" ? "" : "none" }}></div>
              <div className={`otp-section ${step === "otp" ? "show" : ""}`} id="otpSection">
                <div className="otp-label"><span className="field-key">[F3]</span> Mã OTP — 6 chữ số</div>
                <div className="otp-cells" onPaste={handleOtpPaste}>
                  {otp.map((val, index) => (
                    <input 
                      key={index}
                      ref={otpRefs[index]}
                      value={val}
                      onChange={(e) => handleOtpChange(e, index)}
                      onKeyDown={(e) => handleOtpKeyDown(e, index)}
                      className="otp-cell" 
                      type="text" 
                      maxLength={1} 
                      inputMode="numeric" 
                      data-i={String(index)} 
                    />
                  ))}
                </div>
              </div>
              <div className={`win-msg ${message.text ? "show" : ""} ${message.type}`} id="winMsg">
                {message.text}
              </div>
              <div className={`win-prog ${isProgShow ? "show" : ""}`} id="winProg">
                <div className="win-prog-fill" id="winProgFill" style={{ width: `${progPct}%` }}></div>
              </div>
              <div className="win-foot">
                <button className="btn btn-ghost" onClick={doReset}>ESC  Hủy</button>
                <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                  <button 
                    className="btn btn-primary" 
                    id="btnMain" 
                    disabled={isBtnDisabled} 
                    onClick={doSubmit}
                  >
                    {btnText}
                  </button>
                </div>
              </div>
      
            </div>
          </div>
        </div>
      </div>
      
      <div className="statusbar">
        <div className="sb-seg"><div className="sb-dot"></div><span className="sb-accent">ONLINE</span></div>
        <div className="sb-seg">API: <span className="sb-accent">localhost:8000</span></div>
        <div className="sb-seg">DB: <span className="sb-accent">PostgreSQL / kt_baochi</span></div>
        <div className="sb-seg">Queue: <span className="sb-accent">RabbitMQ</span></div>
        <div className="sb-seg" id="sbDate">{dateStr}</div>
        <div className="sb-seg" id="sbTime">{timeStr}</div>
      </div>
    </>
  );
}
