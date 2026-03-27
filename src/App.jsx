import { useState, useEffect, useRef, useCallback } from "react";

/* ══════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════ */
const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Internship", "Training", "Certifications", "Achievements", "Contact"];

const SKILLS = {
  Languages: { color: "#a78bfa", items: ["C++", "C", "Java", "Python", "JavaScript"] },
  Frontend: { color: "#60a5fa", items: ["HTML5", "CSS3", "Tailwind CSS", "React.js"] },
  Backend: { color: "#34d399", items: ["Node.js", "Express.js", "RESTful APIs", "PHP"] },
  Databases: { color: "#f472b6", items: ["MongoDB", "MySQL", "PostgreSQL", "SQL"] },
  Tools: { color: "#fb923c", items: ["Git", "GitHub", "VS Code", "Docker", "Postman", "MongoDB Compass"] },
  "Soft Skills": { color: "#f59e0b", items: ["Teamwork", "Problem-solving", "Leadership", "Adaptability"] },
};

const PROJECTS = [
  {
    title: "Inventory Management System",
    desc: "Built a full-stack inventory management system supporting product tracking, supplier management, purchase orders, and stock level monitoring with a React frontend and Node.js/Express.js backend, integrated with MongoDB for data storage. Developed role-based dashboards to ensure smooth interaction between frontend components and backend APIs. Improved system performance by optimising database queries, reducing manual errors, and streamlining inventory workflows.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    accent: "#a78bfa", date: "Aug 2025",
    github: "https://github.com/MahithaRenu6", demo: "https://inventory-management-system-sigma-eight.vercel.app/",
    illustration: "inventory",
    imgUrl: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=75",
  },
  {
    title: "Movie Ticket Booking System",
    desc: "Designed a movie ticket booking system with user registration, movie listings, seat selection, and ticket reservations using React and Node.js/Express.js backend with MongoDB. Implemented real-time seat availability, payment handling, role-based access control, and live booking confirmations. Optimised database queries to reduce booking conflicts and improve overall user experience across the platform.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    accent: "#60a5fa", date: "May 2025",
    github: "https://github.com/MahithaRenu6", demo: "https://movie-booking-teal-iota.vercel.app/",
    illustration: "cinema",
    imgUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=75",
  },
  {
    title: "Doctor Appointment Booking",
    desc: "Developed a scalable full-stack web application for booking and managing doctor appointments, featuring real-time availability, appointment scheduling, and cancellation. Implemented secure authentication, doctor schedule management, and patient dashboards using React and Node.js/Express.js with MongoDB. Enabled real-time appointment slot tracking and improved accessibility for users across multiple devices.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    accent: "#34d399", date: "Mar 2025",
    github: "https://github.com/MahithaRenu6", demo: "https://doctor-website-nu.vercel.app/",
    illustration: "doctor",
    imgUrl: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=800&q=75",
  },
];

