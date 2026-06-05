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
    const cv = document.getElementById('bgCanvas');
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
    const handleKeyDown = (e) => {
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
            router.push("/dashboard/ke-toan-truong");
          } else if (username === "ktv") {
            router.push("/dashboard/ke-toan-vien");
          } else if (username === "ktth") {
            router.push("/dashboard/ke-toan-tong-hop");
          } else {
            router.push("/dashboard/g2");
          }
        }, 800);
      }, 950);
    }
  };

  const handleOtpChange = (e, index) => {
    const v = e.target.value.replace(/[^0-9]/g, "");
    const newOtp = [...otp];
    newOtp[index] = v;
    setOtp(newOtp);

    if (v && index < 5) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
    if (e.key === "Enter") {
      doSubmit();
    }
  };

  const handleOtpPaste = (e) => {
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
      
      <nav className="h-[52px] bg-bg2 border-b border-border flex items-center px-4 gap-1 shrink-0 relative z-[100]">
        <a className="flex items-center gap-2 mr-5 no-underline" href="#">
          <div className="w-7 h-7 bg-gradient-to-br from-accent to-purple rounded-[6px] flex items-center justify-center text-[13px] font-extrabold text-white tracking-[-0.5px]">KT</div>
          <div>
            <div className="text-[13px] font-bold text-text line-clamp-1 leading-[1.1]">Kế toán Báo chí</div>
            <div className="text-[9px] font-normal text-text3 tracking-[0.5px]">TT24/2024/TT-BTC</div>
          </div>
        </a>
        <div className="w-px h-6 bg-border mx-2"></div>
        <span className="font-mono text-[10px] font-semibold tracking-[0.8px] bg-accent/10 text-text3 border border-accent/20 px-2 py-0.5 rounded">ĐĂNG NHẬP HỆ THỐNG</span>
        <div className="flex-1"></div>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-[30px] h-[30px] rounded-md bg-bg3 border border-border flex items-center justify-center cursor-pointer text-text2 text-sm transition-all duration-150 relative hover:bg-bg4 hover:text-text">?</div>
        </div>
      </nav>
      
      <div className="flex-grow flex flex-col overflow-hidden">
        <div className="absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none select-none z-[2]">
          <div className="font-mono text-[10px] text-text3 tracking-[4px] uppercase mb-3">Bộ Tài Chính — Thông tư 24/2024/TT-BTC</div>
          <div className="font-mono text-[36px] font-normal text-accent/18 tracking-[10px] uppercase line-clamp-1">KẾ TOÁN</div>
          <div className="font-mono text-[36px] font-normal text-accent/18 tracking-[10px] uppercase line-clamp-1" style={{ fontSize: "18px", letterSpacing: "12px", color: "rgba(59,130,246,0.1)", marginTop: "4px" }}>BÁO CHÍ</div>
          <div className="w-40 h-px my-3.5 mx-auto bg-gradient-to-r from-transparent via-accent/25 to-transparent"></div>
          <div className="font-mono text-[10px] text-text3/45 tracking-[3px] mt-2.5">Hệ thống kế toán nội bộ — Đơn vị sự nghiệp loại I</div>
          <div className="font-mono text-[9px] text-text3/30 tracking-wider" style={{ marginTop: "6px" }}>v2.4.0 · Microservice · PostgreSQL · RabbitMQ</div>
        </div>
      
        <div className="absolute bottom-7 right-7 z-[20] w-[308px]" id="loginWin">
          <div className="bg-bg2 border border-border2 rounded-lg overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.7),0_0_0_1px_rgba(59,130,246,0.08)]">
            <div className="h-6 bg-[#00008b] border-b border-blue-400/20 flex items-center justify-between px-2 cursor-default select-none">
              <div className="font-mono text-[10px] text-white tracking-[0.8px] flex items-center gap-1.5 before:content-['▪'] before:text-accent2 before:text-[8px]">Đăng nhập</div>
              <div className="flex gap-[3px]">
                <div className="w-[13px] h-[13px] rounded-[2px] bg-bg4 border border-border2 flex items-center justify-center font-mono text-[7px] text-text3 cursor-pointer transition-colors duration-100 hover:bg-bg3 hover:text-text">_</div>
                <div className="w-[13px] h-[13px] rounded-[2px] bg-bg4 border border-border2 flex items-center justify-center font-mono text-[7px] text-text3 cursor-pointer transition-colors duration-100 hover:bg-bg3 hover:text-text">□</div>
                <div className="w-[13px] h-[13px] rounded-[2px] bg-bg4 border border-border2 flex items-center justify-center font-mono text-[7px] text-text3 cursor-pointer transition-colors duration-100 hover:bg-bg3 hover:text-text" onClick={() => { document.getElementById('loginWin').style.opacity = '0.25' }}>✕</div>
              </div>
            </div>
            <div className="p-4 overflow-hidden">
              <div id="loginFields" style={{ display: step === "login" ? "" : "none" }}>
                <div className="mb-3">
                  <div className="font-mono text-[9px] font-semibold tracking-wider uppercase text-text3 mb-1.25 flex items-center gap-1.25"><span className="text-accent2 opacity-65 text-[8px]">[F1]</span> Tên đăng nhập</div>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[10px] text-text3 pointer-events-none">›</span>
                    <input 
                      ref={userRef}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      id="inp-user" 
                      className="w-full h-7 bg-[#060a14] border border-accent/25 rounded text-sky-300 font-mono text-xs pl-5.5 pr-2 outline-none caret-sky-300 tracking-wide transition-all focus:border-accent/60 focus:ring-2 focus:ring-accent/8" 
                      type="text" 
                      autoComplete="off" 
                      spellCheck="false" 
                      placeholder="username" 
                    />
                  </div>
                </div>
                <div className="mb-3" style={{ marginBottom: "0" }}>
                  <div className="font-mono text-[9px] font-semibold tracking-wider uppercase text-text3 mb-1.25 flex items-center gap-1.25"><span className="text-accent2 opacity-65 text-[8px]">[F2]</span> Mật khẩu</div>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[10px] text-text3 pointer-events-none">›</span>
                    <input 
                      ref={passRef}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      id="inp-pass" 
                      className="w-full h-7 bg-[#060a14] border border-accent/25 rounded text-sky-300 font-mono text-xs pl-5.5 pr-2 outline-none caret-sky-300 tracking-wide transition-all focus:border-accent/60 focus:ring-2 focus:ring-accent/8" 
                      type="password" 
                      autoComplete="off" 
                      placeholder="••••••••" 
                    />
                  </div>
                </div>
              </div>
              <div className="h-px bg-border my-3.5" style={{ display: step === "login" ? "" : "none" }}></div>
              <div className={`otp-section ${step === "otp" ? "show" : ""}`} id="otpSection">
                <div className="font-mono text-[9px] font-semibold tracking-wider uppercase text-text3 mb-1.5 flex items-center gap-1.25"><span className="text-accent2 opacity-65 text-[8px]">[F3]</span> Mã OTP — 6 chữ số</div>
                <div className="flex gap-1.25 w-full" onPaste={handleOtpPaste}>
                  {otp.map((val, index) => (
                    <input 
                      key={index}
                      ref={otpRefs[index]}
                      value={val}
                      onChange={(e) => handleOtpChange(e, index)}
                      onKeyDown={(e) => handleOtpKeyDown(e, index)}
                      className="flex-1 min-w-0 h-8 bg-[#060a14] border border-yellow/25 rounded text-yellow font-mono text-sm text-center outline-none caret-yellow transition-all focus:border-yellow/60 focus:ring-2 focus:ring-yellow/7" 
                      type="text" 
                      maxLength="1" 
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
                <div className="h-full w-0 rounded-sm bg-accent transition-all duration-350 ease-in-out" id="winProgFill" style={{ width: `${progPct}%` }}></div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <button className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border border-border bg-bg3 text-text2 hover:text-text hover:border-border2 transition-all duration-150" onClick={doReset}>ESC  Hủy</button>
                <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                  <button 
                    className="h-[30px] px-3 rounded-md text-xs font-medium cursor-pointer flex items-center gap-1.5 border-none bg-accent text-white hover:bg-blue-600 transition-all duration-150" 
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
      
      <div className="h-7 bg-bg2 border-t border-border flex items-center px-4 gap-0 shrink-0 relative z-[100]">
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0"><div className="w-1.25 h-1.25 rounded-full bg-green animate-pulse"></div><span className="text-text2">ONLINE</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0">API: <span className="text-text2">localhost:8000</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0">DB: <span className="text-text2">PostgreSQL / kt_baochi</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0">Queue: <span className="text-text2">RabbitMQ</span></div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0" id="sbDate">{dateStr}</div>
        <div className="font-mono text-[10px] text-text3 px-3 border-r border-border flex items-center gap-1.25 h-full first:pl-0 last:border-r-0 last:ml-auto last:pr-0" id="sbTime">{timeStr}</div>
      </div>
    </>
  );
}