/* ══════════════════════════════════════════════════════
   GLOBAL CSS
══════════════════════════════════════════════════════ */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;cursor:none}
body{margin:0;background:#04040e;cursor:none;overflow-x:hidden}
a,button{cursor:none}
input,textarea{caret-color:#a78bfa}
::selection{background:rgba(124,58,237,0.35);color:#fff}

/* ── Core keyframes ── */
@keyframes orb1{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(60px,-50px) scale(1.05)}66%{transform:translate(-30px,30px) scale(0.95)}}
@keyframes orb2{0%,100%{transform:translate(0,0)}40%{transform:translate(-50px,60px)}80%{transform:translate(30px,-30px)}}
@keyframes orb3{0%,100%{transform:translate(0,0)}50%{transform:translate(40px,-40px)}}
@keyframes aurora{0%{transform:rotate(0deg) scale(1.2)}100%{transform:rotate(360deg) scale(1.2)}}
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes spin-rev{from{transform:rotate(0deg)}to{transform:rotate(-360deg)}}
@keyframes float{0%,100%{transform:translateY(0px) rotate(0deg)}25%{transform:translateY(-10px) rotate(0.5deg)}75%{transform:translateY(-6px) rotate(-0.5deg)}}
@keyframes pulse-ring{0%,100%{opacity:0.5;transform:scale(1)}50%{opacity:0.9;transform:scale(1.12)}}
@keyframes scroll-line{0%,100%{transform:scaleY(1);opacity:0.4}50%{transform:scaleY(0.5);opacity:0.9}}
@keyframes ripple{0%{transform:scale(0);opacity:0.6}100%{transform:scale(4);opacity:0}}
@keyframes bounce-in{0%{transform:scale(0.3) rotate(-10deg);opacity:0}60%{transform:scale(1.15) rotate(2deg)}80%{transform:scale(0.95)}100%{transform:scale(1) rotate(0deg);opacity:1}}
@keyframes shimmer-text{0%{background-position:0% center}100%{background-position:200% center}}
@keyframes glow-border{0%,100%{box-shadow:0 0 0 0 rgba(124,58,237,0)}50%{box-shadow:0 0 0 3px rgba(124,58,237,0.25)}}
@keyframes floatParticle{0%{transform:translateY(100vh) rotate(0deg);opacity:0}10%{opacity:1}90%{opacity:0.6}100%{transform:translateY(-10vh) rotate(720deg);opacity:0}}
@keyframes cardShimmer{0%{transform:translateX(-100%) skewX(-15deg)}100%{transform:translateX(250%) skewX(-15deg)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes statPop{0%{transform:scale(0.5) translateY(10px);opacity:0}70%{transform:scale(1.15) translateY(-2px)}100%{transform:scale(1) translateY(0);opacity:1}}
@keyframes tagWave{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes iconBounce{0%{transform:scale(1)}30%{transform:scale(1.3) rotate(-10deg)}60%{transform:scale(0.9) rotate(5deg)}100%{transform:scale(1) rotate(0deg)}}
@keyframes listSlide{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
@keyframes btnGlow{0%,100%{box-shadow:0 4px 24px rgba(124,58,237,0.42),inset 0 1px 0 rgba(255,255,255,0.15)}50%{box-shadow:0 4px 40px rgba(124,58,237,0.75),0 0 60px rgba(124,58,237,0.25),inset 0 1px 0 rgba(255,255,255,0.2)}}
@keyframes drawLine{from{width:0;opacity:0}to{width:60px;opacity:1}}
@keyframes wobble{0%,100%{transform:rotate(0deg)}20%{transform:rotate(-3deg)}40%{transform:rotate(3deg)}60%{transform:rotate(-2deg)}80%{transform:rotate(2deg)}}
@keyframes letterDrop{from{opacity:0;transform:translateY(-30px) rotate(-5deg)}to{opacity:1;transform:translateY(0) rotate(0deg)}}
@keyframes neonFlicker{0%,19%,21%,23%,25%,54%,56%,100%{opacity:1}20%,24%,55%{opacity:0.4}}
@keyframes morphShape{0%,100%{border-radius:60% 40% 30% 70% / 60% 30% 70% 40%}25%{border-radius:30% 60% 70% 40% / 50% 60% 30% 60%}50%{border-radius:50% 60% 30% 60% / 40% 70% 60% 30%}75%{border-radius:70% 30% 50% 40% / 30% 40% 70% 60%}}
@keyframes fadeUpBlur{from{opacity:0;transform:translateY(24px);filter:blur(8px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}

/* ── NEW ADVANCED ANIMATIONS ── */
@keyframes progressBar{from{width:0}to{width:100%}}
@keyframes scanLine{0%{top:-10%}100%{top:110%}}
@keyframes auroraRay{0%,100%{opacity:0;transform:scaleY(0.3) rotate(var(--r,0deg))}50%{opacity:0.18;transform:scaleY(1) rotate(var(--r,0deg))}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 20px rgba(124,58,237,0.3),0 0 40px rgba(124,58,237,0.1)}50%{box-shadow:0 0 40px rgba(124,58,237,0.6),0 0 80px rgba(124,58,237,0.25),0 0 120px rgba(37,99,235,0.15)}}
@keyframes textReveal{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0% 0 0)}}
@keyframes borderFlow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes spotlight{0%,100%{opacity:0;transform:scale(0.8)}50%{opacity:1;transform:scale(1.2)}}
@keyframes haloRotate{from{transform:rotate(0deg) scale(1.15)}to{transform:rotate(360deg) scale(1.15)}}
@keyframes magneticFloat{0%,100%{transform:translate(0,0) rotate(0deg)}20%{transform:translate(6px,-8px) rotate(1deg)}40%{transform:translate(-5px,-12px) rotate(-0.5deg)}60%{transform:translate(8px,-6px) rotate(0.8deg)}80%{transform:translate(-4px,-10px) rotate(-0.3deg)}}
@keyframes dataStream{0%{transform:translateY(-100%);opacity:0}10%{opacity:1}90%{opacity:0.5}100%{transform:translateY(100vh);opacity:0}}
@keyframes hexPulse{0%,100%{transform:scale(1);opacity:0.4}50%{transform:scale(1.3);opacity:0.8}}
@keyframes gradientShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes profileGlow{0%,100%{box-shadow:0 0 30px rgba(124,58,237,0.5),0 0 60px rgba(124,58,237,0.2)}33%{box-shadow:0 0 40px rgba(37,99,235,0.6),0 0 80px rgba(37,99,235,0.25)}66%{box-shadow:0 0 35px rgba(16,185,129,0.5),0 0 70px rgba(16,185,129,0.2)}}
@keyframes navGlow{0%,100%{text-shadow:none}50%{text-shadow:0 0 20px rgba(196,181,253,0.8)}}
@keyframes cardEntrance{from{opacity:0;transform:perspective(800px) rotateX(20deg) translateY(40px)}to{opacity:1;transform:perspective(800px) rotateX(0deg) translateY(0)}}

/* ── Reveal system ── */
.reveal{opacity:0;transform:translateY(40px);transition:opacity 0.9s cubic-bezier(0.16,1,0.3,1),transform 0.9s cubic-bezier(0.16,1,0.3,1)}
.reveal.revealed{opacity:1;transform:translateY(0)}
.reveal-left{opacity:0;transform:translateX(-40px);transition:opacity 0.9s cubic-bezier(0.16,1,0.3,1),transform 0.9s cubic-bezier(0.16,1,0.3,1)}
.reveal-left.revealed{opacity:1;transform:translateX(0)}
.reveal-right{opacity:0;transform:translateX(40px);transition:opacity 0.9s cubic-bezier(0.16,1,0.3,1),transform 0.9s cubic-bezier(0.16,1,0.3,1)}
.reveal-right.revealed{opacity:1;transform:translateX(0)}
.reveal-scale{opacity:0;transform:scale(0.88);transition:opacity 0.8s cubic-bezier(0.16,1,0.3,1),transform 0.8s cubic-bezier(0.16,1,0.3,1)}
.reveal-scale.revealed{opacity:1;transform:scale(1)}
.reveal-blur{opacity:0;transform:translateY(24px);filter:blur(8px);transition:opacity 0.9s cubic-bezier(0.16,1,0.3,1),transform 0.9s cubic-bezier(0.16,1,0.3,1),filter 0.9s ease}
.reveal-blur.revealed{opacity:1;transform:translateY(0);filter:blur(0)}
.reveal-3d{opacity:0;transform:perspective(800px) rotateX(20deg) translateY(40px);transition:opacity 0.9s cubic-bezier(0.16,1,0.3,1),transform 0.9s cubic-bezier(0.16,1,0.3,1)}
.reveal-3d.revealed{opacity:1;transform:perspective(800px) rotateX(0deg) translateY(0)}

.stagger-1{transition-delay:0.05s!important}
.stagger-2{transition-delay:0.12s!important}
.stagger-3{transition-delay:0.19s!important}
.stagger-4{transition-delay:0.26s!important}
.stagger-5{transition-delay:0.33s!important}

/* ── Card hover gradient fill (matches reference) ── */
.hover-fill{transition:background 0.4s ease,border-color 0.35s,box-shadow 0.35s!important}
.hover-fill:hover{background:linear-gradient(135deg,rgba(124,58,237,0.18) 0%,rgba(37,99,235,0.1) 60%,rgba(255,255,255,0.03) 100%)!important;border-color:rgba(124,58,237,0.55)!important;box-shadow:0 16px 48px rgba(124,58,237,0.22),0 0 0 1px rgba(124,58,237,0.3)!important}

/* ── Card shimmer ── */
.card-shimmer{position:relative;overflow:hidden}
.card-shimmer::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.06) 50%,transparent 60%);transform:translateX(-100%) skewX(-15deg);transition:none;pointer-events:none}
.card-shimmer:hover::after{animation:cardShimmer 0.7s ease forwards}

/* ── Animated gradient border on cards ── */
.grad-border{position:relative}
.grad-border::before{content:'';position:absolute;inset:-1px;border-radius:inherit;background:linear-gradient(90deg,#7c3aed,#2563eb,#06b6d4,#10b981,#7c3aed);background-size:300% 300%;animation:gradientShift 4s ease infinite;opacity:0;transition:opacity 0.3s;z-index:-1}
.grad-border:hover::before{opacity:1}

/* ── Skill tag wave ── */
.skill-wave:nth-child(1){animation-delay:0s}
.skill-wave:nth-child(2){animation-delay:0.08s}
.skill-wave:nth-child(3){animation-delay:0.16s}
.skill-wave:nth-child(4){animation-delay:0.24s}
.skill-wave:nth-child(5){animation-delay:0.32s}
.skill-wave:nth-child(6){animation-delay:0.4s}
.skill-card-reveal:hover .skill-wave{animation:tagWave 0.5s ease}

/* ── Button effects ── */
.btn-primary-glow{animation:btnGlow 3s ease-in-out infinite}
.btn-text-reveal span{display:inline-block;animation:textReveal 0.6s cubic-bezier(0.16,1,0.3,1) forwards}

/* ── Profile glow cycle ── */
.profile-glow-ring{animation:profileGlow 5s ease-in-out infinite}

/* ── Neon label ── */
.neon-label{animation:neonFlicker 8s ease-in-out infinite}

/* ── Section underline draw ── */
.section-underline{display:block;height:2px;background:linear-gradient(90deg,#7c3aed,#2563eb);border-radius:2px;animation:drawLine 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s both;margin:0 auto}

/* ── Floating particles ── */
.particle{position:fixed;pointer-events:none;z-index:0;border-radius:50%;animation:floatParticle linear infinite}

/* ── Scroll progress bar ── */
#scroll-progress{position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,#7c3aed,#2563eb,#06b6d4);z-index:9999;pointer-events:none;box-shadow:0 0 10px rgba(124,58,237,0.6);transition:width 0.1s linear}

/* ── Data stream lines ── */
.data-stream{position:fixed;pointer-events:none;z-index:0;width:1px;opacity:0;animation:dataStream linear infinite}

/* ── Magnetic float ── */
.magnetic-float{animation:magneticFloat 6s ease-in-out infinite}

/* ── Hex grid decorations ── */
.hex-pulse{animation:hexPulse 3s ease-in-out infinite}

@media(max-width:900px){
  .h-grid{grid-template-columns:1fr!important;gap:48px!important;justify-items:center;text-align:center}
  .hero-img{display:flex!important;justify-content:center}
  .hero-content{display:flex;flex-direction:column;align-items:center}
  .hero-btns{justify-content:center!important;flex-wrap:wrap!important;width:100%!important}
  .nav-links{display:none!important}
  .ham{display:block!important}
  .ab-grid,.ct-grid,.proj-grid{grid-template-columns:1fr!important}
  .skills-grid{grid-template-columns:1fr!important}
  html,body,a,button{cursor:auto}
}
@media(min-width:901px) and (max-width:1100px){
  .skills-grid{grid-template-columns:repeat(2,1fr)!important}
  .proj-grid{grid-template-columns:repeat(2,1fr)!important}
}
@media(max-width:600px){
  .proj-grid{grid-template-columns:1fr!important}
}
`;

/* ══ HOOKS ══ */
function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("revealed"); }),
      { threshold: 0.07, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll(".reveal,.reveal-left,.reveal-right,.reveal-scale,.reveal-3d,.reveal-blur").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function use3DTilt(strength = 14) {
  const ref = useRef(null);
  const glowRef = useRef(null);
  const animRef = useRef(null);
  const target = useRef({ rx: 0, ry: 0 });
  const current = useRef({ rx: 0, ry: 0 });
  const active = useRef(false);
  useEffect(() => {
    const spring = () => {
      if (!ref.current) return;
      current.current.rx += (target.current.rx - current.current.rx) * 0.1;
      current.current.ry += (target.current.ry - current.current.ry) * 0.1;
      const { rx, ry } = current.current;
      ref.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(${active.current ? 1.035 : 1},${active.current ? 1.035 : 1},1)`;
      ref.current.style.boxShadow = active.current ? `${-ry * 1.8}px ${rx * 1.8}px 50px rgba(124,58,237,0.32), 0 20px 60px rgba(0,0,0,0.35)` : "none";
      animRef.current = requestAnimationFrame(spring);
    };
    animRef.current = requestAnimationFrame(spring);
    return () => cancelAnimationFrame(animRef.current);
  }, []);
  const onMove = useCallback((e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    const dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    target.current = { rx: -dy * strength, ry: dx * strength };
    if (glowRef.current) {
      const gx = ((e.clientX - r.left) / r.width) * 100, gy = ((e.clientY - r.top) / r.height) * 100;
      glowRef.current.style.background = `radial-gradient(ellipse at ${gx}% ${gy}%, rgba(200,180,255,0.13) 0%, transparent 60%)`;
    }
  }, [strength]);
  const onEnter = useCallback(() => { active.current = true; }, []);
  const onLeave = useCallback(() => {
    active.current = false; target.current = { rx: 0, ry: 0 };
    if (glowRef.current) glowRef.current.style.background = "transparent";
  }, []);
  return { ref, glowRef, onMove, onEnter, onLeave };
}

function useParallax(factor = 0.25) {
  const ref = useRef(null);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ref.current || ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (ref.current) {
          const r = ref.current.getBoundingClientRect();
          ref.current.style.transform = `translateY(${(window.innerHeight / 2 - r.top - r.height / 2) * factor}px)`;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [factor]);
  return ref;
}

/* ══ CUSTOM CURSOR ══ */
function CustomCursor() {
  const dotRef = useRef(null), ringRef = useRef(null);
  const mouse = useRef({ x: -300, y: -300 }), ring = useRef({ x: -300, y: -300 });
  const trail = useRef([]), hovered = useRef(false), clicked = useRef(false), raf = useRef(null);
  useEffect(() => {
    const TRAIL = 14;
    const dots = Array.from({ length: TRAIL }, (_, i) => {
      const d = document.createElement("div");
      const sz = Math.max(8 - i * 0.45, 2);
      Object.assign(d.style, { position: "fixed", zIndex: 9997, pointerEvents: "none", width: `${sz}px`, height: `${sz}px`, borderRadius: "50%", background: `rgba(167,139,250,${0.55 - i * 0.035})`, transform: "translate(-50%,-50%)", left: "-300px", top: "-300px", willChange: "left,top" });
      document.body.appendChild(d);
      return { el: d, x: -300, y: -300 };
    });
    trail.current = dots;
    const prev = dots.map(() => ({ x: -300, y: -300 }));
    const move = (e) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    const enter = () => { hovered.current = true; };
    const leave = () => { hovered.current = false; };
    const down = () => { clicked.current = true; };
    const up = () => { clicked.current = false; };
    document.addEventListener("mousemove", move);
    document.addEventListener("mousedown", down);
    document.addEventListener("mouseup", up);
    const attach = () => document.querySelectorAll("a,button,[data-hover]").forEach(el => { el.addEventListener("mouseenter", enter); el.addEventListener("mouseleave", leave); });
    attach();
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });
    const tick = () => {
      const { x, y } = mouse.current;
      if (dotRef.current) { dotRef.current.style.left = `${x}px`; dotRef.current.style.top = `${y}px`; dotRef.current.style.transform = `translate(-50%,-50%) scale(${clicked.current ? 0.6 : hovered.current ? 2.2 : 1})`; }
      ring.current.x += (x - ring.current.x) * 0.13; ring.current.y += (y - ring.current.y) * 0.13;
      if (ringRef.current) { ringRef.current.style.left = `${ring.current.x}px`; ringRef.current.style.top = `${ring.current.y}px`; ringRef.current.style.transform = `translate(-50%,-50%) scale(${clicked.current ? 0.7 : hovered.current ? 1.7 : 1})`; ringRef.current.style.borderColor = hovered.current ? "rgba(196,181,253,0.7)" : "rgba(167,139,250,0.45)"; }
      let px = x, py = y;
      dots.forEach((t, i) => { const lag = 0.28 - i * 0.015; prev[i].x += (px - prev[i].x) * lag; prev[i].y += (py - prev[i].y) * lag; t.el.style.left = `${prev[i].x}px`; t.el.style.top = `${prev[i].y}px`; px = prev[i].x; py = prev[i].y; });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { document.removeEventListener("mousemove", move); document.removeEventListener("mousedown", down); document.removeEventListener("mouseup", up); cancelAnimationFrame(raf.current); dots.forEach(d => d.el.remove()); mo.disconnect(); };
  }, []);
  return (<>
    <div ref={dotRef} style={{ position: "fixed", zIndex: 9999, pointerEvents: "none", width: 10, height: 10, borderRadius: "50%", background: "radial-gradient(circle,#f5f0ff,#c4b5fd)", left: -300, top: -300, transform: "translate(-50%,-50%)", transition: "transform 0.15s cubic-bezier(0.34,1.56,0.64,1)", willChange: "left,top,transform", boxShadow: "0 0 14px 5px rgba(167,139,250,0.65),0 0 30px 8px rgba(124,58,237,0.25)" }} />
    <div ref={ringRef} style={{ position: "fixed", zIndex: 9998, pointerEvents: "none", width: 42, height: 42, borderRadius: "50%", border: "1.5px solid rgba(167,139,250,0.45)", left: -300, top: -300, transform: "translate(-50%,-50%)", transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1),border-color 0.2s", willChange: "left,top,transform" }} />
  </>);
}

/* ══ SCROLL PROGRESS BAR ══ */
function ScrollProgress() {
  useEffect(() => {
    const bar = document.createElement("div");
    bar.id = "scroll-progress";
    bar.style.cssText = "position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,#7c3aed,#2563eb,#06b6d4);z-index:9999;pointer-events:none;box-shadow:0 0 10px rgba(124,58,237,0.6);transition:width 0.1s linear";
    document.body.appendChild(bar);
    const onScroll = () => {
      const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      bar.style.width = `${Math.min(pct, 100)}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); bar.remove(); };
  }, []);
  return null;
}

/* ══ DATA STREAM LINES ══ */
function DataStreams() {
  useEffect(() => {
    const colors = ["rgba(124,58,237,", "rgba(37,99,235,", "rgba(16,185,129,", "rgba(251,146,60,"];
    const streams = Array.from({ length: 12 }, (_, i) => {
      const el = document.createElement("div");
      const dur = 6 + Math.random() * 10;
      const delay = Math.random() * 8;
      const left = 5 + Math.random() * 90;
      const height = 60 + Math.random() * 120;
      const color = colors[Math.floor(Math.random() * colors.length)];
      el.style.cssText = `position:fixed;left:${left}%;top:-${height}px;width:1px;height:${height}px;pointer-events:none;z-index:0;background:linear-gradient(180deg,transparent,${color}0.7),transparent);animation:dataStream ${dur}s ${delay}s linear infinite`;
      document.body.appendChild(el);
      return el;
    });
    return () => streams.forEach(s => s.remove());
  }, []);
  return null;
}

/* ══ FLOATING PARTICLES ══ */
function FloatingParticles() {
  useEffect(() => {
    const colors = ["rgba(167,139,250,", "rgba(96,165,250,", "rgba(52,211,153,", "rgba(251,146,60,", "rgba(196,181,253,"];
    const particles = Array.from({ length: 22 }, (_, i) => {
      const el = document.createElement("div");
      const size = 2 + Math.random() * 5;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const dur = 10 + Math.random() * 20;
      const delay = Math.random() * 18;
      const left = Math.random() * 100;
      const shape = Math.random() > 0.7 ? "2px" : "50%";
      el.style.cssText = `position:fixed;pointer-events:none;z-index:0;width:${size}px;height:${size}px;border-radius:${shape};background:${color}0.7);box-shadow:0 0 ${size * 2}px ${color}0.5);left:${left}%;bottom:-10px;animation:floatParticle ${dur}s ${delay}s linear infinite`;
      document.body.appendChild(el);
      return el;
    });
    return () => particles.forEach(p => p.remove());
  }, []);
  return null;
}

/* ══ AURORA RAYS ══ */
function AuroraRays() {
  useEffect(() => {
    const rays = Array.from({ length: 8 }, (_, i) => {
      const el = document.createElement("div");
      const hue = 260 + i * 15;
      const angle = -30 + i * 10;
      const left = 5 + i * 12;
      const dur = 4 + i * 0.8;
      const delay = i * 0.5;
      el.style.cssText = `position:fixed;top:0;left:${left}%;width:2px;height:40vh;pointer-events:none;z-index:0;background:linear-gradient(180deg,hsla(${hue},70%,65%,0),hsla(${hue},70%,65%,0.25),hsla(${hue},70%,65%,0));transform-origin:top center;transform:rotate(${angle}deg) scaleY(0.3);animation:auroraRay ${dur}s ${delay}s ease-in-out infinite;filter:blur(3px)`;
      document.body.appendChild(el);
      return el;
    });
    return () => rays.forEach(r => r.remove());
  }, []);
  return null;
}

/* ══ CLICK BURST ══ */
function useClickBurst() {
  useEffect(() => {
    const burst = (e) => {
      const colors = ["#a78bfa", "#60a5fa", "#34d399", "#f472b6", "#c4b5fd"];
      Array.from({ length: 8 }).forEach((_, i) => {
        const dot = document.createElement("div");
        const angle = (i / 8) * Math.PI * 2;
        const dist = 30 + Math.random() * 30;
        const size = 4 + Math.random() * 4;
        Object.assign(dot.style, {
          position: "fixed", zIndex: 9996, pointerEvents: "none",
          width: `${size}px`, height: `${size}px`, borderRadius: "50%",
          background: colors[Math.floor(Math.random() * colors.length)],
          left: `${e.clientX}px`, top: `${e.clientY}px`,
          transform: "translate(-50%,-50%)",
          transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)",
          opacity: "1",
        });
        document.body.appendChild(dot);
        requestAnimationFrame(() => {
          dot.style.transform = `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px)) scale(0)`;
          dot.style.opacity = "0";
        });
        setTimeout(() => dot.remove(), 550);
      });
    };
    window.addEventListener("click", burst);
    return () => window.removeEventListener("click", burst);
  }, []);
}

/* ══ TYPEWRITER HOOK ══ */
function useTypewriter(words, speed = 100, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx(c => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx(w => (w + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx(c => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);
  return display;
}

/* ══ COUNTER HOOK (animates number on scroll into view) ══ */
function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const num = parseFloat(target.replace(/[^0-9.]/g, ""));
        const suffix = target.replace(/[0-9.]/g, "");
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 4);
          const current = num * ease;
          setCount(Number.isInteger(num) ? Math.floor(current) + suffix : current.toFixed(2) + suffix);
          if (progress < 1) requestAnimationFrame(tick);
          else setCount(target);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [target, duration]);
  return { ref, count };
}
/* ══ RIBBON SPHERE (Three.js) ══ */
function RibbonSphere() {
  const mountRef = useRef(null);
  useEffect(() => {
    const el = mountRef.current; if (!el) return;
    const W = el.offsetWidth || 420, H = el.offsetHeight || 420;

    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.onload = () => {
      const THREE = window.THREE;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.shadowMap.enabled = true;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 200);
      camera.position.z = 3.6;

      // ── Star field background ──
      const starGeo = new THREE.BufferGeometry();
      const starPos = [];
      for (let i = 0; i < 1800; i++) {
        const r = 40 + Math.random() * 60;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        starPos.push(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi));
      }
      starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, transparent: true, opacity: 0.65 });
      scene.add(new THREE.Points(starGeo, starMat));

      // ── Core planet (dark, deep) ──
      const coreGeo = new THREE.SphereGeometry(0.9, 64, 64);
      const coreMat = new THREE.MeshPhongMaterial({
        color: 0x050510, emissive: 0x120830, emissiveIntensity: 0.8, shininess: 120,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      scene.add(core);

      // ── Continent patches (green/teal like reference) ──
      const patchCols = [0x1a8a3a, 0x0d7a5c, 0x267a4a, 0x0f6040, 0x1a7050, 0x0e5535];
      for (let p = 0; p < 8; p++) {
        const geo = new THREE.SphereGeometry(0.915, 14, 10,
          Math.random() * Math.PI * 2, Math.PI * 0.28,
          Math.random() * Math.PI, Math.PI * 0.22);
        const mat = new THREE.MeshPhongMaterial({
          color: patchCols[p % 6], emissive: patchCols[p % 6],
          emissiveIntensity: 0.3, transparent: true, opacity: 0.82
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI * 2, 0);
        scene.add(mesh);
      }

      // ── City lights (warm orange glow clusters) ──
      const litRegions = [
        [0.2, 0.4], [0.5, 0.2], [-0.3, 0.6], [0.7, -0.3],
        [-0.5, -0.4], [0.1, -0.6], [0.6, 0.5], [-0.7, 0.2]
      ];
      litRegions.forEach(([tx, ty]) => {
        const clusterGeo = new THREE.BufferGeometry();
        const cpts = [];
        for (let i = 0; i < 120; i++) {
          const phi = Math.acos(ty + (Math.random() - 0.5) * 0.5);
          const theta = tx * Math.PI + (Math.random() - 0.5) * 0.6;
          const r = 0.925;
          cpts.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
        }
        clusterGeo.setAttribute("position", new THREE.Float32BufferAttribute(cpts, 3));
        const cmat = new THREE.PointsMaterial({ color: 0xff9020, size: 0.022, transparent: true, opacity: 0.8 });
        scene.add(new THREE.Points(clusterGeo, cmat));
      });

      // ── Atmosphere glow ──
      const atmGeo = new THREE.SphereGeometry(1.08, 32, 32);
      const atmMat = new THREE.MeshPhongMaterial({
        color: 0x2244aa, emissive: 0x1133aa, emissiveIntensity: 0.15,
        transparent: true, opacity: 0.12, side: THREE.BackSide,
      });
      scene.add(new THREE.Mesh(atmGeo, atmMat));

      // ── Ribbon bands (matching reference: many, sweeping, blue-purple) ──
      const BANDS = 32;
      const ribbons = [];
      for (let b = 0; b < BANDS; b++) {
        const t = b / BANDS;
        const angle = t * Math.PI * 3.2;
        const tilt = (t - 0.5) * Math.PI * 1.3;
        const ptList = [];
        const SEGS = 100;
        for (let s = 0; s <= SEGS; s++) {
          const u = (s / SEGS) * Math.PI * 2;
          const wave = Math.sin(u * 4 + angle) * 0.05;
          const r = 1.02 + wave;
          const x = r * Math.cos(u) * Math.cos(tilt);
          const y = r * Math.sin(tilt) + Math.sin(u * 2 + angle * 0.7) * 0.14;
          const z = r * Math.sin(u) * Math.cos(tilt);
          ptList.push(new THREE.Vector3(x, y, z));
        }
        const curve = new THREE.CatmullRomCurve3(ptList, true);
        const tubeGeo = new THREE.TubeGeometry(curve, 100, 0.018 + Math.random() * 0.012, 7, false);

        // Purple-to-blue gradient matching reference
        const hue = 0.65 + t * 0.18;
        const sat = 0.45 + Math.sin(t * 5) * 0.1;
        const lig = 0.62 + Math.sin(t * 8) * 0.12;
        const col = new THREE.Color().setHSL(hue, sat, lig);

        const tubeMat = new THREE.MeshPhongMaterial({
          color: col, emissive: col, emissiveIntensity: 0.18,
          transparent: true, opacity: 0.50 + Math.sin(t * 9) * 0.18,
          shininess: 80,
        });
        const tube = new THREE.Mesh(tubeGeo, tubeMat);
        scene.add(tube);
        ribbons.push({
          mesh: tube,
          speed: 0.0025 + Math.random() * 0.0025,
          waveAmp: 0.04 + Math.random() * 0.04,
          phase: Math.random() * Math.PI * 2,
        });
      }

      // ── Lights ──
      scene.add(new THREE.AmbientLight(0x2a1a5a, 1.4));
      const sun = new THREE.DirectionalLight(0xb080ff, 2.2);
      sun.position.set(4, 5, 3); scene.add(sun);
      const fill = new THREE.PointLight(0x4070ff, 1.5, 10);
      fill.position.set(-3, 1, 2); scene.add(fill);
      const back = new THREE.PointLight(0x00aaff, 0.8, 8);
      back.position.set(0, -3, -2); scene.add(back);
      const rim = new THREE.PointLight(0xff80ff, 0.6, 6);
      rim.position.set(2, 0, -3); scene.add(rim);

      // ── Mouse interaction ──
      let mx = 0, my = 0, mxSmooth = 0, mySmooth = 0;
      const onMouse = (e) => {
        const rect = el.getBoundingClientRect();
        mx = ((e.clientX - rect.left) / W - 0.5) * 0.7;
        my = ((e.clientY - rect.top) / H - 0.5) * 0.7;
      };
      el.addEventListener("mousemove", onMouse);

      // ── Animate ──
      let frame;
      const animate = () => {
        frame = requestAnimationFrame(animate);
        const t = performance.now() * 0.001;

        core.rotation.y += 0.0025;
        core.rotation.x += 0.0008;

        ribbons.forEach((r, i) => {
          r.mesh.rotation.y += r.speed;
          r.mesh.rotation.x = Math.sin(t * 0.35 + r.phase + i * 0.2) * r.waveAmp;
          r.mesh.rotation.z = Math.cos(t * 0.28 + r.phase + i * 0.15) * r.waveAmp * 0.6;
          // Subtle opacity pulse
          r.mesh.material.opacity = 0.42 + Math.sin(t * 0.6 + i * 0.3) * 0.16;
        });

        mxSmooth += (mx - mxSmooth) * 0.04;
        mySmooth += (my - mySmooth) * 0.04;
        scene.rotation.y += (mxSmooth - scene.rotation.y) * 0.05;
        scene.rotation.x += (-mySmooth - scene.rotation.x) * 0.05;

        renderer.render(scene, camera);
      };
      animate();

      const onResize = () => {
        const nW = el.offsetWidth, nH = el.offsetHeight;
        renderer.setSize(nW, nH); camera.aspect = nW / nH; camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      el._cleanup = () => {
        cancelAnimationFrame(frame);
        el.removeEventListener("mousemove", onMouse);
        window.removeEventListener("resize", onResize);
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      };
    };
    document.head.appendChild(script);
    return () => { if (el._cleanup) el._cleanup(); if (script.parentNode) script.parentNode.removeChild(script); };
  }, []);

  return (
    <div ref={mountRef} style={{
      width: "clamp(300px,34vw,460px)", height: "clamp(300px,34vw,460px)",
      flexShrink: 0, cursor: "grab",
      filter: "drop-shadow(0 0 60px rgba(100,60,220,0.6)) drop-shadow(0 0 120px rgba(60,100,220,0.3))",
    }} />
  );
}
/* ══ MAGNETIC BUTTON ══ */
function MagBtn({ children, primary, style: extra = {}, onClick, extraClass = "" }) {
  const ref = useRef(null), shineRef = useRef(null);
  const onMove = (e) => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); const dx = (e.clientX - r.left - r.width / 2) * 0.35, dy = (e.clientY - r.top - r.height / 2) * 0.35; el.style.transform = `translate(${dx}px,${dy}px) scale(1.07)`; if (shineRef.current) { const px = ((e.clientX - r.left) / r.width) * 100, py = ((e.clientY - r.top) / r.height) * 100; shineRef.current.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.18) 0%, transparent 55%)`; } };
  const onLeave = (e) => { const el = ref.current; if (el) el.style.transform = ""; if (shineRef.current) shineRef.current.style.background = "transparent"; if (!primary && el) { el.style.background = "transparent"; el.style.borderColor = "rgba(124,58,237,0.45)"; } };
  const onDown = (e) => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); const span = document.createElement("span"); const sz = Math.max(r.width, r.height) * 2.2; Object.assign(span.style, { position: "absolute", borderRadius: "50%", pointerEvents: "none", width: `${sz}px`, height: `${sz}px`, left: `${e.clientX - r.left - sz / 2}px`, top: `${e.clientY - r.top - sz / 2}px`, background: "rgba(255,255,255,0.15)", transform: "scale(0)", animation: "ripple 0.6s ease-out forwards" }); el.appendChild(span); setTimeout(() => span.remove(), 700); };
  const base = { padding: "14px 28px", borderRadius: 12, fontFamily: "'DM Sans',sans-serif", fontSize: 14.5, fontWeight: 600, letterSpacing: 0.3, cursor: "pointer", position: "relative", overflow: "hidden", willChange: "transform", transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1),box-shadow 0.3s ease", ...(primary ? { background: "linear-gradient(135deg,#7c3aed,#2563eb)", color: "#fff", border: "none", boxShadow: "0 4px 24px rgba(124,58,237,0.42),inset 0 1px 0 rgba(255,255,255,0.15)" } : { background: "transparent", color: "#c4b5fd", border: "1.5px solid rgba(124,58,237,0.45)" }), ...extra };
  return (
    <button ref={ref} style={base} className={extraClass} onMouseMove={onMove} onMouseLeave={onLeave} onMouseDown={onDown} onClick={onClick}
      onMouseEnter={(e) => { if (primary) e.currentTarget.style.boxShadow = "0 10px 44px rgba(124,58,237,0.7),0 0 0 1.5px rgba(196,181,253,0.4),inset 0 1px 0 rgba(255,255,255,0.2)"; else { e.currentTarget.style.background = "rgba(124,58,237,0.1)"; e.currentTarget.style.borderColor = "#c4b5fd"; e.currentTarget.style.boxShadow = "0 0 20px rgba(124,58,237,0.2)"; } }}>
      <div ref={shineRef} style={{ position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none", transition: "background 0.1s" }} />
      {children}
    </button>
  );
}

/* ══ ANIMATED BACKGROUND ══ */
function AnimatedBackground() {
  const canvas = useRef(null);
  useEffect(() => {
    const cvs = canvas.current; if (!cvs) return;
    const ctx = cvs.getContext("2d");
    let W = cvs.width = window.innerWidth, H = cvs.height = window.innerHeight;
    const onResize = () => { W = cvs.width = window.innerWidth; H = cvs.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    const N = 65, nodes = Array.from({ length: N }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, size: 1 + Math.random() * 1.2 }));
    const BANDS = 5, waves = Array.from({ length: BANDS }, (_, i) => ({ amplitude: 40 + i * 18, frequency: 0.003 + i * 0.0008, speed: 0.004 + i * 0.002, offset: (i / BANDS) * Math.PI * 2, color: `rgba(${[167, 96][i % 2]},${[139, 58][i % 2]},${[250, 237][i % 2]},${0.025 - i * 0.003})`, y: (H / (BANDS + 1)) * (i + 1) }));
    let frame = 0, raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H); frame++;
      waves.forEach(w => { ctx.beginPath(); for (let x = 0; x <= W; x += 3) { const y = w.y + Math.sin(x * w.frequency + frame * w.speed + w.offset) * w.amplitude; x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.strokeStyle = w.color; ctx.lineWidth = 1.2; ctx.stroke(); });
      nodes.forEach(n => { n.x += n.vx; n.y += n.vy; if (n.x < 0 || n.x > W) n.vx *= -1; if (n.y < 0 || n.y > H) n.vy *= -1; });
      for (let i = 0; i < N; i++)for (let j = i + 1; j < N; j++) { const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y, d = Math.sqrt(dx * dx + dy * dy); if (d < 150) { ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.strokeStyle = `rgba(167,139,250,${(1 - d / 150) * 0.1})`; ctx.lineWidth = 0.7; ctx.stroke(); } }
      nodes.forEach(n => { ctx.beginPath(); ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2); ctx.fillStyle = `rgba(167,139,250,${0.2 + Math.sin(frame * 0.02 + n.x) * 0.15})`; ctx.fill(); });
      const sx = ((frame * 0.5) % (W + 600)) - 300, sg = ctx.createLinearGradient(sx, 0, sx + 320, 0);
      sg.addColorStop(0, "transparent"); sg.addColorStop(0.4, "rgba(167,139,250,0.045)"); sg.addColorStop(0.6, "rgba(96,165,250,0.03)"); sg.addColorStop(1, "transparent");
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, background: "#04040e" }} />
      <div style={{ position: "absolute", top: "20%", left: "50%", width: "160%", height: "55%", transform: "translateX(-50%)", background: "conic-gradient(from 180deg at 50% 50%, rgba(124,58,237,0.07) 0deg, rgba(37,99,235,0.04) 90deg, rgba(6,182,212,0.03) 180deg, rgba(16,185,129,0.02) 270deg, rgba(124,58,237,0.07) 360deg)", filter: "blur(90px)", animation: "aurora 30s linear infinite", borderRadius: "50%" }} />
      <div style={{ position: "absolute", top: "3%", left: "8%", width: 750, height: 750, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.17) 0%, transparent 68%)", animation: "orb1 16s ease-in-out infinite", filter: "blur(70px)" }} />
      <div style={{ position: "absolute", top: "58%", right: "3%", width: 650, height: 650, borderRadius: "50%", background: "radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 68%)", animation: "orb2 20s ease-in-out infinite", filter: "blur(70px)" }} />
      <div style={{ position: "absolute", bottom: "3%", left: "32%", width: 550, height: 550, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 68%)", animation: "orb3 25s ease-in-out infinite", filter: "blur(70px)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(124,58,237,0.032) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.032) 1px, transparent 1px)", backgroundSize: "90px 90px" }} />
      <canvas ref={canvas} style={{ position: "absolute", inset: 0 }} />
    </div>
  );
}

/* ══ NAVBAR ══ */
function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false), [open, setOpen] = useState(false);
  const indicatorRef = useRef(null), navRef = useRef(null);
  useEffect(() => { const h = () => setScrolled(window.scrollY > 30); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);
  useEffect(() => {
    if (!navRef.current || !indicatorRef.current) return;
    const btn = navRef.current.querySelector(`[data-nav="${active}"]`); if (!btn) return;
    const r = btn.getBoundingClientRect(), nr = navRef.current.getBoundingClientRect();
    indicatorRef.current.style.left = `${r.left - nr.left}px`; indicatorRef.current.style.width = `${r.width}px`; indicatorRef.current.style.opacity = "1";
  }, [active]);
  const go = (id) => { document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, height: 68, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 6%", background: scrolled ? "rgba(4,4,14,0.9)" : "transparent", backdropFilter: scrolled ? "blur(28px) saturate(180%)" : "none", borderBottom: scrolled ? "1px solid rgba(124,58,237,0.1)" : "none", transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)" }}>
      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 800, background: "linear-gradient(135deg,#c4b5fd,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", cursor: "pointer", letterSpacing: 0.5 }} onClick={() => go("Home")}>Portfolio</div>
      <div ref={navRef} className="nav-links" style={{ display: "flex", gap: 2, position: "relative" }}>
        <div ref={indicatorRef} style={{ position: "absolute", height: "calc(100% - 8px)", top: 4, borderRadius: 8, background: "rgba(124,58,237,0.14)", transition: "left 0.4s cubic-bezier(0.34,1.56,0.64,1),width 0.4s cubic-bezier(0.34,1.56,0.64,1)", pointerEvents: "none", opacity: 0 }} />
        {NAV_LINKS.map(l => (
          <button key={l} data-nav={l.toLowerCase()} onClick={() => go(l)} style={{ background: "none", border: "none", color: active === l.toLowerCase() ? "#c4b5fd" : "rgba(255,255,255,0.5)", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: active === l.toLowerCase() ? 600 : 400, cursor: "pointer", padding: "8px 12px", borderRadius: 8, transition: "color 0.25s,transform 0.2s", letterSpacing: 0.3, position: "relative", zIndex: 1 }}
            onMouseEnter={e => { e.currentTarget.style.color = "#e2d9fa"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = active === l.toLowerCase() ? "#c4b5fd" : "rgba(255,255,255,0.5)"; e.currentTarget.style.transform = ""; }}
          >{l}</button>
        ))}
      </div>
      <button onClick={() => setOpen(!open)} className="ham" style={{ background: "none", border: "none", color: "#a78bfa", cursor: "pointer", fontSize: 22, display: "none" }}>{open ? "✕" : "☰"}</button>
      {open && <div style={{ position: "absolute", top: 68, left: 0, right: 0, background: "rgba(4,4,14,0.98)", backdropFilter: "blur(24px)", padding: "16px 20px 24px", borderBottom: "1px solid rgba(124,58,237,0.12)", display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV_LINKS.map(l => <button key={l} onClick={() => go(l)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, cursor: "pointer", padding: "13px 8px", textAlign: "left", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>{l}</button>)}
      </div>}
    </nav>
  );
}

/* ══ SECTION LABEL ══ */
function SectionLabel({ label, title, align = "center" }) {
  const isLeft = align === "left";
  return (
    <div className="reveal" style={{ textAlign: align, marginBottom: 8, ...(isLeft ? {} : {}) }}>
      <span className="neon-label" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)", borderRadius: 100, padding: "5px 18px", color: "#a78bfa", fontSize: 12, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 16 }}>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#a78bfa", display: "inline-block", animation: "pulse-ring 2s ease-in-out infinite" }} />
        {label}
      </span>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(28px,4.5vw,54px)", fontWeight: 800, background: "linear-gradient(135deg,#fff 15%,#c4b5fd 55%,#818cf8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", margin: "0 0 14px 0", lineHeight: 1.1 }}>{title}</h2>
      <span className="section-underline" style={{ width: 60, ...(isLeft ? { margin: "0" } : {}) }} />
    </div>
  );
}

/* ══ GLASS ══ */
function Glass({ children, style = {}, hov = false, tilt = false }) {
  const [h, setH] = useState(false);
  const tp = use3DTilt(8);
  if (tilt) return (
    <div ref={tp.ref} onMouseMove={tp.onMove} onMouseEnter={tp.onEnter} onMouseLeave={tp.onLeave}
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, backdropFilter: "blur(24px)", transition: "border-color 0.3s", position: "relative", overflow: "hidden", willChange: "transform", ...style }}>
      <div ref={tp.glowRef} style={{ position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none", transition: "background 0.1s" }} />
      {children}
    </div>
  );
  return (
    <div onMouseEnter={() => hov && setH(true)} onMouseLeave={() => hov && setH(false)}
      style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, backdropFilter: "blur(24px)", transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)", ...(hov && h ? { transform: "translateY(-6px)", boxShadow: "0 20px 56px rgba(124,58,237,0.22)", borderColor: "rgba(124,58,237,0.3)" } : {}), ...style }}>
      {children}
    </div>
  );
}

/* ══ HERO ══ */
function Hero() {
  const [vis, setVis] = useState(false);
  const parallaxBg = useParallax(0.15), parallaxImg = useParallax(0.08);
  const typed = useTypewriter(["Full-Stack Developer", "MERN Stack Engineer", "React.js Developer", "Node.js Developer"], 80, 2000);
  useEffect(() => { setTimeout(() => setVis(true), 100); }, []);
  const t = (d) => ({ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(36px)", transition: `opacity 1s cubic-bezier(0.16,1,0.3,1) ${d}s,transform 1s cubic-bezier(0.16,1,0.3,1) ${d}s` });
  const SOCIALS = [
    { href: "https://github.com/MahithaRenu6", label: "GitHub", color: "#c4b5fd", hoverBg: "rgba(124,58,237,0.15)", svg: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg> },
    { href: "https://www.linkedin.com/in/ederenu/", label: "LinkedIn", color: "#60a5fa", hoverBg: "rgba(37,99,235,0.15)", svg: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
    { href: "mailto:edemahitharenu@gmail.com", label: "Email", color: "#34d399", hoverBg: "rgba(16,185,129,0.15)", svg: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg> },
  ];
  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px 6% 80px", position: "relative", zIndex: 1, overflow: "visible" }}
      onMouseMove={e => {
        const spotlight = document.getElementById("hero-spotlight");
        if (spotlight) { spotlight.style.left = `${e.clientX}px`; spotlight.style.top = `${e.clientY}px`; }
      }}>
      {/* Clipped background layer */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
        <div id="hero-spotlight" style={{ position: "fixed", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)", pointerEvents: "none", transform: "translate(-50%,-50%)", transition: "left 0.15s ease, top 0.15s ease", zIndex: 0 }} />
        {[{ top: "15%", left: "3%", size: 60, opacity: 0.08, delay: "0s" }, { top: "70%", left: "1%", size: 40, opacity: 0.06, delay: "1.5s" }, { top: "40%", right: "3%", size: 50, opacity: 0.07, delay: "0.8s" }].map((h, i) => (
          <div key={i} className="hex-pulse" style={{ position: "absolute", top: h.top, left: h.left, right: h.right, width: h.size, height: h.size, opacity: h.opacity, animationDelay: h.delay, pointerEvents: "none", zIndex: 0 }}>
            <svg viewBox="0 0 100 100" fill="none" stroke="#a78bfa" strokeWidth="1.5"><polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" /></svg>
          </div>
        ))}
        <div ref={parallaxBg} style={{ position: "absolute", top: "8%", right: "6%", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.13) 0%, transparent 70%)", filter: "blur(50px)", pointerEvents: "none" }} />
      </div>
      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 72, alignItems: "center" }} className="h-grid">
        <div className="hero-content">
          <div style={{ ...t(0), display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 40, height: 1.5, background: "linear-gradient(90deg,transparent,#a78bfa)" }} />
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", letterSpacing: 2.5, textTransform: "uppercase" }}>Hello, I'm</span>
          </div>
          <h1 style={{ ...t(0.1), fontFamily: "'Playfair Display',serif", fontSize: "clamp(34px, 6.5vw, 86px)", fontWeight: 800, lineHeight: 1.05, marginBottom: 16, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            <span style={{ background: "linear-gradient(135deg,#fff 0%,#c4b5fd 35%,#818cf8 65%,#60a5fa 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundSize: "200% auto", animation: "shimmer-text 4s linear infinite" }}>Ede Mahitha Renu</span>
          </h1>
          <div style={{ ...t(0.22), fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(18px,2.2vw,28px)", fontWeight: 500, color: "#a78bfa", marginBottom: 32, letterSpacing: 0.5 }}>
            <span>{typed}</span>
            <span style={{ animation: "blink 1s step-end infinite", opacity: 0.8, color: "#fff", marginLeft: 2 }}>|</span>
          </div>
          <p style={{ ...t(0.34), fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(15px,1.8vw,18px)", color: "rgba(255,255,255,0.55)", lineHeight: 1.8, maxWidth: 620, marginBottom: 48 }}>
            I build <span style={{ color: "#c4b5fd", fontWeight: 600 }}>scalable, high-performance</span> web applications focusing on clean architecture, efficient backend systems, and seamless user experiences that solve real-world problems.
          </p>
          <div className="hero-btns" style={{ ...t(0.44), display: "flex", gap: 16, flexWrap: "nowrap", marginBottom: 48, width: "max-content" }}>
            <MagBtn primary onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} extraClass="btn-primary-glow">View Projects</MagBtn>
            <MagBtn onClick={() => window.open("https://drive.google.com/uc?export=download&id=14Ztmg1pR3XMXwj3ULQViF4wYIZpnavqT", "_blank", "noopener,noreferrer")}>Download Resume</MagBtn>
            <MagBtn onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>Contact Me</MagBtn>
          </div>
          <div style={{ ...t(0.62), display: "flex", gap: 14, marginBottom: 0, alignItems: "center" }} className="magnetic-float">
            {SOCIALS.map(s => (
              <a key={s.label} href={s.href} target={s.href.startsWith("mailto") ? "_self" : "_blank"} rel="noopener noreferrer" title={s.label}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 46, height: 46, borderRadius: 13, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: s.color, textDecoration: "none", transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)", position: "relative", overflow: "hidden" }}
                onMouseEnter={e => { e.currentTarget.style.background = s.hoverBg; e.currentTarget.style.borderColor = s.color + "60"; e.currentTarget.style.transform = "translateY(-4px) scale(1.08)"; e.currentTarget.style.boxShadow = `0 10px 30px ${s.color}30`; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
              >{s.svg}</a>
            ))}
            <div style={{ width: 1, height: 32, background: "rgba(255,255,255,0.1)", marginLeft: 4 }} />
            <span style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase" }}>Connect</span>
          </div>
        </div>
        <div ref={parallaxImg} className="hero-img" style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateX(50px)", transition: "opacity 1.2s ease 0.25s,transform 1.2s cubic-bezier(0.16,1,0.3,1) 0.25s", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: -30, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.35), transparent 70%)", filter: "blur(25px)", animation: "pulse-ring 3s ease-in-out infinite" }} />
            <div style={{ position: "relative", width: "clamp(200px,20vw,280px)", height: "clamp(200px,20vw,280px)", borderRadius: "50%", padding: 5, background: "linear-gradient(45deg, #7c3aed, #2563eb, #34d399, #7c3aed)", backgroundSize: "400% 400%", animation: "gradientShift 8s ease infinite", boxShadow: "0 0 60px rgba(124,58,237,0.5), 0 0 100px rgba(124,58,237,0.2)" }}>
              <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", background: "#04040e" }}>
              <img src="/mahitha_profile.png" alt="Ede Mahitha Renu" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
            </div>
          </div>
        </div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", opacity: vis ? 1 : 0, transition: "opacity 1.2s ease 1.4s", display: "flex", flexDirection: "column", alignItems: "center", gap: 7 }}>
        <div style={{ color: "rgba(255,255,255,0.22)", fontSize: 10.5, fontFamily: "'DM Sans',sans-serif", letterSpacing: 2.5, textTransform: "uppercase" }}>Scroll</div>
        <div style={{ width: 1.5, height: 40, background: "linear-gradient(180deg,rgba(167,139,250,0.65),transparent)", animation: "scroll-line 2.2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}

/* ══ ABOUT ══ */
function About() {
  const edu = [
    { school: "Lovely Professional University", degree: "B.Tech – Computer Science & Engineering", location: "Phagwara, Punjab", period: "Aug 2023 – Present", badge: "CGPA: 8.50", color: "#a78bfa" },
    { school: "Sri Chaitanya Jr College", degree: "Intermediate – MPC", location: "Kadapa, Andhra Pradesh", period: "Apr 2021 – Mar 2023", badge: "97%", color: "#60a5fa" },
    { school: "ZP High School", degree: "Secondary Education – 10th Grade", location: "Kadapa, Andhra Pradesh", period: "Apr 2020 – Mar 2021", badge: "98%", color: "#34d399" },
  ];
  return (
    <section id="about" style={{ padding: "110px 6%", position: "relative", zIndex: 1, overflow: "hidden" }}>
      {/* Decorative globe — floats in background right side */}
      <div style={{
        position: "absolute", right: "-8%", top: "50%", transform: "translateY(-50%)",
        width: "clamp(280px,30vw,420px)", height: "clamp(280px,30vw,420px)",
        opacity: 0.22, pointerEvents: "none", zIndex: 0,
        filter: "blur(1px)",
        animation: "float 7s ease-in-out infinite",
      }}>
        <RibbonSphere />
      </div>
      <div style={{ maxWidth: 1160, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel label="About Me" title="Who I Am" align="center" />
        <div className="ab-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginTop: 60, alignItems: "start" }}>
          <div className="reveal-left" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "32px 34px", backdropFilter: "blur(24px)", position: "relative", overflow: "hidden", transition: "border-color 0.3s,box-shadow 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(124,58,237,0.3)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(124,58,237,0.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = ""; }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,#a78bfa,transparent)" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                <div style={{ width: 40, height: 40, borderRadius: 11, background: "rgba(124,58,237,0.14)", border: "1px solid rgba(124,58,237,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
                </div>
                <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 17, fontWeight: 700, color: "#fff", margin: 0 }}>Professional Summary</h3>
              </div>
              <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "'DM Sans',sans-serif", fontSize: 15.5, lineHeight: 1.85, margin: 0, textAlign: "left" }}>
                I am a <span style={{ color: "#a78bfa", fontWeight: 600 }}>Full-Stack Developer</span> and B.Tech CSE student at Lovely Professional University. With strong foundations in <span style={{ color: "#60a5fa", fontWeight: 500 }}>React, Node.js, Express.js, and MongoDB</span>, I specialize in building end-to-end MERN stack applications with RESTful APIs and modern frontend development.
              </p>
            </div>
            <div style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "32px 34px", backdropFilter: "blur(24px)", position: "relative", overflow: "hidden", transition: "border-color 0.3s,box-shadow 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(96,165,250,0.3)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(37,99,235,0.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = ""; }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,#60a5fa,transparent)" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                <div style={{ width: 40, height: 40, borderRadius: 11, background: "rgba(37,99,235,0.14)", border: "1px solid rgba(96,165,250,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                </div>
                <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 17, fontWeight: 700, color: "#fff", margin: 0 }}>What Drives Me</h3>
              </div>
              <p style={{ color: "rgba(255,255,255,0.65)", fontFamily: "'DM Sans',sans-serif", fontSize: 15.5, lineHeight: 1.85, margin: 0, textAlign: "left" }}>
                I continuously improve my problem-solving skills through <span style={{ color: "#60a5fa", fontWeight: 500 }}>Data Structures & Algorithms</span> and real-world projects. I thrive on solving complex challenges and transforming ideas into functional, scalable systems.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
              {[{ v: "2+", l: "Projects Built", color: "#a78bfa", bg: "rgba(124,58,237,0.1)", border: "rgba(124,58,237,0.22)" }, { v: "100+", l: "LeetCode Solved", color: "#fb923c", bg: "rgba(251,146,60,0.08)", border: "rgba(251,146,60,0.22)" }].map(s => (
                <div key={s.l} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 16, padding: "22px 16px", textAlign: "center", cursor: "default", transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1),box-shadow 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 30px ${s.border}`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.v}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans',sans-serif", fontSize: 11.5, letterSpacing: 0.5, marginTop: 7, lineHeight: 1.3 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal-right" style={{ textAlign: "left" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
              <span style={{ fontSize: 24 }}>🎓</span>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, fontWeight: 700, color: "#fff", margin: 0 }}>Education</h3>
            </div>
            <div style={{ position: "relative", paddingLeft: 28 }}>
              <div style={{ position: "absolute", left: 7, top: 8, bottom: 8, width: 2, background: "linear-gradient(180deg,#a78bfa,#60a5fa,#34d399)", borderRadius: 2, opacity: 0.5 }} />
              {edu.map((e, i) => (
                <div key={i} style={{ position: "relative", marginBottom: i < edu.length - 1 ? 20 : 0 }}>
                  <div style={{ position: "absolute", left: -22, top: 22, width: 14, height: 14, borderRadius: "50%", background: e.color, boxShadow: `0 0 12px ${e.color}80,0 0 0 3px rgba(4,4,14,1),0 0 0 5px ${e.color}40`, zIndex: 1 }} />
                  <div style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: "24px 26px", backdropFilter: "blur(20px)", transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)", cursor: "default", textAlign: "left" }}
                    onMouseEnter={el => { el.currentTarget.style.borderColor = e.color + "50"; el.currentTarget.style.transform = "translateX(6px)"; el.currentTarget.style.boxShadow = `0 8px 30px ${e.color}18`; }}
                    onMouseLeave={el => { el.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; el.currentTarget.style.transform = ""; el.currentTarget.style.boxShadow = ""; }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
                      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, fontWeight: 700, color: "#fff" }}>{e.school}</div>
                      <div style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, whiteSpace: "nowrap", flexShrink: 0, marginTop: 2 }}>{e.period}</div>
                    </div>
                    <div style={{ color: e.color, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600, marginBottom: 5 }}>{e.degree}</div>
                    <div style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans',sans-serif", fontSize: 13, marginBottom: 14 }}>{e.location}</div>
                    <span style={{ display: "inline-block", background: `${e.color}18`, border: `1px solid ${e.color}40`, borderRadius: 8, padding: "4px 14px", color: e.color, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600 }}>{e.badge}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══ SKILLS ══ */
const SKILL_ICONS = {
  Languages: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><polyline points="8 21 12 17 16 21" /><line x1="12" y1="17" x2="12" y2="3" /></svg>,
  Frontend: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>,
  Backend: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07M8.46 8.46a5 5 0 0 0 0 7.07" /></svg>,
  Databases: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg>,
  Tools: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>,
  "Soft Skills": <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
};

function SkillCard({ cat, color, items, delay }) {
  const { ref, onMove: tiltMove, onEnter: tiltEnter, onLeave: tiltLeave } = use3DTilt(10);
  const shineRef = useRef(null);

  const onMove = (e) => {
    tiltMove(e);
    if (!ref.current || !shineRef.current) return;
    const r = ref.current.getBoundingClientRect();
    const gx = ((e.clientX - r.left) / r.width) * 100;
    const gy = ((e.clientY - r.top) / r.height) * 100;
    shineRef.current.style.background = `radial-gradient(ellipse at ${gx}% ${gy}%, rgba(255,255,255,0.1) 0%, transparent 55%)`;
  };
  const onEnter = (e) => {
    tiltEnter(e);
    if (ref.current) {
      ref.current.style.background = `linear-gradient(135deg, ${color}22 0%, ${color}10 50%, rgba(255,255,255,0.03) 100%)`;
      ref.current.style.borderColor = `${color}60`;
      ref.current.style.boxShadow = `0 16px 48px ${color}28, 0 0 0 1px ${color}30`;
    }
  };
  const onLeave = (e) => {
    tiltLeave(e);
    if (shineRef.current) shineRef.current.style.background = "transparent";
    if (ref.current) {
      ref.current.style.background = "rgba(255,255,255,0.028)";
      ref.current.style.borderColor = "rgba(255,255,255,0.08)";
      ref.current.style.boxShadow = "";
    }
  };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseEnter={onEnter} onMouseLeave={onLeave}
      className={`reveal-scale stagger-${Math.min(delay + 1, 5)} skill-card-reveal`}
      style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: "28px 28px 26px", cursor: "default", position: "relative", overflow: "hidden", willChange: "transform", transition: "background 0.4s ease,border-color 0.3s,box-shadow 0.3s", textAlign: "left" }}>
      {/* White shine overlay */}
      <div ref={shineRef} style={{ position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none", transition: "background 0.08s", mixBlendMode: "screen", zIndex: 2 }} />
      {/* Bottom ambient glow */}
      <div style={{ position: "absolute", bottom: -30, left: "50%", transform: "translateX(-50%)", width: 180, height: 90, borderRadius: "50%", background: `radial-gradient(circle,${color}30 0%,transparent 70%)`, filter: "blur(20px)", pointerEvents: "none", transition: "opacity 0.3s" }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: `${color}18`, border: `1px solid ${color}30`, display: "flex", alignItems: "center", justifyContent: "center", color, marginBottom: 18, transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1),background 0.2s", marginLeft: 0 }}
          onMouseEnter={e => { e.currentTarget.style.background = `${color}30`; e.currentTarget.style.transform = "scale(1.12) rotate(-6deg)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = `${color}18`; e.currentTarget.style.transform = ""; }}>
          {SKILL_ICONS[cat]}
        </div>
        <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 17, fontWeight: 700, color: "#fff", marginBottom: 16, letterSpacing: 0.2 }}>{cat}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {items.map((item, idx) => (
            <span key={item} className="skill-wave" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.72)", padding: "6px 14px", borderRadius: 100, fontSize: 13, fontFamily: "'DM Sans',sans-serif", fontWeight: 500, display: "inline-block", transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)", cursor: "default" }}
              onMouseEnter={e => { e.currentTarget.style.background = `${color}20`; e.currentTarget.style.borderColor = `${color}55`; e.currentTarget.style.color = "#fff"; e.currentTarget.style.transform = "translateY(-3px) scale(1.06)"; e.currentTarget.style.boxShadow = `0 6px 18px ${color}40`; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(255,255,255,0.72)"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
            >{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "110px 6%", position: "relative", zIndex: 1, overflow: "hidden" }}>
      {/* Decorative globe left side */}
      <div style={{
        position: "absolute", left: "-10%", top: "50%", transform: "translateY(-50%)",
        width: "clamp(240px,26vw,360px)", height: "clamp(240px,26vw,360px)",
        opacity: 0.15, pointerEvents: "none", zIndex: 0,
        filter: "blur(2px)",
        animation: "float 9s ease-in-out infinite 2s",
      }}>
        <RibbonSphere />
      </div>
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel label="What I Know" title="Skills" align="center" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, marginTop: 64 }} className="skills-grid">
          {Object.entries(SKILLS).map(([cat, { color, items }], i) => <SkillCard key={cat} cat={cat} color={color} items={items} delay={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ══ PROJECT CARD ══ */
function ProjectCard({ p, delay }) {
  const cardRef = useRef(null), shineRef = useRef(null), animRef = useRef(null);
  const target = useRef({ rx: 0, ry: 0 }), current = useRef({ rx: 0, ry: 0 }), active = useRef(false);
  useEffect(() => {
    const spring = () => {
      if (!cardRef.current) return;
      current.current.rx += (target.current.rx - current.current.rx) * 0.09;
      current.current.ry += (target.current.ry - current.current.ry) * 0.09;
      const { rx, ry } = current.current;
      cardRef.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(${active.current ? 1.025 : 1},${active.current ? 1.025 : 1},1)`;
      if (active.current) { cardRef.current.style.boxShadow = `${-ry * 2}px ${rx * 2}px 50px rgba(0,0,0,0.4),0 0 40px ${p.accent}25`; cardRef.current.style.borderColor = `${p.accent}50`; }
      else { cardRef.current.style.boxShadow = ""; cardRef.current.style.borderColor = "rgba(255,255,255,0.08)"; }
      animRef.current = requestAnimationFrame(spring);
    };
    animRef.current = requestAnimationFrame(spring);
    return () => cancelAnimationFrame(animRef.current);
  }, []);
  const onMove = (e) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    target.current = { rx: -((e.clientY - r.top - r.height / 2) / (r.height / 2)) * 7, ry: ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 7 };
    // White shine follows cursor — no colour tint
    if (shineRef.current) {
      const gx = ((e.clientX - r.left) / r.width) * 100;
      const gy = ((e.clientY - r.top) / r.height) * 100;
      shineRef.current.style.background = `radial-gradient(ellipse at ${gx}% ${gy}%, rgba(255,255,255,0.09) 0%, transparent 55%)`;
    }
  };
  const onEnter = () => { active.current = true; };
  const onLeave = () => {
    active.current = false;
    target.current = { rx: 0, ry: 0 };
    if (shineRef.current) shineRef.current.style.background = "transparent";
  };

  return (
    <div ref={cardRef} onMouseMove={onMove} onMouseEnter={onEnter} onMouseLeave={onLeave}
      className={`reveal stagger-${Math.min(delay + 1, 3)} card-shimmer hover-fill`}
      style={{ background: "rgba(20,14,40,0.7)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 22, overflow: "hidden", cursor: "default", position: "relative", willChange: "transform", transition: "border-color 0.3s,box-shadow 0.3s", display: "flex", flexDirection: "column" }}>

      {/* Mouse-follow shine — subtle white gloss, no color */}
      <div ref={shineRef} style={{ position: "absolute", inset: 0, zIndex: 4, borderRadius: "inherit", pointerEvents: "none", transition: "background 0.08s", mixBlendMode: "screen" }} />

      {/* ── Project Image Banner ── */}
      <div style={{
        width: "100%", height: 220, flexShrink: 0, position: "relative", overflow: "hidden",
        background: p.illustration === "inventory" ? "linear-gradient(135deg,#1a0e35,#0e1245,#0a1828)"
          : p.illustration === "cinema" ? "linear-gradient(135deg,#06091e,#0e1535,#160830)"
            : "linear-gradient(135deg,#051a12,#0a1f2e,#061a1a)"
      }}>

        {/* ── Zoom image layer ── */}
        <div
          style={{
            position: "absolute", inset: 0,
            backgroundImage: `url(${p.imgUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transition: "transform 0.65s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease",
            zIndex: 1,
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.07)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
        />

        {/* Accent tint overlay */}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(160deg,${p.accent}18 0%,transparent 50%,rgba(4,4,14,0.5) 100%)`, pointerEvents: "none", zIndex: 2 }} />
        {/* Top accent line */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${p.accent},transparent)`, pointerEvents: "none", zIndex: 3 }} />
        {/* Bottom fade into card body */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 90, background: "linear-gradient(transparent,rgba(20,14,40,1))", pointerEvents: "none", zIndex: 3 }} />
        {/* Date badge */}
        <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(0,0,0,0.65)", backdropFilter: "blur(12px)", border: `1px solid ${p.accent}55`, borderRadius: 100, padding: "4px 14px", color: p.accent, fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 700, zIndex: 4, letterSpacing: 0.3 }}>{p.date}</div>
      </div>

      {/* ── Body ── */}
      <div style={{ padding: "24px 26px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 20, fontWeight: 800, color: "#fff", margin: "0 0 14px 0", letterSpacing: -0.2 }}>{p.title}</h3>
        <p style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, margin: "0 0 20px 0", flex: 1 }}>{p.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
          {p.tech.map(t => (
            <span key={t} style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.78)", padding: "5px 14px", borderRadius: 8, fontSize: 13, fontFamily: "'DM Sans',sans-serif", fontWeight: 600, transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)", cursor: "default" }}
              onMouseEnter={e => { e.currentTarget.style.background = `${p.accent}22`; e.currentTarget.style.borderColor = `${p.accent}55`; e.currentTarget.style.color = "#fff"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(255,255,255,0.78)"; e.currentTarget.style.transform = ""; }}
            >{t}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href={p.github} target="_blank" rel="noopener noreferrer"
            style={{ flex: 1, minWidth: 130, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "11px 18px", borderRadius: 11, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600, textDecoration: "none", transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}
            onMouseEnter={e => { e.currentTarget.style.background = `${p.accent}22`; e.currentTarget.style.borderColor = `${p.accent}55`; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px ${p.accent}25`; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
            View Source Code
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M7 7h10v10" /></svg>
          </a>
          <a href={p.demo || p.github} target="_blank" rel="noopener noreferrer"
            style={{ flex: 1, minWidth: 130, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "11px 18px", borderRadius: 11, background: `${p.accent}18`, border: `1px solid ${p.accent}40`, color: p.accent, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600, textDecoration: "none", transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}
            onMouseEnter={e => { e.currentTarget.style.background = `${p.accent}35`; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px ${p.accent}30`; }}
            onMouseLeave={e => { e.currentTarget.style.background = `${p.accent}18`; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
            View Demo Live
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M7 7h10v10" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "110px 6%", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1260, margin: "0 auto" }}>
        <SectionLabel label="What I've Built" title="Projects" align="center" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28, marginTop: 64 }} className="proj-grid">
          {PROJECTS.map((p, i) => <ProjectCard key={i} p={p} delay={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ══ INTERNSHIP ══ */
function Internship() {
  const color = "#a78bfa";
  const iconBg = "linear-gradient(135deg,#7c3aed,#2563eb)";
  const points = [
    "Expanded practical understanding of teamwork by collaborating with peers, improving communication, responsibility, and mutual support in professional environments.",
    "Advanced professional growth through structured learning and group tasks — applying problem-solving, adaptability, and time management in team responsibilities.",
    "Refined industry-oriented work ethic using HTML, CSS, JavaScript, and React while practising planning, feedback handling, and teamwork.",
  ];
  const tech = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <section id="internship" style={{ padding: "110px 6%", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel label="Experience" title="Internship" align="center" />

        <div className="reveal" style={{ marginTop: 60 }}>
          <div className="hover-fill"
            style={{ background: "rgba(255,255,255,0.026)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 20, padding: "30px 32px", backdropFilter: "blur(20px)", position: "relative", overflow: "hidden", transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)", cursor: "default", textAlign: "left" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ""; }}>


            {/* Top accent line */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${color},transparent)` }} />
            {/* Corner glow */}
            <div style={{ position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%", background: `radial-gradient(circle,${color}15 0%,transparent 70%)`, pointerEvents: "none" }} />

            {/* Header row */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 16 }}>
              {/* Icon box */}
              <div style={{ width: 52, height: 52, borderRadius: 14, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0, boxShadow: `0 6px 20px ${color}35` }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><line x1="12" y1="12" x2="12" y2="16" /><line x1="10" y1="14" x2="14" y2="14" />
                </svg>
              </div>
              {/* Title block */}
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 18, fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 4 }}>Front-End Web Development Intern</div>
                <div style={{ color, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600 }}>Edunet Foundation</div>
                <div style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans',sans-serif", fontSize: 13, marginTop: 3 }}>in collaboration with AICTE & IBM Skills Build</div>
              </div>
            </div>

            {/* Date + Certified badge */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <span style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans',sans-serif", fontSize: 13 }}>Aug '25 – Sept '25</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.3)", borderRadius: 100, padding: "3px 12px", color: "#34d399", fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 700 }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                Certified
              </span>
            </div>

            {/* Tech tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
              {tech.map(tag => (
                <span key={tag}
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.75)", padding: "5px 14px", borderRadius: 100, fontSize: 13, fontFamily: "'DM Sans',sans-serif", fontWeight: 600, transition: "all 0.25s", cursor: "default" }}
                  onMouseEnter={e => { e.currentTarget.style.background = `${color}20`; e.currentTarget.style.borderColor = `${color}50`; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(255,255,255,0.75)"; }}>
                  {tag}
                </span>
              ))}
            </div>

            {/* Bullet points */}
            <ul style={{ listStyle: "none", margin: "0 0 22px", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {points.map((pt, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "rgba(255,255,255,0.62)", fontFamily: "'DM Sans',sans-serif", fontSize: 14.5, lineHeight: 1.7 }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: color, flexShrink: 0, marginTop: 6, opacity: 0.85 }} />
                  {pt}
                </li>
              ))}
            </ul>

            {/* View Certificate button */}
            <a href="https://drive.google.com/file/d/1BkgFKYbScXp2lb40JKLTtcp8XFL4A27C/view" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 22px", borderRadius: 10, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 13.5, fontWeight: 600, textDecoration: "none", transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}
              onMouseEnter={e => { e.currentTarget.style.background = `${color}22`; e.currentTarget.style.borderColor = `${color}55`; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 20px ${color}25`; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
              View Certificate
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M7 7h10v10" /></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══ TRAINING ══ */
function Training() {
  const trainings = [
    {
      iconBg: "linear-gradient(135deg,#7c3aed,#4f46e5)",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      ),
      title: "Data Structures & Algorithms",
      org: "Cipher Schools",
      period: "Aug '25",
      color: "#a78bfa",
      certified: true,
      points: [
        "Strengthened understanding of arrays, linked lists, stacks, queues, trees, and graphs.",
        "Applied recursion, sorting, and searching algorithms for complex coding challenges.",
        "Analysed time & space complexity to select efficient problem-solving approaches.",
        "Solved 100+ DSA problems on LeetCode using learned techniques.",
      ],
      tech: ["C++", "Java", "Arrays", "Trees", "Graphs", "DP"],
    },
  ];

  const certs = [
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
      title: "Object-Oriented Programming",
      org: "iamneo Platform",
      period: "Dec '24",
      color: "#34d399",
      url: "https://drive.google.com/file/d/1SEYyy96k0hOdAKnB0njwjeTL8B6ywVj_/view",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: "Responsive Web Design",
      org: "FreeCodeCamp",
      period: "Oct '23",
      color: "#f472b6",
      url: "https://drive.google.com/file/d/1VZquA3leCheF8TTbpcAd0JA8VwodobZO/view",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      title: "Cloud Computing",
      org: "NPTEL – IIT Kharagpur",
      period: "Apr '25",
      color: "#60a5fa",
      url: "https://drive.google.com/file/d/1BDtaGRRaEUxUedxBn4m6cfk_esS6HSkA/view",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      ),
      title: "Oracle Certified Foundations Associate",
      org: "Oracle",
      period: "Mar '26",
      color: "#f97316",
      url: "https://drive.google.com/file/d/1oEx3un-MI6ph2Pwg3_om9wEsiiVbP_qG/view",
    },
  ];

  return (
    <section id="training" style={{ padding: "110px 6%", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel label="Learning & Credentials" title="Training & Certifications" align="center" />

        {/* ── Training heading ── */}
        <div className="reveal" style={{ textAlign: "center", margin: "60px 0 24px" }}>
          <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 22, fontWeight: 700, color: "#fff", margin: 0, letterSpacing: -0.2 }}>Training</h3>
        </div>

        {/* ── Training cards ── */}
        <div className="reveal" style={{ marginBottom: 16 }}>
          {trainings.map((t, i) => (
            <div key={i} className="hover-fill"
              style={{ background: "rgba(255,255,255,0.026)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 20, padding: "30px 32px", backdropFilter: "blur(20px)", position: "relative", overflow: "hidden", transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)", cursor: "default", textAlign: "left" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${t.color},transparent)` }} />
              <div style={{ position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%", background: `radial-gradient(circle,${t.color}15 0%,transparent 70%)`, pointerEvents: "none" }} />

              {/* Header */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 16 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: t.iconBg, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0, boxShadow: `0 6px 20px ${t.color}35` }}>
                  {t.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 18, fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 4 }}>{t.title}</div>
                  <div style={{ color: t.color, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600 }}>{t.org}</div>
                </div>
              </div>

              {/* Date + badge */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <span style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans',sans-serif", fontSize: 13 }}>{t.period}</span>
                {t.certified && (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.3)", borderRadius: 100, padding: "3px 12px", color: "#34d399", fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 700 }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    Certified
                  </span>
                )}
              </div>

              {/* Bullets */}
              <ul style={{ listStyle: "none", margin: "0 0 20px", padding: 0, display: "flex", flexDirection: "column", gap: 9 }}>
                {t.points.map((pt, j) => (
                  <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "rgba(255,255,255,0.62)", fontFamily: "'DM Sans',sans-serif", fontSize: 14.5, lineHeight: 1.65 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: t.color, flexShrink: 0, marginTop: 6, opacity: 0.85 }} />
                    {pt}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
                {t.tech.map(tag => (
                  <span key={tag}
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.75)", padding: "5px 14px", borderRadius: 100, fontSize: 13, fontFamily: "'DM Sans',sans-serif", fontWeight: 600, transition: "all 0.25s", cursor: "default" }}
                    onMouseEnter={e => { e.currentTarget.style.background = `${t.color}20`; e.currentTarget.style.borderColor = `${t.color}50`; e.currentTarget.style.color = "#fff"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(255,255,255,0.75)"; }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Button */}
              <a href="https://drive.google.com/file/d/19950sua-P5TnqOwJgaewzXVZZTHILgfu/view" target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 22px", borderRadius: 10, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 13.5, fontWeight: 600, textDecoration: "none", transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}
                onMouseEnter={e => { e.currentTarget.style.background = `${t.color}22`; e.currentTarget.style.borderColor = `${t.color}55`; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 20px ${t.color}25`; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                View Certificate
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M7 7h10v10" /></svg>
              </a>
            </div>
          ))}
        </div>

        {/* ── Certifications heading ── */}
        <div id="certifications" className="reveal" style={{ textAlign: "center", margin: "60px 0 28px" }}>
          <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 22, fontWeight: 700, color: "#fff", margin: 0, letterSpacing: -0.2 }}>Certifications</h3>
        </div>

        {/* ── Cert cards — 2 col ── */}
        <div className="reveal proj-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
          {certs.map((c, i) => (
            <div key={i} className="hover-fill"
              style={{ background: "rgba(255,255,255,0.024)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "22px 26px", display: "flex", alignItems: "center", gap: 16, transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)", cursor: "default" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; }}>

              {/* Icon */}
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${c.color}18`, border: `1px solid ${c.color}35`, display: "flex", alignItems: "center", justifyContent: "center", color: c.color, flexShrink: 0 }}>
                {c.icon}
              </div>
              {/* Text */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.title}</div>
                <div style={{ color: c.color, fontFamily: "'DM Sans',sans-serif", fontSize: 12.5, fontWeight: 500 }}>{c.org} · {c.period}</div>
              </div>
              {/* Button */}
              <a href={c.url || "#"} target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 9, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0, transition: "all 0.25s" }}
                onMouseEnter={e => { e.currentTarget.style.background = `${c.color}22`; e.currentTarget.style.borderColor = `${c.color}50`; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }}>
                View Certificate
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M7 7h10v10" /></svg>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* ══ STAT CARD (needs hook at component level) ══ */
function StatCard({ s }) {
  const { ref, count } = useCountUp(s.value);
  return (
    <div ref={ref} className="hover-fill"
      style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: "32px 24px", textAlign: "center", backdropFilter: "blur(20px)", position: "relative", overflow: "hidden", transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)", cursor: "default" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${s.color},transparent)` }} />
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 0%, ${s.color}10 0%, transparent 60%)`, pointerEvents: "none" }} />
      <div style={{ color: `${s.color}88`, marginBottom: 12, display: "flex", justifyContent: "center" }}>{s.icon}</div>
      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(28px,3vw,42px)", fontWeight: 900, color: s.color, lineHeight: 1, marginBottom: 10, transition: "transform 0.3s" }}
        onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.1)"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = ""; }}>
        {count || s.value}
      </div>
      <div style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 13.5, fontWeight: 700, marginBottom: 5 }}>{s.label}</div>
      <div style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, lineHeight: 1.4 }}>{s.sub}</div>
    </div>
  );
}

/* ══ ACHIEVEMENTS ══ */
function Achievements() {
  const stats = [
    {
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
      value: "100+", label: "LeetCode Problems", sub: "Solved Sept '25", color: "#a78bfa",
    },
    {
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>,
      value: "5 ★", label: "HackerRank", sub: "C++ & Java · Jun '25", color: "#fb923c",
    },
    {
      icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" /></svg>,
      value: "1", label: "Patent Approved", sub: "Grey Water Recycling · Sept '25", color: "#34d399",
    },
  ];

  return (
    <section id="achievements" style={{ padding: "110px 6%", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel label="My Wins" title="Achievements & Stats" align="center" />

        {/* ── 3 stat cards ── */}
        <div className="reveal proj-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, marginTop: 60 }}>
          {stats.map((s) => <StatCard key={s.label} s={s} />)}
        </div>

        {/* ── Currently Upskilling banner ── */}
        <div className="reveal" style={{ marginTop: 40, background: "linear-gradient(135deg,rgba(124,58,237,0.1),rgba(37,99,235,0.07))", border: "1px solid rgba(124,58,237,0.2)", borderRadius: 18, padding: "28px 36px", backdropFilter: "blur(20px)", position: "relative", overflow: "hidden", textAlign: "center" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,#7c3aed,#2563eb,transparent)" }} />
          <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.15) 0%,transparent 70%)", pointerEvents: "none" }} />
          <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 10 }}>Currently Upskilling</div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 14 }}>What I'm Learning Now</div>
          <p style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'DM Sans',sans-serif", fontSize: 15.5, lineHeight: 1.8, margin: 0 }}>
            I am currently deepening my expertise in{" "}
            <span style={{ color: "#a78bfa", fontWeight: 600 }}>Advanced React Patterns</span> and{" "}
            <span style={{ color: "#a78bfa", fontWeight: 600 }}>Node.js Performance Optimization</span>,
            while strengthening my{" "}
            <span style={{ color: "#60a5fa", fontWeight: 600 }}>MongoDB Schema Design</span> and{" "}
            <span style={{ color: "#60a5fa", fontWeight: 600 }}>REST API Architecture</span> skills.
            I am also consistently practising{" "}
            <span style={{ color: "#34d399", fontWeight: 600 }}>Data Structures & Algorithms</span> to
            sharpen my problem-solving and crack top product-based company interviews.
          </p>
        </div>

      </div>
    </section>
  );
}

/* ══ CONTACT ══ */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errs, setErrs] = useState({});
  const [sent, setSent] = useState(false);
  const validate = () => { const e = {}; if (!form.name.trim()) e.name = "Name is required"; if (!form.email.trim()) e.email = "Email is required"; else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email"; if (!form.message.trim()) e.message = "Message is required"; return e; };
  const submit = () => { const e = validate(); if (Object.keys(e).length) { setErrs(e); return; } setSent(true); };
  const inp = { background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: "13px 16px", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 15, outline: "none", width: "100%", boxSizing: "border-box", transition: "border-color 0.25s,box-shadow 0.25s" };
  return (
    <section id="contact" style={{ padding: "110px 6% 130px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel label="Get In Touch" title="Contact Me" align="center" />
        <div className="ct-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, marginTop: 60 }}>
          <div className="reveal-left">
            <p style={{ color: "rgba(255,255,255,0.58)", fontFamily: "'DM Sans',sans-serif", fontSize: 17, lineHeight: 1.85, marginTop: 0, marginBottom: 40 }}>Currently open to new opportunities. Whether you have a project, question, or just want to connect — I'd love to hear from you!</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[{ icon: "📧", l: "Email", v: "edemahitharenu@gmail.com", h: "mailto:edemahitharenu@gmail.com" }, { icon: "📱", l: "Phone", v: "+91 9392951294", h: "tel:+919392951294" }, { icon: "💼", l: "LinkedIn", v: "linkedin.com/in/ederenu", h: "https://www.linkedin.com/in/ederenu/" }, { icon: "🐱", l: "GitHub", v: "github.com/MahithaRenu6", h: "https://github.com/MahithaRenu6" }].map(c => (
                <a key={c.l} href={c.h} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 22px", borderRadius: 16, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", textDecoration: "none", transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(124,58,237,0.38)"; e.currentTarget.style.background = "rgba(124,58,237,0.07)"; e.currentTarget.style.transform = "translateX(6px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(124,58,237,0.15)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.18)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
                  <div><div style={{ color: "rgba(255,255,255,0.28)", fontSize: 11, fontFamily: "'DM Sans',sans-serif", textTransform: "uppercase", letterSpacing: 1.5 }}>{c.l}</div><div style={{ color: "rgba(255,255,255,0.85)", fontSize: 14.5, fontFamily: "'DM Sans',sans-serif", fontWeight: 500, marginTop: 3 }}>{c.v}</div></div>
                </a>
              ))}
            </div>
          </div>
          <div className="reveal-right">
            <Glass tilt style={{ padding: 40 }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ fontSize: 62, marginBottom: 18, animation: "bounce-in 0.7s cubic-bezier(0.34,1.56,0.64,1)" }}>✅</div>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, color: "#fff", marginBottom: 10 }}>Message Sent!</div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans',sans-serif", fontSize: 15 }}>I'll get back to you soon.</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  {["name", "email", "message"].map(f => (
                    <div key={f}>
                      <label style={{ display: "block", color: "rgba(255,255,255,0.38)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 9 }}>{f}</label>
                      {f === "message"
                        ? <textarea rows={4} value={form[f]} onChange={e => { setForm({ ...form, [f]: e.target.value }); setErrs({ ...errs, [f]: "" }); }} style={{ ...inp, border: `1px solid ${errs[f] ? "#f87171" : "rgba(255,255,255,0.09)"}`, resize: "vertical" }} onFocus={e => { e.target.style.borderColor = "#7c3aed"; e.target.style.boxShadow = "0 0 0 3px rgba(124,58,237,0.18)"; }} onBlur={e => { e.target.style.borderColor = errs[f] ? "#f87171" : "rgba(255,255,255,0.09)"; e.target.style.boxShadow = ""; }} />
                        : <input type={f === "email" ? "email" : "text"} value={form[f]} onChange={e => { setForm({ ...form, [f]: e.target.value }); setErrs({ ...errs, [f]: "" }); }} style={{ ...inp, border: `1px solid ${errs[f] ? "#f87171" : "rgba(255,255,255,0.09)"}` }} onFocus={e => { e.target.style.borderColor = "#7c3aed"; e.target.style.boxShadow = "0 0 0 3px rgba(124,58,237,0.18)"; }} onBlur={e => { e.target.style.borderColor = errs[f] ? "#f87171" : "rgba(255,255,255,0.09)"; e.target.style.boxShadow = ""; }} />}
                      {errs[f] && <div style={{ color: "#f87171", fontSize: 13, fontFamily: "'DM Sans',sans-serif", marginTop: 6 }}>{errs[f]}</div>}
                    </div>
                  ))}
                  <MagBtn primary style={{ width: "100%", justifyContent: "center" }} onClick={submit}>Send Message →</MagBtn>
                </div>
              )}
            </Glass>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══ FOOTER ══ */
function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "32px 6%", textAlign: "center", position: "relative", zIndex: 1 }}>
      <div style={{ color: "rgba(255,255,255,0.22)", fontFamily: "'DM Sans',sans-serif", fontSize: 13.5, letterSpacing: 0.3 }}>
        © 2025 <span style={{ color: "#a78bfa", fontWeight: 500 }}>Ede Mahitha Renu</span> · Full-Stack Developer · Built with React
      </div>
    </footer>
  );
}

/* ══ ROOT ══ */
export default function Portfolio() {
  const [active, setActive] = useState("home");
  useScrollReveal();
  useClickBurst();
  useEffect(() => {
    const secs = NAV_LINKS.map(l => document.getElementById(l.toLowerCase())).filter(Boolean);
    const obs = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { threshold: 0.3 });
    secs.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div style={{ fontFamily: "'DM Sans',sans-serif", color: "#fff", background: "#04040e" }}>
        <ScrollProgress />
        <FloatingParticles />
        <DataStreams />
        <AuroraRays />
        <CustomCursor />
        <AnimatedBackground />
        <Navbar active={active} />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Internship />
        <Training />
        <Achievements />
        <Contact />
        <Footer />
      </div>
    </>
  );
}