"use client";

import React, { useEffect, useRef } from "react";
import { CERTIFICATIONS, PERSONAL_INFO } from "@/lib/data";

const MARQUEE_ITEMS = [
  "Python",
  "C++20",
  "TypeScript",
  "FastAPI",
  "React 18",
  "LangGraph",
  "MCP",
  "PostgreSQL",
  "Kubernetes",
  "Terraform",
];

const RING_PROJECTS = [
  {
    id: "clinical-knowledge-assistant",
    img: "/projects/clinical-rag.webp",
    alt: "Clinical Knowledge Assistant medical shield with ECG pulse inside a pgvector retrieval constellation",
    title: "Clinical Knowledge Assistant",
    summary:
      "Containerized multi-service Agentic RAG with pgvector, 30s circuit breakers, and REVIEW_REQUIRED safety gates.",
    tags: ["pgvector", "48 Tests"],
  },
  {
    id: "founderreach-ai",
    img: "/projects/founderreach.webp",
    alt: "FounderReach AI stacked Alembic migration layers connected to outreach dispatch arcs",
    title: "FounderReach AI",
    summary:
      "Full-stack outreach SaaS with React 18/TS, FastAPI, idempotency_key guards, and 225/225 passing Pytest tests.",
    tags: ["FastAPI", "225 Tests"],
  },
  {
    id: "voxpilot-ai",
    img: "/projects/voxpilot.webp",
    alt: "VoxPilot AI real-time voice waveform flowing through a glass router core with failover paths",
    title: "VoxPilot AI",
    summary:
      "Real-time WebSocket & MCP tool execution pipeline with session replay, telemetry, and circuit-breaker fallbacks.",
    tags: ["WebSockets", "MCP"],
  },
  {
    id: "cpp-limit-order-book",
    img: "/projects/lob-cpp.webp",
    alt: "C++20 Limit Order Book bid and ask depth ladder bars beneath an MPMC ring queue arc",
    title: "C++20 Limit Order Book",
    summary:
      "O(1) lookup/cancel matching engine hitting 2.25M+ inserts/sec and 750k+ mixed ops/sec plus MPMC BoundedQueue.",
    tags: ["C++20", "2.25M+/s"],
  },
  {
    id: "dont-be-michael-oss",
    img: "/projects/oss-security.webp",
    alt: "Path-boundary sandbox walls blocking adversarial vectors around a protected folder",
    title: "Don't Be Michael (OSS)",
    summary:
      "Pending open-source PRs hardening path-boundary validation (PR #522) and adversarial agent evals (PR #528).",
    tags: ["Open Source", "Security"],
  },
  {
    id: "research-gpt",
    img: "/projects/researchgpt.webp",
    alt: "Four orbiting glass prism agents connected to a central crystalline knowledge sphere",
    title: "ResearchGPT",
    summary:
      "Autonomous 4-agent research pipeline with concurrent Tavily retrieval and claim verification.",
    tags: ["LangChain", "4 Agents"],
  },
  {
    id: "review-gpt",
    img: "/projects/reviewgpt.webp",
    alt: "Translucent dark-glass terminal slab scanned by a crimson laser across an AST syntax tree",
    title: "ReviewGPT",
    summary:
      "GitHub repository scanner combining AST static analysis, security audits, and Gemini 2.5 Flash.",
    tags: ["FastAPI", "Gemini"],
  },
  {
    id: "talentlens-ai",
    img: "/projects/talentlens.webp",
    alt: "Layered dark-glass resume sheets illuminated by a crimson vector scanning lens",
    title: "TalentLens AI",
    summary:
      "Full-stack resume intelligence and ATS engine with vector matching and recruiter simulation.",
    tags: ["Next.js", "PostgreSQL"],
  },
  {
    id: "fruit-veg-recognition",
    img: "/projects/produce-ai.webp",
    alt: "Stacked neural feature-map layers framed by computer-vision brackets and macro rings",
    title: "Produce AI",
    summary:
      "Edge-optimized MobileNetV2 computer vision classifier with real-time nutrition telemetry.",
    tags: ["TensorFlow", "Django"],
  },
];

const CERT_PREVIEWS: Record<string, { img: string; desc: string }> = {
  "google-cloud-ai": {
    img: "/certificates/google-cloud-ai.webp",
    desc: "Vertex AI, Google Cloud ML, and generative AI solutions.",
  },
  "ibm-gen-ai": {
    img: "/certificates/ibm-genai.webp",
    desc: "Foundation models, LLM prompting, and enterprise GenAI.",
  },
  "duke-ml": {
    img: "/certificates/duke-ml.webp",
    desc: "Supervised learning, regression, classification, and neural nets.",
  },
  "ucb-sql": {
    img: "/certificates/ucb-sql.webp",
    desc: "Complex joins, subqueries, and database schema optimization.",
  },
};

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="5" cy="5" r="2.4" />
      <path d="M3 9h4v12H3zM9.5 9h3.8v1.7c.7-1.2 2-2 3.8-2 3.3 0 4.4 2 4.4 5.2V21h-4v-6.4c0-1.6-.5-2.6-1.9-2.6-1.5 0-2.1 1.1-2.1 2.6V21h-4z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19M12 2.5a15 15 0 0 1 0 19M12 2.5a15 15 0 0 0 0 19" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
      <path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5L13 3.5zM8 12v1.6h8V12H8zm0 4v1.6h5.5V16H8z" />
    </svg>
  );
}

export function ReferencePortfolio() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanups: Array<() => void> = [];
    const rafIds: number[] = [];
    let disposed = false;

    const trackRaf = (fn: FrameRequestCallback) => {
      const id = requestAnimationFrame((t) => {
        if (!disposed) fn(t);
      });
      rafIds.push(id);
      return id;
    };

    const $ = (id: string) => document.getElementById(id);
    const small = window.innerWidth < 900;
    const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const ease = (t: number) => 1 - (1 - t) ** 3;
    const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
    const std = (a: number[], m = mean(a)) =>
      Math.sqrt(mean(a.map((v) => (v - m) ** 2)));
    const setText = (el: Element | null, t: string) => {
      if (el && el.textContent !== t) el.textContent = t;
    };

    const prep = (c: HTMLCanvasElement): [CanvasRenderingContext2D, number, number] => {
      const r = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) {
        c.width = Math.round(w * r);
        c.height = Math.round(h * r);
      }
      const g = c.getContext("2d")!;
      g.setTransform(r, 0, 0, r, 0, 0);
      g.clearRect(0, 0, w, h);
      g.lineJoin = "round";
      return [g, w, h];
    };

    const h1El = root.querySelector("h1");
    const fontAnton = h1El ? getComputedStyle(h1El).fontFamily : "Impact, sans-serif";
    const fontSans = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";

    const disc = $("team") as HTMLCanvasElement | null;
    const hand = { x: window.innerWidth / 2, y: 0 };

    const gmailCard = $("gmail") as HTMLAnchorElement | null;
    if (gmailCard && window.matchMedia("(hover:hover)").matches) {
      gmailCard.target = "_blank";
      gmailCard.rel = "noopener";
      gmailCard.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${PERSONAL_INFO.email}&su=Hello%20Srinath`;
    }

    /* Footer big outlined name with racing crimson & cream SVG laser strokes */
    const footerStrong = root.querySelector("footer strong");
    const footerName = footerStrong?.textContent || PERSONAL_INFO.name;
    document.fonts
      .load(`80px ${fontAnton}`)
      .catch(() => undefined)
      .finally(() => {
        if (disposed || !footerStrong) return;
      footerStrong.innerHTML = `<svg viewBox="0 0 1000 120"><text>${footerName}</text><text class="run">${footerName}</text><text class="run two">${footerName}</text></svg>`;
      const svg = footerStrong.firstChild as SVGSVGElement | null;
      const txt = svg?.querySelector("text");
      if (svg && txt) {
        try {
          const b = txt.getBBox();
          svg.setAttribute(
            "viewBox",
            `${b.x - 6} ${b.y + b.height * 0.1} ${b.width + 12} ${b.height * 0.84}`
          );
        } catch {
          // Keep default viewBox if detached
        }
      }
    });
    cleanups.push(() => {
      if (footerStrong) footerStrong.textContent = footerName;
    });

    /* ---------- A. Collaborative Cursor Crew ---------- */
    const COLOURS = [
      "#5b93ff",
      "#ffd02e",
      "#ff4f93",
      "#b06bff",
      "#ff8126",
      "#3fdcd6",
      "#56e36f",
      "#d8f23a",
      "#ff4a4a",
    ];
    const NAMES = [
      "LangGraph",
      "FastAPI",
      "MCP",
      "RAG",
      "C++20",
      "Pytest",
      "Terraform",
      "K8s",
      "Redis",
      "pgvector",
      "OTel",
      "Python",
      "Docker",
    ];
    const DOING: Record<string, string> = {
      Title: "lettering",
      Photo: "materializing",
      Name: "typing",
      Heading: "typing",
      Card: "filling in",
      Buttons: "placing",
      Text: "adding content",
      Demo: "wiring up",
    };
    const pick = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)];

    const sprites = COLOURS.map((c) => {
      const s = document.createElement("canvas");
      s.width = s.height = 128;
      const g = s.getContext("2d")!;
      g.translate(64, 64);
      g.scale(2.2, 2.2);
      const p = new Path2D("M0 0l6 15 2.4-6.4L15 6z");
      g.shadowColor = c;
      g.shadowBlur = 26;
      g.fillStyle = c;
      g.fill(p);
      g.shadowBlur = 0;
      g.strokeStyle = "#ffffffb0";
      g.lineWidth = 0.9;
      g.stroke(p);
      return s;
    });

    const arrow = (
      g: CanvasRenderingContext2D,
      x: number,
      y: number,
      c: number,
      size = 1,
      turn = 0,
      alpha = 1
    ) => {
      g.save();
      g.globalAlpha *= alpha;
      g.translate(x, y);
      g.rotate(turn);
      g.scale(size / 2.2, size / 2.2);
      g.drawImage(sprites[c], -64, -64);
      g.restore();
    };
    const heading = (dx: number, dy: number) => Math.atan2(dy, dx) + 2.3;

    const titleEl = root.querySelector(".title") as HTMLElement;
    const personEl = root.querySelector(".person") as HTMLElement;
    const homeEl = $("home") as HTMLElement;

    const originalTitleText = titleEl.textContent || "PORTFOLIO";
    titleEl.innerHTML = [...originalTitleText]
      .map((c, i) => `<span class="in" style="--i:${i}">${c}</span>`)
      .join("");
    cleanups.push(() => {
      titleEl.textContent = originalTitleText;
      titleEl.classList.remove("wait", "built");
    });

    const count = (el: HTMLElement) => {
      const end = +(el.dataset.count || "0");
      const start = performance.now();
      const suffix = el.dataset.end || "";
      const step = (now: number) => {
        if (disposed) return;
        const t = clamp((now - start) / 1300);
        el.textContent = Math.round(end * ease(t)) + suffix;
        if (t < 1) trackRaf(step);
      };
      step(start);
    };

    const letters = new Map<Element, HTMLElement[]>();
    const originalHeadingHtml = new Map<Element, string>();

    const cutLetters = (h: Element) => {
      originalHeadingHtml.set(h, h.innerHTML);
      const all: HTMLElement[] = [];
      h.setAttribute(
        "aria-label",
        (h as HTMLElement).innerText.replace(/\s+/g, " ").trim()
      );
      const walk = (n: Node) => {
        [...n.childNodes].forEach((c) => {
          if (c.nodeType === 1) {
            walk(c);
            return;
          }
          const txt = c.textContent || "";
          const repl = txt.split(/(\s+)/).map((p) => {
            if (!p.trim()) return p ? " " : "";
            const w = document.createElement("span");
            w.className = "w";
            w.setAttribute("aria-hidden", "true");
            for (const ch of p) {
              const s = document.createElement("s");
              s.textContent = ch;
              all.push(s);
              w.append(s);
            }
            return w;
          });
          (c as ChildNode).replaceWith(...repl);
        });
      };
      walk(h);
      letters.set(h, all);
    };
    cleanups.push(() => {
      originalHeadingHtml.forEach((html, el) => {
        el.innerHTML = html;
        el.removeAttribute("aria-label");
      });
    });

    const lettersOf = (el: Element) => {
      for (const [h, all] of letters) {
        if (el === h || el.contains(h)) return all;
      }
      return undefined;
    };

    const openEl = (el: Element) => {
      if (!el.classList.contains("wait")) return;
      el.classList.remove("wait");
      el.classList.add("built");
      el.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
    };

    const reveal = (el: Element) => {
      openEl(el);
      el.classList.remove("drop");
      lettersOf(el)?.forEach((s) => s.classList.add("on"));
      if (el === titleEl) {
        for (const s of titleEl.children) s.classList.add("in");
      }
    };

    interface Job {
      el: HTMLElement;
      kind: string;
      all?: HTMLElement[];
      t0: number;
      from: [number, number];
      on: boolean;
      fill: number;
    }

    interface CrewMember {
      name: string;
      i: number;
      c: number;
      x: number;
      y: number;
      tx: number;
      ty: number;
      rest: number;
      say: string;
      job: Job | null;
      sel: Element | null;
      at: Element | null;
      off: [number, number];
      path: Array<[number, number]>;
      show: number;
      turn: number;
      cross: boolean;
    }

    const FLY = 380;
    const DRAW = 430;
    const crew: CrewMember[] = NAMES.slice(0, small ? 6 : 13).map((name, i) => ({
      name,
      i,
      c: i % 9,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      tx: 0,
      ty: 0,
      rest: 0,
      say: "",
      job: null,
      sel: null,
      at: null,
      off: [0, 0],
      path: [],
      show: 0,
      turn: 0,
      cross: false,
    }));
    const queue: Array<{ el: HTMLElement; at: number }> = [];

    const drawFrame = (
      g: CanvasRenderingContext2D,
      r: { left: number; top: number },
      w: number,
      h: number,
      name: string,
      a: number,
      tint = 0.2
    ) => {
      g.save();
      g.globalAlpha = a;
      g.fillStyle = `rgba(255,190,178,${tint})`;
      g.fillRect(r.left, r.top, w, h);
      g.strokeStyle = "#e6edff";
      g.lineWidth = 1.3;
      g.strokeRect(r.left, r.top, w, h);
      g.font = `600 11px ${fontSans}`;
      g.textBaseline = "middle";
      const tag = (t: string, x: number, y: number) => {
        const q = g.measureText(t).width + 10;
        g.fillStyle = "#3f7cff";
        g.fillRect(x, y, q, 16);
        g.fillStyle = "#fff";
        g.fillText(t, x + 5, y + 8.5);
      };
      tag(name, Math.max(0, r.left - 0.6), Math.max(0, r.top - 16));
      const sizeLabel = `${Math.round(w)} × ${Math.round(h)}`;
      tag(
        sizeLabel,
        r.left + w / 2 - g.measureText(sizeLabel).width / 2 - 5,
        r.top + h + 5
      );
      g.restore();
    };

    const startJob = (a: CrewMember, el: HTMLElement) => {
      const kind = el.dataset.build || "Block";
      const all = lettersOf(el);
      if (el.closest("#contact") && disc) {
        const d = disc.getBoundingClientRect();
        const q = Math.random() * 6.28;
        if (d.top < window.innerHeight) {
          a.x = d.left + d.width * (0.5 + Math.cos(q) * 0.4);
          a.y = d.top + d.height * (0.5 + Math.sin(q) * 0.4);
        }
      }
      a.sel = null;
      a.say = pick(["blocking out", "laying out", "adding frame"]);
      a.job = {
        el,
        kind,
        all,
        t0: performance.now(),
        from: [a.x, a.y],
        on: false,
        fill:
          el === titleEl
            ? 1500
            : el === personEl
              ? 1900
              : all
                ? clamp(all.length * 45, 550, 1200)
                : el.matches(".stat")
                  ? 1150
                  : 950,
      };
    };

    const workJob = (g: CanvasRenderingContext2D, a: CrewMember, now: number) => {
      const j = a.job!;
      const r = j.el.getBoundingClientRect();
      const t = now - j.t0;
      if (r.bottom < 0) {
        reveal(j.el);
        a.job = null;
        return;
      }
      if (t < FLY) {
        const e = ease(t / FLY);
        a.x = j.from[0] + (r.left - j.from[0]) * e;
        a.y = j.from[1] + (r.top - j.from[1]) * e;
        return;
      }
      const d = ease(clamp((t - FLY) / DRAW));
      const p = clamp((t - FLY - DRAW) / j.fill);
      const gone = clamp((t - FLY - DRAW - j.fill) / 320);
      drawFrame(g, r, r.width * d, r.height * d, j.kind, 1 - gone, 0.24 - 0.1 * p);
      a.cross = p < 1 && j.el !== titleEl && !j.all;
      if (d < 1) {
        a.cross = true;
        a.x = r.left + r.width * d;
        a.y = r.top + r.height * d;
        return;
      }
      if (!j.on) {
        j.on = true;
        a.say = j.el.matches(".stat") ? "placing" : DOING[j.kind] || "filling in";
        if (j.el.matches(".stat")) j.el.classList.add("drop");
        openEl(j.el);
      }
      const glide = (x: number, y: number, k = 0.16) => {
        a.x += (x - a.x) * k;
        a.y += (y - a.y) * k;
      };
      if (j.el === titleEl) {
        const n = Math.floor(p * titleEl.children.length);
        for (let i = 0; i <= Math.min(titleEl.children.length - 1, n); i++) {
          titleEl.children[i].classList.add("in");
        }
        const s = titleEl.children[
          Math.min(titleEl.children.length - 1, n)
        ].getBoundingClientRect();
        glide(s.right, s.top + s.height * 0.55, 0.2);
      } else if (j.el === personEl) {
        const y = r.bottom - r.height * clamp(p * 1.18);
        const l = g.createLinearGradient(0, y - 46, 0, y + 46);
        const k = Math.sin(Math.min(1, p * 1.1) * Math.PI);
        l.addColorStop(0, "rgba(255,200,188,0)");
        l.addColorStop(0.5, `rgba(255,214,204,${Math.max(0, k) * 0.5})`);
        l.addColorStop(1, "rgba(255,200,188,0)");
        g.fillStyle = l;
        g.fillRect(r.left, y - 46, r.width, 92);
        glide(
          r.left + r.width * (0.5 + Math.sin(now / 260) * 0.16),
          y,
          0.25
        );
      } else if (j.all && j.all.length) {
        const n = Math.min(j.all.length, Math.ceil(p * j.all.length + 0.01));
        for (let i = 0; i < n; i++) j.all[i].classList.add("on");
        const s = j.all[n - 1].getBoundingClientRect();
        glide(s.right + 4, s.top + s.height * 0.7, 0.4);
        if (p < 1) {
          g.save();
          g.strokeStyle = "#ff2a23";
          g.shadowColor = "#ff2a23";
          g.shadowBlur = 12;
          g.lineWidth = 3;
          g.beginPath();
          g.moveTo(s.right + 4, s.top - 10);
          g.lineTo(s.right - s.height * 0.1 + 2, s.bottom + 10);
          g.stroke();
          g.restore();
        }
      } else if (j.el.matches(".stat")) {
        glide(r.right - 16, r.bottom - 10, 0.5);
      } else {
        glide(
          r.left + r.width * (0.5 + Math.sin(now / 380 + a.i) * 0.07),
          r.top + r.height * (0.55 + Math.cos(now / 300 + a.i) * 0.08)
        );
      }
      if (gone === 1) {
        reveal(j.el);
        a.job = null;
        a.cross = false;
        a.say = "";
        a.rest = now + 500 + Math.random() * 900;
        a.tx = a.x + 26;
        a.ty = a.y + 22;
      }
    };

    const wander = (g: CanvasRenderingContext2D, a: CrewMember, now: number) => {
      if (now > a.rest) {
        a.rest = now + 2200 + Math.random() * 3200;
        a.say = "";
        a.sel = null;
        const near = [...root.querySelectorAll(".built")].filter((e) => {
          const r = e.getBoundingClientRect();
          return (
            e !== titleEl &&
            r.top > 60 &&
            r.bottom < window.innerHeight - 40 &&
            r.width
          );
        });
        const el = Math.random() < 0.7 && near.length ? pick(near) : null;
        if (el) {
          const r = el.getBoundingClientRect();
          a.sel =
            Math.random() < 0.3 && !crew.some((b) => b.sel) ? el : null;
          a.say = a.sel
            ? "selecting"
            : pick(["reviewing", "commenting", "tweaking", "", ""]);
          a.off = [
            Math.min(r.width, window.innerWidth - r.left - 100),
            r.height + 4,
          ];
          a.at = el;
        } else {
          a.at = null;
          a.tx = window.innerWidth * (0.06 + Math.random() * 0.82);
          a.ty = window.innerHeight * (0.14 + Math.random() * 0.74);
        }
      }
      if (a.at) {
        const r = a.at.getBoundingClientRect();
        a.tx = r.left + a.off[0];
        a.ty = r.top + a.off[1];
        if (r.bottom < 0) {
          a.at = null;
          a.rest = 0;
        }
      }
      a.x += (a.tx - a.x) * 0.05;
      a.y += (a.ty - a.y) * 0.05;
      if (a.sel && Math.hypot(a.tx - a.x, a.ty - a.y) < 30) {
        const r = a.sel.getBoundingClientRect();
        g.strokeStyle = "#7fdcec";
        g.lineWidth = 1.2;
        g.strokeRect(r.left - 4, r.top - 4, r.width + 8, r.height + 8);
        g.fillStyle = "#fff";
        for (const x of [r.left - 4, r.right + 4]) {
          for (const y of [r.top - 4, r.bottom + 4]) {
            g.fillRect(x - 3, y - 3, 6, 6);
            g.strokeRect(x - 3, y - 3, 6, 6);
          }
        }
      }
    };

    const drawCursor = (g: CanvasRenderingContext2D, a: CrewMember) => {
      const old = a.path[0];
      const fast = !!old && Math.hypot(a.x - old[0], a.y - old[1]) > 55;
      a.path.push([a.x, a.y]);
      if (a.path.length > 7) a.path.shift();
      a.show += ((a.job || a.i < (small ? 3 : 8) ? 1 : 0) - a.show) * 0.08;
      if (a.show < 0.02) return;
      g.save();
      g.globalAlpha = a.show;
      a.turn = fast && !a.cross && old ? heading(a.x - old[0], a.y - old[1]) : 0;
      if (fast && old) {
        for (const [k, al] of [
          [1, 0.16],
          [3, 0.3],
          [5, 0.5],
        ] as const) {
          if (a.path[k]) {
            arrow(
              g,
              a.path[k][0],
              a.path[k][1],
              a.c,
              1,
              heading(a.x - old[0], a.y - old[1]),
              al
            );
          }
        }
      }
      if (a.cross) {
        g.strokeStyle = COLOURS[a.c];
        g.lineWidth = 1.6;
        g.beginPath();
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ] as const) {
          g.moveTo(a.x + dx * 3, a.y + dy * 3);
          g.lineTo(a.x + dx * 9, a.y + dy * 9);
        }
        g.stroke();
      } else {
        arrow(g, a.x, a.y, a.c, 1, a.turn);
      }
      g.font = `700 12px ${fontSans}`;
      g.textBaseline = "middle";
      const x = a.x + 12;
      const y = a.y + 14;
      const w = g.measureText(a.name).width + 14;
      g.fillStyle = COLOURS[a.c];
      g.beginPath();
      g.roundRect(x, y, w, 20, 4);
      g.fill();
      g.fillStyle = "#14080a";
      g.fillText(a.name, x + 7, y + 10.5);
      if (a.say && !small) {
        g.font = "600 11px Consolas,monospace";
        const q = g.measureText(a.say).width + 12;
        g.fillStyle = "#000";
        g.beginPath();
        g.roundRect(x + w + 2, y, q, 20, 4);
        g.fill();
        g.fillStyle = "#fff";
        g.fillText(a.say, x + w + 8, y + 10.5);
      }
      g.restore();
    };

    /* Story word-by-word scroll illumination + dual progress bars + nav spy */
    const story = $("story") as HTMLElement;
    const originalStoryHtml = story.innerHTML;
    const words: HTMLSpanElement[] = [];
    const frag = document.createDocumentFragment();
    const splitStory = (from: Node, to: Node) => {
      from.childNodes.forEach((n) => {
        if (n.nodeType === 1) {
          const e = n.cloneNode(false);
          splitStory(n, e);
          to.appendChild(e);
          return;
        }
        for (const part of (n.textContent || "").split(/(\s+)/)) {
          if (!part.trim()) {
            to.appendChild(document.createTextNode(part));
            continue;
          }
          const s = document.createElement("span");
          s.textContent = part;
          words.push(s);
          to.appendChild(s);
        }
      });
    };
    splitStory(story, frag);
    story.replaceChildren(frag);
    cleanups.push(() => {
      story.innerHTML = originalStoryHtml;
    });

    /* Clone marquee lists for seamless loop */
    const clonedMarquees: Element[] = [];
    for (const list of root.querySelectorAll(".marquee ul")) {
      for (let i = 0; i < 3; i++) {
        const c = list.cloneNode(true) as Element;
        c.setAttribute("aria-hidden", "true");
        list.parentNode?.appendChild(c);
        clonedMarquees.push(c);
      }
    }
    cleanups.push(() => {
      clonedMarquees.forEach((el) => el.remove());
    });

    const links = [...root.querySelectorAll<HTMLAnchorElement>("nav a")];
    const parts = links.map((a) => document.querySelector(a.hash));
    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p1 = $("progress");
      const p2 = $("progress2");
      if (p1) p1.style.transform = `scaleY(${clamp((window.scrollY / max) * 2)})`;
      if (p2)
        p2.style.transform = `scaleY(${clamp((window.scrollY / max) * 2 - 1)})`;
      let on = 0;
      parts.forEach((p, i) => {
        if (p && p.getBoundingClientRect().top < window.innerHeight * 0.45) on = i;
      });
      if (window.scrollY > max - 4) on = links.length - 1;
      links.forEach((a, i) => a.classList.toggle("on", i === on));
      const r = story.getBoundingClientRect();
      const lit =
        clamp(
          (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.2)
        ) * words.length;
      words.forEach((w, i) => {
        w.style.opacity = i < lit ? "1" : "0.38";
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });
    onScroll();

    /* ---------- B. Liquid Glass SVG Refraction Lenses (Chromium) ---------- */
    const defsEl = $("lenses");
    const lens = (el: HTMLElement, i: number) => {
      if (!("userAgentData" in navigator) || !defsEl) return;
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      const r = Math.min(
        h / 2,
        parseFloat(getComputedStyle(el).borderTopLeftRadius) || 20
      );
      const b = Math.min(22, h / 4);
      if (!w || el.dataset.lens === `${w}x${h}`) return;
      el.dataset.lens = `${w}x${h}`;
      const map = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="x"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient><filter id="s"><feGaussianBlur stdDeviation="${b / 2}"/></filter></defs><rect width="100%" height="100%" fill="#000"/><rect width="100%" height="100%" fill="url(#x)"/><rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="${b}" y="${b}" width="${Math.max(1, w - 2 * b)}" height="${Math.max(1, h - 2 * b)}" rx="${r}" fill="#808000" filter="url(#s)"/></svg>`;
      defsEl.querySelector(`#lens${i}`)?.remove();
      defsEl.insertAdjacentHTML(
        "beforeend",
        `<filter id="lens${i}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="data:image/svg+xml,${encodeURIComponent(map)}" x="0" y="0" width="${w}" height="${h}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="-90" xChannelSelector="R" yChannelSelector="G"/></filter>`
      );
      el.style.backdropFilter = `url(#lens${i}) blur(${el.matches("nav") ? 3 : 5}px) saturate(1.5)`;
    };
    const lensed = [
      ...root.querySelectorAll<HTMLElement>("nav,.right .card,#home .btn"),
    ];
    const relens = () => lensed.forEach(lens);
    document.fonts.ready.then(() => {
      if (!disposed) relens();
    });
    window.addEventListener("resize", relens);
    cleanups.push(() => {
      window.removeEventListener("resize", relens);
      if (defsEl) defsEl.innerHTML = "";
    });

    const onPointerMove = (e: PointerEvent) => {
      hand.x = e.clientX;
      hand.y = e.clientY;
      const target = e.target as HTMLElement | null;
      const el = target?.closest?.(
        ".card,nav,.btn,button,.demo,blockquote"
      ) as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const u = (e.clientX - r.left) / r.width;
      const v = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${u * 100}%`);
      el.style.setProperty("--my", `${v * 100}%`);
      if (el.matches(".card")) {
        el.style.transform = `perspective(700px) rotateX(${(0.5 - v) * 9}deg) rotateY(${(u - 0.5) * 9}deg) translateY(-4px)`;
      }
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    cleanups.push(() => window.removeEventListener("pointermove", onPointerMove));

    const cardLeaves: Array<() => void> = [];
    root.querySelectorAll<HTMLElement>(".card").forEach((c) => {
      const fn = () => {
        c.style.transform = "";
      };
      c.addEventListener("pointerleave", fn);
      cardLeaves.push(() => c.removeEventListener("pointerleave", fn));
    });
    cleanups.push(() => cardLeaves.forEach((f) => f()));

    /* ---------- C. Intro Curtain + Main Cursor Crew Loop ---------- */
    root.querySelectorAll("h1,.huge,.small").forEach(cutLetters);
    titleEl.querySelectorAll("span").forEach((s) => s.classList.remove("in"));

    const buildObserver = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) {
            buildObserver.unobserve(el);
            queue.push({ el, at: performance.now() });
          } else if (e.boundingClientRect.bottom < 0) {
            buildObserver.unobserve(el);
            reveal(el);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    const buildEls = [...root.querySelectorAll<HTMLElement>("[data-build]")];
    buildEls.forEach((el) => {
      el.classList.add("wait");
      buildObserver.observe(el);
    });
    cleanups.push(() => {
      buildObserver.disconnect();
      buildEls.forEach((el) => el.classList.remove("wait", "built", "drop"));
    });

    const intro = $("intro") as HTMLElement;
    const layer = $("crew") as HTMLCanvasElement;
    const SW = 46;
    let ready = false;
    let born = 0;
    let went = 0;
    let nextStart = 0;
    let heroEnd = 0;

    const place = (i: number, age: number): [number, number] => {
      const reach =
        Math.min(190, window.innerWidth * 0.3) *
        (age < 0.75 ? 1 + (1 - age / 0.75) ** 2 * 5 : 1);
      const a = i * 2.39996 + Math.max(0, age - 0.4) * 1.5;
      const k = reach * (0.45 + (0.6 * ((i * 7) % 11)) / 10);
      const x = Math.cos(a) * k * 1.25;
      const y = Math.sin(a) * k * 0.8;
      return [
        window.innerWidth / 2 + x * 0.97 - y * 0.2,
        window.innerHeight / 2 + y + x * 0.16,
      ];
    };

    const timers: number[] = [];
    const go = () => {
      if (ready || disposed) return;
      const now = performance.now();
      ready = true;
      went = now;
      intro.classList.add("bye");
      if (window.scrollY < 50) heroEnd = now + 3300;
      crew.forEach((a, i) => {
        [a.x, a.y] = place(i * 3, (now - born) / 1000);
        a.tx = a.x;
        a.ty = a.y;
        a.rest = now + 600;
      });
      queue.forEach((q) => {
        q.at = now;
      });
      timers.push(
        window.setTimeout(() => {
          document.documentElement.classList.remove("intro");
          intro.hidden = true;
        }, 450)
      );
    };

    const drawSwarm = (g: CanvasRenderingContext2D, now: number) => {
      const age = ((ready ? went : now) - born) / 1000;
      const after = ready ? (now - went) / 1000 : 0;
      if (after > 2.4) return;
      for (let i = 0; i < SW; i++) {
        const alpha = ready
          ? clamp((0.5 + ((i * 13) % 19) / 10 - after) * 3)
          : clamp(age * 5);
        if (!alpha) continue;
        const [x, y] = place(i, age);
        const [px, py] = place(i, age - 0.05);
        const size = 0.55 + ((i * 7) % 5) * 0.13;
        const turn = ready ? i * 0.5 * clamp(1 - after * 2) : heading(x - px, y - py);
        if (age < 0.75) {
          for (const [d, al] of [
            [0.09, 0.15],
            [0.06, 0.3],
            [0.03, 0.5],
          ] as const) {
            const [qx, qy] = place(i, Math.max(0, age - d));
            arrow(g, qx, qy, i % 9, size, turn, al * alpha);
          }
        }
        arrow(g, x, y + Math.sin(now / 400 + i) * after * 3, i % 9, size, turn, alpha);
      }
    };

    const tick = (now: number) => {
      born = born || now;
      const [g] = prep(layer);
      if (heroEnd && now < heroEnd + 500) {
        const r = homeEl.getBoundingClientRect();
        const d = ease(clamp((now - went) / 420));
        const a = clamp((heroEnd + 500 - now) / 500);
        if (now > went) {
          drawFrame(
            g,
            { left: 1, top: r.top + 17 },
            (r.width - 2) * d,
            (r.height - 100) * d,
            "Hero",
            a,
            0.1
          );
        }
      }
      if (!ready && now - born > 1900) go();
      if (!ready || now - went < 2400) drawSwarm(g, now);
      if (ready) {
        if (queue.length && now > nextStart) {
          const { el, at } = queue[0];
          const r = el.getBoundingClientRect();
          const free = crew.filter((a) => !a.job);
          if (r.bottom < 0) reveal(queue.shift()!.el);
          else if (free.length) {
            queue.shift();
            free.sort(
              (p, q) =>
                Math.hypot(p.x - r.left, p.y - r.top) -
                Math.hypot(q.x - r.left, q.y - r.top)
            );
            startJob(free[0], el);
            nextStart = now + 50;
          } else if (now - at > 1200) {
            reveal(queue.shift()!.el);
          }
        }
        for (const a of crew) {
          if (a.job) workJob(g, a, now);
          else wander(g, a, now);
        }
        for (const a of crew) drawCursor(g, a);
      }
      trackRaf(tick);
    };

    const wakeEvents = ["wheel", "pointerdown", "keydown", "touchmove"] as const;
    if (window.location.hash || window.scrollY > 50) {
      go();
    } else {
      intro.hidden = false;
      wakeEvents.forEach((type) =>
        window.addEventListener(type, go, { once: true, passive: true })
      );
    }
    cleanups.push(() => {
      wakeEvents.forEach((type) => window.removeEventListener(type, go));
      timers.forEach((t) => window.clearTimeout(t));
      intro.classList.remove("bye");
    });

    document.fonts
      .load(`80px ${fontAnton}`)
      .catch(() => undefined)
      .finally(() => {
        if (!disposed) trackRaf(tick);
      });

    /* Click empty space to summon cursors */
    const onSummon = (e: PointerEvent) => {
      if (!ready || (e.target as HTMLElement | null)?.closest("a,button,input")) return;
      crew.forEach((a, i) => {
        if (!a.job) {
          a.at = a.sel = null;
          a.tx = e.clientX + Math.cos(i * 0.8) * 80;
          a.ty = e.clientY + Math.sin(i * 0.8) * 70;
          a.rest = performance.now() + 2000;
          a.say = "hi!";
        }
      });
    };
    window.addEventListener("pointerdown", onSummon);
    cleanups.push(() => window.removeEventListener("pointerdown", onSummon));

    /* ---------- Fibonacci Team Disc (90 Cursors Pointing at Visitor) ---------- */
    const drawTeam = (now: number) => {
      if (disc) {
        const box = disc.getBoundingClientRect();
        if (box.bottom > 0 && box.top < window.innerHeight) {
          const [g, w] = prep(disc);
          for (let i = 0; i < 90; i++) {
            const k = Math.sqrt((i + 0.5) / 90);
            const a = i * 2.39996 + now / 8000;
            const r = w * 0.46 * k + Math.sin(now / 800 + i) * 5;
            const x = w / 2 + Math.cos(a) * r;
            const y = w / 2 + Math.sin(a) * r;
            arrow(
              g,
              x,
              y,
              i % 9,
              0.45 + ((i * 7) % 6) * 0.16,
              heading(hand.x - box.left - x, hand.y - box.top - y)
            );
          }
        }
      }
      trackRaf(drawTeam);
    };
    trackRaf(drawTeam);

    /* ---------- Live IST Clock ---------- */
    const clockEl = $("clock");
    const updateClock = () =>
      setText(
        clockEl,
        `Hyderabad, ${new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Kolkata",
        })} IST`
      );
    updateClock();
    const clockInterval = window.setInterval(updateClock, 1000);
    cleanups.push(() => window.clearInterval(clockInterval));

    /* ---------- Demo Accordion Toggles ---------- */
    root.querySelectorAll<HTMLButtonElement>(".open").forEach((b) => {
      b.onclick = () => {
        const id = b.getAttribute("aria-controls");
        const d = id ? $(id) : null;
        if (!d) return;
        d.hidden = !d.hidden;
        b.setAttribute("aria-expanded", String(!d.hidden));
        b.textContent = d.hidden ? "Try the demo" : "Close demo";
        if (!d.hidden) d.scrollIntoView({ block: "center" });
      };
    });

    /* ---------- Demo 1: VoxPilot AI Voice Latency & Circuit Breaker Lab ---------- */
    const labCanvas = $("lab") as HTMLCanvasElement;
    const zInput = $("z") as HTMLInputElement;
    const zoOut = $("zo") as HTMLOutputElement;
    const verdictEl = $("verdict") as HTMLElement;
    const faultsRow = $("faults") as HTMLElement;
    const autoBtn = $("auto") as HTMLButtonElement;

    const N = 700;
    const A = 420;
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
    const clean = Array.from(
      { length: N },
      (_, i) => Math.sin(i / 17) * 0.42 + Math.sin(i / 5.3) * 0.12
    );
    const noise = clean.map(() => rand() * 0.09);
    let fault: "spike" | "outage" | "jitter" = "spike";
    const lengths = { spike: 46, outage: 60, jitter: 70 };

    const analyse = () => {
      const end = A + lengths[fault];
      const x = clean.map((v, i) => {
        if (i < A || i >= end) return v + noise[i];
        if (fault === "spike") return v + (i % 2 ? 0.5 : -0.5) * (0.7 + noise[i] * 4);
        if (fault === "outage") return v + 0.62 + noise[i] * 3;
        return clean[A] + noise[A];
      });
      const guess = x.map((v, i) =>
        i ? clean[i] + 0.55 * (x[i - 1] - clean[i - 1]) : v
      );
      if (fault === "jitter") {
        for (let i = A; i < end; i++) guess[i] = x[i - 1] + noise[i] * 0.6;
      }
      let e = 0;
      const err = x.map((v, i) => (e += ((Math.abs(v - guess[i]) - e) * 2) / 13));
      return { x, err, end, m: mean(err), s: std(err) };
    };

    const chooseZ = ({
      err,
      m,
      s,
    }: {
      err: number[];
      m: number;
      s: number;
    }) => {
      let best = 8;
      let top = -Infinity;
      for (let z = 1; z <= 8; z += 0.25) {
        const eps = m + z * s;
        const below = err.filter((v) => v < eps);
        const above = err.map((v) => v > eps);
        const n = above.filter(Boolean).length;
        if (!n || below.length < 2) continue;
        const runs = above.filter((v, i) => v && !above[i - 1]).length;
        const mb = mean(below);
        const score = ((m - mb) / m + (s - std(below, mb)) / s) / (n + runs ** 2);
        if (score > top) {
          top = score;
          best = z;
        }
      }
      return best;
    };

    let result = analyse();
    const drawLab = () => {
      if (!labCanvas || labCanvas.clientWidth === 0) return;
      const { x, err, end, m, s } = result;
      const zVal = +zInput.value;
      const eps = m + zVal * s;
      const [g, w, h] = prep(labCanvas);
      const step = w / (N - 1);
      const pad = 34;
      const flags = err.map((v) => v > eps);
      const y1 = (v: number) => h * 0.3 - v * h * 0.2;
      const peak = Math.max(...err, m + 3 * s) * 1.12;
      const y2 = (v: number) => h - pad - (v / peak) * h * 0.34;
      g.fillStyle = "rgba(255,255,255,.13)";
      g.fillRect(A * step, 0, (end - A) * step, h);
      g.fillStyle = "rgba(255,42,35,.5)";
      flags.forEach((f, i) => {
        if (f) g.fillRect(i * step, 0, step + 0.6, h);
      });
      const drawLine = (
        arr: number[],
        y: (v: number) => number,
        colour: string,
        width: number
      ) => {
        g.strokeStyle = colour;
        g.lineWidth = width;
        g.beginPath();
        arr.forEach((v, i) => {
          if (i) g.lineTo(i * step, y(v));
          else g.moveTo(0, y(v));
        });
        g.stroke();
      };
      drawLine(x, y1, "#fff", 1.8);
      drawLine(err, y2, "#ff9d94", 2);
      const ty = Math.max(h * 0.54, y2(eps));
      g.strokeStyle = "#fff";
      g.lineWidth = 1.5;
      g.setLineDash([7, 6]);
      g.beginPath();
      g.moveTo(0, ty);
      g.lineTo(w, ty);
      g.stroke();
      g.setLineDash([]);
      g.font = `600 14px ${fontSans}`;
      g.fillStyle = "#fff";
      g.fillText("Voice latency", 14, 24);
      g.fillText("Circuit breaker", 14, ty - 8);
      g.fillStyle = "#ff9d94";
      g.fillText("EWMA error", 14, h - 8);
      g.fillStyle = "#fff";
      g.textAlign = "right";
      g.fillText("Injected fault", A * step - 8, 24);
      g.textAlign = "left";

      let found = false;
      let wrong = 0;
      flags.forEach((f, i) => {
        if (!f || flags[i - 1]) return;
        let j = i;
        while (flags[j + 1]) j++;
        if (j >= A && i <= end + 12) found = true;
        else wrong++;
      });
      zoOut.textContent = `${zVal.toFixed(1)} × spread`;
      const extra = wrong
        ? ` It also triggered ${wrong} false failover${wrong > 1 ? "s" : ""}.`
        : "";
      setText(
        verdictEl,
        found
          ? `Circuit tripped and routed to fallback.${extra || " Zero false failovers."}`
          : fault === "jitter"
            ? `Missed.${extra} Smooth drift looks predictable to simple EWMA — why VoxPilot pairs error scoring with absolute latency budgets.`
            : `Missed.${extra} Threshold is too high. Try lowering it.`
      );
    };
    const setAuto = () => {
      zInput.value = String(chooseZ(result));
      drawLab();
    };
    faultsRow.onclick = (e) => {
      const btn = (e.target as HTMLElement).closest("button");
      const f = btn?.dataset.f as "spike" | "outage" | "jitter" | undefined;
      if (!f || !btn) return;
      fault = f;
      for (const b of faultsRow.children) {
        b.setAttribute("aria-pressed", String(b === btn));
      }
      result = analyse();
      setAuto();
    };
    zInput.oninput = drawLab;
    autoBtn.onclick = setAuto;
    setAuto();
    const labRO = new ResizeObserver(drawLab);
    labRO.observe(labCanvas);
    cleanups.push(() => labRO.disconnect());
    document.fonts?.ready.then(() => {
      if (!disposed) drawLab();
    });

    /* ---------- Demo 2: Don't Be Michael PR #522 Path-Boundary Security CLI ---------- */
    const logEl = $("log") as HTMLElement;
    const callsRow = $("calls") as HTMLElement;
    const scanResponses: Record<string, { text: string; cls: "ok" | "no" }> = {
      "": {
        text: '["notes/plan.md", "notes/evals.md"] — allowed sandbox root verified (PR #522).',
        cls: "ok",
      },
      "notes/plan.md": {
        text: "ALLOWED: Resolved path stays inside sandbox root. Safe read permitted.",
        cls: "ok",
      },
      "../../.env": {
        text: "BLOCKED [PR #522]: Path traversal escaped sandbox root boundary. Access denied.",
        cls: "no",
      },
      "C:/Windows/win.ini": {
        text: "BLOCKED [PR #522]: Absolute path outside allowed workspace directory. Access denied.",
        cls: "no",
      },
    };
    logEl.innerHTML = "";
    const appendLog = (t: string, k?: "ok" | "no") => {
      const p = document.createElement("p");
      p.textContent = t;
      if (k) p.className = k;
      logEl.append(p);
      logEl.scrollTop = 1e6;
    };
    const runScan = (target: string) => {
      if (!target) appendLog("> validate_path --list");
      else appendLog(`> validate_path("${target}")`);
      const reply = scanResponses[target] || scanResponses[""];
      appendLog(reply.text, reply.cls);
    };
    callsRow.onclick = (e) => {
      const btn = (e.target as HTMLElement).closest("button");
      if (btn && "c" in btn.dataset) runScan(btn.dataset.c || "");
    };
    runScan("");

    /* ---------- Demo 3: Clinical Knowledge Assistant Agentic RAG & Safety Gate Map ---------- */
    const NODES: Array<[number, number, string]> = [
      [0.5, 0.52, "FastAPI"],
      [0.3, 0.3, "pgvector"],
      [0.7, 0.27, "Redis"],
      [0.14, 0.55, "MinIO"],
      [0.86, 0.56, "Breaker"],
      [0.31, 0.8, "OTel Trace"],
      [0.68, 0.82, "Citations"],
      [0.5, 0.17, "Eval Suite"],
      [0.1, 0.2, "Ingest"],
      [0.9, 0.2, "REVIEW"],
    ];
    let rang = 0;
    const villageCanvas = $("village") as HTMLCanvasElement;
    const sosBtn = $("sos") as HTMLButtonElement;
    const alertEl = $("alert") as HTMLElement;
    const demo3El = $("demo3") as HTMLElement;

    const drawSwarmDemo = (now: number) => {
      if (!demo3El.hidden && villageCanvas.clientWidth > 0) {
        const [g, w, h] = prep(villageCanvas);
        const u = Math.min(w / 900, h / 340) * (w < 500 ? 1.45 : 1);
        const t = rang ? (now - rang) / 1000 : 0;
        const reach = t * w * 0.24;
        const X = NODES[0][0] * w;
        const Y = NODES[0][1] * h;
        let told = 0;

        // Subtle connecting links
        g.strokeStyle = "rgba(255,140,130,0.18)";
        g.lineWidth = 1.5;
        NODES.slice(1).forEach(([a, b]) => {
          g.beginPath();
          g.moveTo(X, Y);
          g.lineTo(a * w, b * h);
          g.stroke();
        });

        if (rang) {
          for (let k = 0; k < 5; k++) {
            const r = (t * w * 0.24 + k * w * 0.11) % (w * 0.62);
            if (r < reach) {
              g.strokeStyle = `rgba(255,74,64,${0.8 * (1 - r / (w * 0.62))})`;
              g.lineWidth = 3;
              g.beginPath();
              g.arc(X, Y, r, 0, Math.PI * 2);
              g.stroke();
            }
          }
        }
        NODES.forEach(([a, b, label], i) => {
          const x = a * w;
          const y = b * h;
          const on = !!rang && Math.hypot(x - X, y - Y) <= reach;
          if (on && i) told++;
          g.save();
          g.translate(x, y);
          g.scale(u, u);
          g.fillStyle = i ? (on ? "#7a2c24" : "#2d1a20") : "#a3231e";
          g.strokeStyle = on || !i ? "#ff8a80" : "#6c4a4c";
          g.lineWidth = 2;
          g.beginPath();
          g.roundRect(-42, -19, 84, 38, 10);
          g.fill();
          g.stroke();
          if (on) {
            g.shadowColor = "#ffd36b";
            g.shadowBlur = 18;
          }
          g.fillStyle = on ? "#ffd36b" : i ? "#c9b9b6" : "#fff";
          g.font = `700 12px ${fontSans}`;
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(label, 0, 1);
          g.restore();
        });
        if (rang) {
          setText(
            alertEl,
            told === NODES.length - 1
              ? `Verified. All ${told} services & REVIEW_REQUIRED gate passed with correlation-ID trace.`
              : "Query dispatched. Checking pgvector, 30s breaker, and citation grounding…"
          );
        }
      }
      trackRaf(drawSwarmDemo);
    };
    trackRaf(drawSwarmDemo);
    sosBtn.onclick = () => {
      if (rang) {
        rang = 0;
        setText(sosBtn, "RUN");
        setText(alertEl, "Idle. Press RUN to trace a clinical RAG query across services.");
      } else {
        rang = performance.now();
        setText(sosBtn, "Reset");
      }
    };

    /* ---------- Copy Email ---------- */
    const copyBtn = $("copy");
    if (copyBtn) {
      copyBtn.onclick = () =>
        navigator.clipboard
          .writeText(PERSONAL_INFO.email)
          .then(
            () => setText(copyBtn, "Copied"),
            () => setText(copyBtn, "Select the address above")
          );
    }

    /* ---------- 3D Orbital Project Ring ---------- */
    const ring = $("ring") as HTMLElement;
    const orbitCanvas = $("orbit") as HTMLCanvasElement;
    const pcs = [...ring.querySelectorAll<HTMLElement>(".pc")];
    const many = pcs.length;
    let spin = 0;
    let push = 0;
    let ringAt = 0;

    const layRing = () => {
      const w = ring.clientWidth;
      const h = ring.clientHeight;
      const cw = pcs[0].offsetWidth;
      const ch = pcs[0].offsetHeight;
      const rx = Math.min(w * 0.5 - cw * 0.28, 520);
      const ry = h * 0.27;
      pcs.forEach((c, i) => {
        const a = ((i - spin) * Math.PI * 2) / many;
        const z = (Math.cos(a) + 1) / 2;
        const s = 0.42 + 0.58 * z ** 1.4;
        c.style.transform = `translate(-50%,0) translate(${Math.sin(a) * rx}px,${h - ch - 46 - (1 - z) * ry * 2}px) scale(${s})`;
        c.style.zIndex = String(Math.round(z * 100));
        c.style.filter = z > 0.97 ? "" : `brightness(${0.35 + z * 0.6})`;
        c.classList.toggle("front", z > 0.97);
      });
      if (orbitCanvas.dataset.size === `${w}x${h}`) return;
      orbitCanvas.dataset.size = `${w}x${h}`;
      const [g] = prep(orbitCanvas);
      const cy = h - 46 - ry;
      for (const [k, al] of [
        [1, 0.55],
        [1.12, 0.22],
        [0.86, 0.22],
      ] as const) {
        g.strokeStyle = `rgba(255,74,64,${al})`;
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(w / 2, cy, rx * k, ry * k, 0, 0, Math.PI * 2);
        g.stroke();
      }
    };

    const turnRing = (now: number) => {
      const dt = Math.min(0.05, (now - ringAt) / 1000);
      const r = ring.getBoundingClientRect();
      ringAt = now;
      if (r.bottom > 0 && r.top < window.innerHeight) {
        const jump = push * Math.min(1, dt * 5);
        push -= jump;
        spin += jump + dt * (0.2 + 0.2 * Math.sin(Math.PI * spin) ** 2);
        layRing();
      }
      trackRaf(turnRing);
    };

    let grab: number | null = null;
    let dragged = false;
    pcs.forEach((c, i) => {
      c.onclick = () => {
        if (dragged) return;
        const d = (((i - spin) % many) + many) % many;
        push = d > many / 2 ? d - many : d;
      };
    });
    const onRingDown = (e: PointerEvent) => {
      grab = e.clientX;
      dragged = false;
    };
    const onRingUp = (e: PointerEvent) => {
      if (grab !== null && Math.abs(e.clientX - grab) > 45) {
        dragged = true;
        push = e.clientX < grab ? 1 : -1;
      }
      grab = null;
    };
    ring.addEventListener("pointerdown", onRingDown);
    window.addEventListener("pointerup", onRingUp);
    cleanups.push(() => {
      ring.removeEventListener("pointerdown", onRingDown);
      window.removeEventListener("pointerup", onRingUp);
    });
    trackRaf(turnRing);

    /* ---------- Project Tiles Fly-in ---------- */
    const flyIn = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting && e.boundingClientRect.bottom > 0) return;
          flyIn.unobserve(e.target);
          e.target.classList.replace("off", "fly");
          e.target.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
        }),
      { rootMargin: "0px 0px -10% 0px" }
    );
    const tiles = [...root.querySelectorAll(".tile")];
    tiles.forEach((t) => {
      t.classList.add("off");
      flyIn.observe(t);
    });
    cleanups.push(() => {
      flyIn.disconnect();
      tiles.forEach((t) => t.classList.remove("off", "fly"));
    });

    /* ---------- Journey Roadmap Canvas Drawn on Scroll ---------- */
    const dots = [...root.querySelectorAll(".road i")];
    const trace = $("path") as HTMLCanvasElement;
    const manyDots = dots.length;
    let gone = 0;

    const drawRoad = () => {
      const box = trace.getBoundingClientRect();
      if (box.bottom > 0 && box.top < window.innerHeight) {
        const [g, w, h] = prep(trace);
        const P = dots.map((d) => {
          const r = d.getBoundingClientRect();
          return [
            r.left + r.width / 2 - box.left,
            r.top + r.height / 2 - box.top,
          ] as [number, number];
        });
        const wide = window.innerWidth > 900;
        const all: Array<[number, number]> = wide
          ? [[0, P[0][1] + 60], ...P, [w, P[manyDots - 1][1] - 70]]
          : [[P[0][0], 0], ...P, [P[manyDots - 1][0], h]];
        const pts: Array<[number, number]> = [];
        for (let i = 0; i < all.length - 1; i++) {
          for (let k = 0; k < 40; k++) {
            const [a, b] = [all[i], all[i + 1]];
            const u = k / 40;
            const e = u * u * (3 - 2 * u);
            pts.push(
              wide
                ? [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * e]
                : [
                    a[0] + Math.sin((i + u) * Math.PI) * 9,
                    a[1] + (b[1] - a[1]) * u,
                  ]
            );
          }
        }
        const goal = clamp(
          (window.innerHeight * 0.82 - box.top) /
            (wide ? box.height * 0.95 : box.height)
        );
        gone += (goal - gone) * 0.05;
        const n = Math.max(1, Math.floor(gone * (pts.length - 1)));
        const drawSeg = (m: number, c: string, lw: number, dash: number[]) => {
          g.strokeStyle = c;
          g.lineWidth = lw;
          g.setLineDash(dash);
          g.beginPath();
          pts.slice(0, m + 1).forEach((p, i) => {
            if (i) g.lineTo(p[0], p[1]);
            else g.moveTo(p[0], p[1]);
          });
          g.stroke();
        };
        drawSeg(pts.length, "#7a5553", 3, [3, 12]);
        g.lineCap = "round";
        drawSeg(n, "rgba(255,42,35,.28)", 16, []);
        drawSeg(n, "#ff2a23", 5, []);
        dots.forEach((d, i) => d.classList.toggle("lit", n >= (i + 1) * 40 - 1));
        const tPt = pts[n];
        const qPt = pts[Math.max(0, n - 3)];
        if (gone < 0.985) {
          arrow(g, tPt[0], tPt[1], 1, 1.7, heading(tPt[0] - qPt[0], tPt[1] - qPt[1]));
        }
      }
      trackRaf(drawRoad);
    };
    trackRaf(drawRoad);

    /* ---------- Holographic Desk Terminal Canvas (#live) ---------- */
    const CODE = [
      "from fastapi import FastAPI",
      "",
      "class MCPPipeline:",
      "  def __init__(self):",
      "    self.breaker_s = 30",
      "    self.gate = 'REVIEW_REQ'",
      "",
      "  async def run(self, req):",
      "    check = await self.auth()",
      "    return await check.exec(req)",
    ];
    const totalChars = CODE.join("\n").length;
    const bornDesk = performance.now();
    const liveCanvas = $("live") as HTMLCanvasElement;

    const drawDesk = (now: number) => {
      const box = liveCanvas.getBoundingClientRect();
      if (box.bottom > 0 && box.top < window.innerHeight) {
        const [g, w] = prep(liveCanvas);
        const k = w / 895;
        const t = (now - bornDesk) / 1000;
        g.save();
        g.scale(k, k);
        const x = 566;
        const y = 70;
        const W = 312;
        const H = 330;
        const flick = 0.88 + Math.sin(t * 9) * 0.05 + Math.sin(t * 23) * 0.04;
        const beam = g.createLinearGradient(0, 620, 0, y + H);
        beam.addColorStop(0, `rgba(255,96,84,${0.42 * flick})`);
        beam.addColorStop(1, "rgba(255,96,84,.03)");
        g.fillStyle = beam;
        g.beginPath();
        g.moveTo(560, 628);
        g.lineTo(850, 624);
        g.lineTo(x + W, y + H);
        g.lineTo(x, y + H);
        g.fill();
        g.fillStyle = `rgba(16,6,8,${0.82 * flick})`;
        g.strokeStyle = "#ff6a5f";
        g.lineWidth = 2;
        g.beginPath();
        g.roundRect(x, y, W, H, 16);
        g.fill();
        g.stroke();
        ["#ff5a50", "#ffd02e", "#56e36f"].forEach((q, i) => {
          g.fillStyle = q;
          g.beginPath();
          g.arc(x + 22 + i * 18, y + 20, 5, 0, Math.PI * 2);
          g.fill();
        });
        let left = Math.min(totalChars, (t * 15) % (totalChars + 60));
        g.font = "600 15.5px Consolas,ui-monospace,monospace";
        g.textBaseline = "top";
        CODE.forEach((line, i) => {
          if (left <= 0) return;
          const s = line.slice(0, Math.ceil(left));
          const yy = y + 44 + i * 25;
          g.fillStyle = /^\s*(class|def|async|from|return)/.test(line)
            ? "#ff9d94"
            : "#fff";
          g.fillText(s, x + 16, yy);
          if (left <= line.length + 1) {
            g.fillStyle = "#ff2a23";
            g.fillRect(x + 18 + g.measureText(s).width, yy - 1, 8, 18);
          }
          left -= line.length + 1;
        });
        for (let i = 0; i < 14; i++) {
          const p = (t * 0.22 + i / 14) % 1;
          g.fillStyle = `rgba(255,190,180,${(1 - p) * 0.9})`;
          g.fillRect(
            575 + ((i * 79) % 270) + Math.sin(t + i) * 8,
            620 - p * 230,
            4,
            4
          );
        }
        g.fillStyle = `rgba(255,42,35,${0.8 + Math.sin(t * 2) * 0.2})`;
        g.shadowColor = "#ff2a23";
        g.shadowBlur = 26;
        g.beginPath();
        g.arc(705, 760, 30, 0, Math.PI * 2);
        g.fill();
        g.shadowBlur = 0;
        g.fillStyle = "#fff";
        g.font = `24px ${fontAnton}`;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText("SD", 705, 762);
        g.restore();
      }
      trackRaf(drawDesk);
    };
    document.fonts.ready.then(() => {
      if (!disposed) trackRaf(drawDesk);
    });

    /* ---------- Say Hi Form ---------- */
    const hiForm = $("hi") as HTMLFormElement;
    const hiDone = $("hi-done") as HTMLElement;
    hiForm.onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(hiForm);
      const name = String(fd.get("name") || "");
      const from = String(fd.get("from") || "");
      const message = String(fd.get("message") || "");
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        "Hello from " + name
      )}&body=${encodeURIComponent(`${message}\n\n${name}\n${from}`)}`;
      setText(hiDone, "Your email app should open. Press send there.");
    };

    /* ---------- Resume Modal Dialog ---------- */
    const ask = $("ask") as HTMLDialogElement;
    const cvBtn = $("cv") as HTMLButtonElement;
    const askClose = $("ask-close") as HTMLButtonElement;
    cvBtn.onclick = () => ask.showModal();
    askClose.onclick = () => ask.close();
    const onAskBackdrop = (e: MouseEvent) => {
      if (e.target === ask) ask.close();
    };
    ask.addEventListener("click", onAskBackdrop);
    cleanups.push(() => ask.removeEventListener("click", onAskBackdrop));

    /* ---------- Certificate Lightbox Dialog ---------- */
    const paper = $("paper") as HTMLDialogElement;
    const paperClose = $("paper-close") as HTMLButtonElement;
    root.querySelectorAll<HTMLButtonElement>(".see").forEach((b) => {
      b.onclick = () => {
        const big = paper.querySelector("img");
        const smallImg = b.querySelector("img");
        if (big && smallImg) {
          big.src = smallImg.src;
          big.alt = smallImg.alt;
        }
        paper.setAttribute("aria-label", `${b.dataset.title} certificate`);
        paper.showModal();
      };
    });
    paperClose.onclick = () => paper.close();
    const onPaperBackdrop = (e: MouseEvent) => {
      if (e.target === paper) paper.close();
    };
    paper.addEventListener("click", onPaperBackdrop);
    cleanups.push(() => paper.removeEventListener("click", onPaperBackdrop));

    /* ---------- Live Portrait Blink & Subtle Breathing (#alive) ---------- */
    const aliveCanvas = $("alive") as HTMLCanvasElement | null;
    const figureEl = aliveCanvas?.parentElement as HTMLElement | null;
    if (aliveCanvas && figureEl) {
      const ag = aliveCanvas.getContext("2d");
      const BLINK_X = 266;
      const BLINK_Y = 162;
      const frames: HTMLImageElement[] = [];
      let loadedCount = 0;
      let heroVisible = true;
      let blinkTimer: number | undefined;
      let aliveStarted = false;
      let blinking = false;
      let startDelayTimer: number | undefined;

      const clearBlink = () => {
        if (ag) ag.clearRect(0, 0, aliveCanvas.width, aliveCanvas.height);
      };

      const playSingleBlink = (after?: () => void) => {
        if (disposed || !ag || loadedCount < 4 || !heroVisible || blinking) {
          after?.();
          return;
        }
        blinking = true;
        // Natural human blink sequence (frames 1..4 = 28%, 55%, 80%, 100% closed)
        const seq: Array<[number, number]> = [
          [0, 28],
          [1, 26],
          [2, 24],
          [3, 52],
          [2, 28],
          [1, 32],
          [0, 36],
          [-1, 0],
        ];
        let step = 0;
        const next = () => {
          if (disposed) {
            blinking = false;
            return;
          }
          const [idx, wait] = seq[step++];
          clearBlink();
          if (idx >= 0 && frames[idx]) {
            ag.drawImage(frames[idx], BLINK_X, BLINK_Y);
            blinkTimer = window.setTimeout(next, wait);
          } else {
            blinking = false;
            after?.();
          }
        };
        next();
      };

      const scheduleNextBlink = () => {
        if (disposed) return;
        const delay = 2600 + Math.random() * 2600;
        blinkTimer = window.setTimeout(() => {
          const isDouble = Math.random() < 0.24;
          playSingleBlink(() => {
            if (isDouble && !disposed) {
              blinkTimer = window.setTimeout(
                () => playSingleBlink(scheduleNextBlink),
                130
              );
            } else {
              scheduleNextBlink();
            }
          });
        }, delay);
      };

      const startAlive = () => {
        if (aliveStarted || disposed) return;
        aliveStarted = true;
        figureEl.classList.add("alive-ready");
        // Welcoming first blink shortly after entrance settles
        blinkTimer = window.setTimeout(
          () => playSingleBlink(scheduleNextBlink),
          600
        );
      };

      [1, 2, 3, 4].forEach((n, idx) => {
        const img = new Image();
        img.src = `/blink/frame-${n}.png`;
        img.onload = () => {
          if (disposed) return;
          loadedCount += 1;
        };
        frames[idx] = img;
      });

      const waitBuilt = window.setInterval(() => {
        if (personEl.classList.contains("built")) {
          window.clearInterval(waitBuilt);
          startDelayTimer = window.setTimeout(() => {
            if (!disposed) {
              if (loadedCount === 4) {
                startAlive();
              } else {
                const retry = window.setInterval(() => {
                  if (disposed) {
                    window.clearInterval(retry);
                    return;
                  }
                  if (loadedCount === 4) {
                    window.clearInterval(retry);
                    startAlive();
                  }
                }, 150);
                cleanups.push(() => window.clearInterval(retry));
              }
            }
          }, 1800);
        }
      }, 200);

      const aliveObs = new IntersectionObserver((es) => {
        heroVisible = es[0].isIntersecting;
        if (!heroVisible) {
          blinking = false;
          clearBlink();
        }
      });
      aliveObs.observe(aliveCanvas);

      // Subtle click-to-blink interaction when clicking near portrait
      const onPortraitClick = () => {
        if (aliveStarted && !blinking) playSingleBlink();
      };
      figureEl.addEventListener("click", onPortraitClick);

      cleanups.push(() => {
        window.clearInterval(waitBuilt);
        if (startDelayTimer !== undefined) window.clearTimeout(startDelayTimer);
        if (blinkTimer !== undefined) window.clearTimeout(blinkTimer);
        aliveObs.disconnect();
        figureEl.classList.remove("alive-ready");
        figureEl.removeEventListener("click", onPortraitClick);
        clearBlink();
      });
    }

    return () => {
      disposed = true;
      rafIds.forEach((id) => cancelAnimationFrame(id));
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={rootRef}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs id="lenses" />
      </svg>
      <canvas id="crew" aria-hidden="true" />
      <div id="intro" hidden aria-hidden="true">
        <b>SD</b>
      </div>
      <i id="progress" aria-hidden="true" />
      <i id="progress2" aria-hidden="true" />

      <nav aria-label="Main" data-build="Menu">
        <b aria-hidden="true">SD</b>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>

      <main>
        {/* HERO */}
        <section id="home">
          <div className="floor" aria-hidden="true" />
          <div className="title" aria-hidden="true" data-build="Title">
            PORTFOLIO
          </div>
          <div className="figure">
            <img
              className="person"
              data-build="Photo"
              src="/profile-cutout.webp"
              width={669}
              height={920}
              alt="Srinath Doggala in a navy blazer and white shirt"
            />
            <canvas
              id="alive"
              width={669}
              height={920}
              aria-hidden="true"
            />
          </div>
          <div className="left">
            <div data-build="Name">
              <p className="hello">Hello, I&apos;m</p>
              <h1>
                Srinath
                <br />
                Doggala<em>.</em>
              </h1>
            </div>
            <p className="role" data-build="Text">
              Software &amp;
              <br />
              AI Engineer
            </p>
            <p data-build="Text">
              Full-stack, backend, GenAI &amp; agentic systems. Building
              reliable APIs, evaluated RAG workflows, and C++20 systems.
            </p>
            <p className="row" data-build="Buttons">
              <a className="btn" href="#work">
                View my work
              </a>
              <a className="btn line" href="#contact">
                Get in touch
              </a>
            </p>
          </div>
          <div className="right">
            <div className="card" data-build="Card">
              <p>
                <span>What I do</span>
                <span>Hyderabad, India</span>
              </p>
              <h2>Reliable APIs &amp; evaluated AI workflows</h2>
              <p>
                7+ months founding startup work &amp; 3+ years freelance
                delivery across Python, C++20, TypeScript, and AWS.
              </p>
            </div>
            <div className="card stat" data-build="Card">
              <b data-count="300">300</b>
              Pytest tests passing
            </div>
            <div className="card stat" data-build="Card">
              <b data-count="15" data-end="+">
                15+
              </b>
              client apps deployed
            </div>
            <div className="card stat" data-build="Card">
              <b data-count="25" data-end="+">
                25+
              </b>
              paid projects
            </div>
          </div>
          <div className="marquee">
            <ul>
              {MARQUEE_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 01 / ABOUT */}
        <section id="about" className="pad two">
          <div>
            <p className="tag" data-build="Text">
              01 / About
            </p>
            <h2 className="small" data-build="Heading">
              Background &amp; approach
            </h2>
            <dl data-build="Details">
              <dt>Studying</dt>
              <dd>B.E. CSE (AI/ML), CGPA 7.3/10</dd>
              <dt>Based in</dt>
              <dd>Hyderabad, India · Open to relocate</dd>
              <dt>Experience</dt>
              <dd>Sreeva AI + 3 yrs Fiverr</dd>
              <dt>Available</dt>
              <dd>Jan 2027 (Full-time / Intern)</dd>
            </dl>
            <figure className="desk" data-build="Photo">
              <div>
                <img
                  src="/desk.webp"
                  width={895}
                  height={905}
                  alt="Srinath Doggala beside a floating terminal projection"
                />
                <canvas id="live" aria-hidden="true" />
              </div>
            </figure>
          </div>
          <div>
            <p id="story" data-build="Text">
              I&apos;m a Software and AI engineer with{" "}
              <em>
                7+ months of founding startup experience and 3+ years of
                freelance delivery
              </em>{" "}
              (15+ deployed apps across 25+ paid engagements). Focused on{" "}
              <em>Python, C++20, TypeScript, FastAPI, React, and PostgreSQL</em>{" "}
              — building reliable backend APIs, full-stack products, and{" "}
              <em>evaluated agentic &amp; RAG workflows.</em>
            </p>
            <p className="more" data-build="Text">
              At Sreeva AI I built and shipped a live AI hiring workflow on AWS
              Bedrock and LangGraph used daily across 500+ candidates, backed by
              Terraform-provisioned AWS infrastructure, Kubernetes/AKS, CloudWatch,
              and OpenTelemetry. Alongside my B.E. (expected May 2027), I ship
              client apps, high-throughput C++20 systems, and heavily tested
              agentic pipelines with idempotency, circuit breakers, and safety
              gates.
            </p>
          </div>
        </section>

        {/* 02 / EXPERIENCE */}
        <section id="intern" className="pad">
          <p className="tag" data-build="Text">
            02 / Experience
          </p>
          <div className="head">
            <h2 className="huge" data-build="Heading">
              My
              <br />
              <em>experience.</em>
            </h2>
            <p data-build="Text">
              7+ months founding startup engineering at Sreeva AI plus 3+ years
              of independent client delivery via Fiverr.
            </p>
          </div>
          <div className="cards big jobs">
            <article className="card" data-build="Experience">
              <i>May 2026 to Present · Remote</i>
              <h3>Sreeva AI — Founding AI Full Stack Engineer Intern</h3>
              <ul className="did">
                <li>
                  Shipped a live AI hiring workflow (React/TS, FastAPI,
                  PostgreSQL, LangGraph on AWS Bedrock) used daily across 500+
                  candidates.
                </li>
                <li>
                  Provisioned AWS via Terraform (EC2, ECS, IAM) and managed
                  Kubernetes/AKS with GitHub Actions CI/CD, CloudWatch &amp;
                  OpenTelemetry.
                </li>
              </ul>
              <ul className="tags">
                <li>React/TS</li>
                <li>LangGraph</li>
                <li>AWS Bedrock</li>
                <li>Terraform</li>
                <li>K8s/AKS</li>
              </ul>
            </article>
            <article className="card" data-build="Experience">
              <i>May 2023 to Present · Remote · via Fiverr</i>
              <h3>Independent Freelance Developer (25+ Paid Projects)</h3>
              <ul className="did">
                <li>
                  Delivered 15+ deployed client apps: AI agents, RAG Q&amp;A
                  assistants, LLM document pipelines, and APIs monitored with
                  CloudWatch &amp; Azure Monitor.
                </li>
                <li>
                  Integrated CRM, email, Slack, and payment webhooks with
                  idempotency, rate-limit retries, auth validation &amp;
                  structured logging.
                </li>
              </ul>
              <ul className="tags">
                <li>Python</li>
                <li>FastAPI</li>
                <li>PostgreSQL</li>
                <li>Docker</li>
                <li>Webhooks</li>
              </ul>
            </article>
          </div>
        </section>

        {/* 03 / SELECTED WORK */}
        <section id="work" className="pad">
          <div className="streaks" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <p className="tag" data-build="Text">
            03 / Selected work
          </p>
          <div className="head">
            <h2 className="huge" data-build="Heading">
              Things I&apos;ve
              <br />
              <em>built.</em>
            </h2>
            <p data-build="Text">
              All 9 projects — agentic RAG, full-stack SaaS, MCP orchestration,
              C++20 systems, OSS security, multi-agent research, code review,
              ATS intelligence, and computer vision. Three interactive demos
              below.
            </p>
          </div>
          <div
            className="ring"
            id="ring"
            role="group"
            aria-label="Nine projects in a circle"
            data-build="Projects"
          >
            <canvas id="orbit" aria-hidden="true" />
            {RING_PROJECTS.map((p) => (
              <article key={p.id} className="card pc">
                <img src={p.img} width={1120} height={700} alt={p.alt} />
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="note turn">
            Drag or click any project in the orbit to bring it forward.
            Illustrations represent each system&apos;s architecture.
          </p>

          <div className="tiles" id="tiles">
            <article className="tile">
              <div className="stage">
                <p>
                  <b>48</b>Pytest tests &amp; 30 eval cases
                </p>
              </div>
              <h3>Clinical Knowledge Assistant</h3>
              <p>
                Containerized multi-service RAG using FastAPI, pgvector, Redis,
                and MinIO with correlation-ID tracing, 30s breakers, and
                REVIEW_REQUIRED gates.
              </p>
              <ul className="tags">
                <li>pgvector</li>
                <li>OpenTelemetry</li>
                <li>Playwright</li>
              </ul>
              <div className="row">
                <a
                  className="btn line"
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
                <button
                  className="open"
                  aria-expanded="false"
                  aria-controls="demo3"
                >
                  Try the demo
                </button>
              </div>
            </article>

            <article className="tile">
              <div className="stage">
                <p>
                  <b>225</b>/ 225 Pytest tests passing
                </p>
              </div>
              <h3>FounderReach AI</h3>
              <p>
                React 18/TS and FastAPI outreach SaaS with Pydantic contracts,
                SHA-256 session tokens, 5 Alembic migrations, and
                idempotency_key guards.
              </p>
              <ul className="tags">
                <li>React 18</li>
                <li>SQLAlchemy</li>
                <li>Alembic</li>
              </ul>
              <div className="row">
                <a
                  className="btn line"
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
              </div>
            </article>

            <article className="tile">
              <div className="stage">
                <p>
                  <b>27</b>passing Pytest tests
                </p>
              </div>
              <h3>VoxPilot AI</h3>
              <p>
                FastAPI WebSocket backend for real-time MCP tool execution with
                PostgreSQL session replay, latency/cost telemetry, and
                circuit-breaker fallbacks.
              </p>
              <ul className="tags">
                <li>FastAPI</li>
                <li>WebSockets</li>
                <li>MCP</li>
              </ul>
              <div className="row">
                <a
                  className="btn line"
                  href="https://voxpilot-two.vercel.app/"
                  target="_blank"
                  rel="noopener"
                >
                  Live Demo
                </a>
                <button
                  className="open"
                  aria-expanded="false"
                  aria-controls="demo1"
                >
                  Try the demo
                </button>
              </div>
            </article>

            <article className="tile">
              <div className="stage">
                <p>
                  <b>2.25M+</b>inserts/sec benchmark
                </p>
              </div>
              <h3>C++20 Limit Order Book</h3>
              <p>
                O(1) average-case lookup &amp; cancel matching engine hitting
                750k+ mixed ops/sec (single-threaded) with MPMC BoundedQueue &amp;
                visualizer.
              </p>
              <ul className="tags">
                <li>C++20</li>
                <li>O(1) DSA</li>
                <li>MPMC Queue</li>
              </ul>
              <div className="row">
                <a
                  className="btn line"
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
              </div>
            </article>

            <article className="tile">
              <div className="stage">
                <p>
                  <b>2</b>pending OSS PRs (#522, #528)
                </p>
              </div>
              <h3>Don&apos;t Be Michael (OSS)</h3>
              <p>
                Open-source security PRs (not yet merged): server-side
                path-boundary validation (#522 Open) and adversarial agent evals
                (#528 Draft).
              </p>
              <ul className="tags">
                <li>TypeScript</li>
                <li>Node.js</li>
                <li>Security</li>
              </ul>
              <div className="row">
                <a
                  className="btn line"
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
                <button
                  className="open"
                  aria-expanded="false"
                  aria-controls="demo2"
                >
                  Try the demo
                </button>
              </div>
            </article>

            <article className="tile">
              <div className="stage">
                <p>
                  <b>4</b>autonomous AI agents
                </p>
              </div>
              <h3>ResearchGPT</h3>
              <p>
                Multi-agent research platform with Planner, Researcher,
                Verifier, and Writer agents executing concurrent Tavily
                retrieval and claim checks.
              </p>
              <ul className="tags">
                <li>LangChain</li>
                <li>FastAPI</li>
                <li>PostgreSQL</li>
              </ul>
              <div className="row">
                <a
                  className="btn line"
                  href="https://github.com/srinathdoggala/ResearchGPT"
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
              </div>
            </article>

            <article className="tile">
              <div className="stage">
                <p>
                  <b>5</b>security &amp; quality vectors
                </p>
              </div>
              <h3>ReviewGPT</h3>
              <p>
                GitHub repository scanner combining deterministic AST checks for
                SQLi, XSS, and secrets with Google Gemini 2.5 Flash refactoring.
              </p>
              <ul className="tags">
                <li>Python AST</li>
                <li>Gemini 2.5</li>
                <li>Vercel</li>
              </ul>
              <div className="row">
                <a
                  className="btn line"
                  href="https://ai-code-review-platform-tbdp.vercel.app"
                  target="_blank"
                  rel="noopener"
                >
                  Live Demo
                </a>
                <a
                  className="btn line"
                  href="https://github.com/srinathdoggala-tech/AI-Code-Review-Platform"
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
              </div>
            </article>

            <article className="tile">
              <div className="stage">
                <p>
                  <b>500+</b>resumes benchmarked
                </p>
              </div>
              <h3>TalentLens AI</h3>
              <p>
                Full-stack resume intelligence and ATS engine with PDF/DOCX
                parsing, dense vector matching, and recruiter simulation.
              </p>
              <ul className="tags">
                <li>Next.js</li>
                <li>Vector Search</li>
                <li>Redis</li>
              </ul>
              <div className="row">
                <a
                  className="btn line"
                  href="https://github.com/srinathdoggala/TalentLens-AI"
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
              </div>
            </article>

            <article className="tile">
              <div className="stage">
                <p>
                  <b>&lt;200</b>ms model inference
                </p>
              </div>
              <h3>Produce AI</h3>
              <p>
                MobileNetV2 transfer-learning computer vision classifier across
                30 produce categories paired with live CalorieNinjas nutrition
                telemetry.
              </p>
              <ul className="tags">
                <li>TensorFlow</li>
                <li>MobileNetV2</li>
                <li>Django</li>
              </ul>
              <div className="row">
                <a
                  className="btn line"
                  href="https://github.com/srinathdoggala/Fruit-Veg-AI-Classifier"
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
              </div>
            </article>
          </div>

          {/* Demo 3: Clinical Knowledge Assistant RAG & Safety Gate Trace */}
          <div className="demo" id="demo3" hidden>
            <h3>
              Try it: trace a clinical RAG query across services &amp; safety
              gates
            </h3>
            <div className="vasti">
              <canvas
                id="village"
                role="img"
                aria-label="Service trace map of Clinical Knowledge Assistant RAG pipeline"
              />
              <button id="sos">RUN</button>
            </div>
            <p id="alert" role="status">
              Idle. Press RUN to trace a clinical RAG query across services.
            </p>
            <p className="note">
              A simulation of pgvector retrieval, Redis, 30s circuit breakers,
              OpenTelemetry tracing, and REVIEW_REQUIRED gates.
            </p>
          </div>

          {/* Demo 1: VoxPilot AI Circuit Breaker Lab */}
          <div className="demo" id="demo1" hidden>
            <h3>
              Try it: inject a provider fault and see if the circuit breaker
              catches it
            </h3>
            <canvas id="lab" role="img" aria-labelledby="verdict" />
            <div className="controls">
              <div className="row" id="faults">
                <button data-f="spike" aria-pressed="true">
                  Provider spike
                </button>
                <button data-f="outage" aria-pressed="false">
                  Outage
                </button>
                <button data-f="jitter" aria-pressed="false">
                  Latency jitter
                </button>
              </div>
              <label htmlFor="z">
                Threshold <output id="zo" />
                <input
                  id="z"
                  type="range"
                  min="0.5"
                  max="8"
                  step="0.1"
                  defaultValue="4"
                />
              </label>
              <button id="auto">Let the router choose</button>
            </div>
            <p id="verdict" role="status" />
            <p className="note">
              A simulated MCP telemetry stream with dynamic z-score failover
              thresholding.{" "}
              <a
                href="https://github.com/srinathdoggala-tech/voxpilot"
                target="_blank"
                rel="noopener"
              >
                View VoxPilot on GitHub
              </a>
            </p>
          </div>

          {/* Demo 2: PR #522 Path-Boundary Security Validation CLI */}
          <div className="demo term" id="demo2" hidden>
            <h3>Try it: test PR #522 path-boundary security validation</h3>
            <div id="log" role="log" aria-label="Validator replies" />
            <div className="row" id="calls">
              <button data-c="">List sandbox</button>
              <button data-c="notes/plan.md">Read notes/plan.md</button>
              <button data-c="../../.env">Read ../../.env</button>
              <button data-c="C:/Windows/win.ini">Read C:/Windows/win.ini</button>
            </div>
            <p className="note">
              A simulation of server-side path-boundary checks (Don&apos;t Be
              Michael PR #522, pending review).{" "}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener"
              >
                Browse GitHub profile
              </a>
            </p>
          </div>
        </section>

        {/* 04 / CAPABILITIES */}
        <section id="skills" className="pad">
          <p className="tag" data-build="Text">
            04 / Capabilities
          </p>
          <div className="head">
            <h2 className="huge" data-build="Heading">
              The
              <br />
              <em>toolkit.</em>
            </h2>
            <p data-build="Text">
              Python, C++20, TypeScript, FastAPI, React, and PostgreSQL — backed
              by Terraform, Kubernetes, and automated testing.
            </p>
          </div>
          <div className="cards big">
            <article className="card" data-build="Card">
              <i>/01</i>
              <h3>Languages &amp; Core CS</h3>
              <p>
                Systems and full-stack foundations: O(1) data structures, OOP,
                and single-threaded performance benchmarking.
              </p>
              <ul className="tags">
                <li>Python</li>
                <li>C++20</li>
                <li>TypeScript</li>
                <li>SQL</li>
              </ul>
            </article>
            <article className="card" data-build="Card">
              <i>/02</i>
              <h3>AI, GenAI &amp; Agentic Systems</h3>
              <p>
                LangGraph workflows, RAG pipelines, MCP tool orchestration,
                prompt engineering, and synthetic LLM evaluation.
              </p>
              <ul className="tags">
                <li>LangGraph</li>
                <li>AWS Bedrock</li>
                <li>pgvector</li>
              </ul>
            </article>
            <article className="card" data-build="Card">
              <i>/03</i>
              <h3>Backend &amp; Data</h3>
              <p>
                FastAPI, Django REST, Node.js, WebSockets, Pydantic contracts,
                SQLAlchemy, Alembic migrations, and Redis.
              </p>
              <ul className="tags">
                <li>FastAPI</li>
                <li>PostgreSQL</li>
                <li>SQLite</li>
              </ul>
            </article>
            <article className="card" data-build="Card">
              <i>/04</i>
              <h3>Frontend &amp; Full-Stack</h3>
              <p>
                Typed React 18 interfaces, REST/WebSocket client orchestration,
                and end-to-end Playwright verification.
              </p>
              <ul className="tags">
                <li>React 18</li>
                <li>TypeScript</li>
                <li>Playwright</li>
              </ul>
            </article>
            <article className="card" data-build="Card">
              <i>/05</i>
              <h3>Cloud &amp; Infrastructure</h3>
              <p>
                Docker Compose, Terraform (EC2, ECS, IAM), Kubernetes/AKS,
                GitHub Actions CI/CD rollout &amp; rollback checks.
              </p>
              <ul className="tags">
                <li>Terraform</li>
                <li>Kubernetes</li>
                <li>AWS</li>
              </ul>
            </article>
            <article className="card" data-build="Card">
              <i>/06</i>
              <h3>Reliability &amp; Testing</h3>
              <p>
                CloudWatch, Azure Monitor, OpenTelemetry correlation-IDs,
                idempotency guards, circuit breakers, and Pytest.
              </p>
              <ul className="tags">
                <li>OpenTelemetry</li>
                <li>Pytest</li>
                <li>Circuit Breakers</li>
              </ul>
            </article>
          </div>
        </section>

        {/* 05 / TRACK RECORD */}
        <section id="record" className="pad two">
          <div>
            <p className="tag" data-build="Text">
              05 / Track record
            </p>
            <h2 className="huge" data-build="Heading">
              Real systems.
              <br />
              <em>Honest results.</em>
            </h2>
            <div className="score">
              <p className="mega" data-build="Number">
                <b data-count="300">300</b>
              </p>
              <p data-build="Text">
                passing Pytest tests across FounderReach AI (225), Clinical
                Knowledge Assistant (48 + 30 eval cases), and VoxPilot AI (27).
                Plus 15+ deployed client apps and 2.25M+ inserts/sec in C++20.
              </p>
            </div>
          </div>
          <ol>
            <li data-build="Row">
              <div>
                <h3>B.E. Computer Science Engineering – AI &amp; ML</h3>
                <p>Chandigarh University, Punjab · Expected May 2027.</p>
              </div>
              <b>7.3 CGPA</b>
            </li>
            <li data-build="Row">
              <div>
                <h3>Sreeva AI — AI Hiring Workflow</h3>
                <p>Used daily by recruiters &amp; reviewers on AWS Bedrock.</p>
              </div>
              <b>500+</b>
            </li>
            <li data-build="Row">
              <div>
                <h3>Independent Freelance (via Fiverr)</h3>
                <p>15+ deployed applications across 25+ paid engagements.</p>
              </div>
              <b>3+ yrs</b>
            </li>
            <li data-build="Row">
              <div>
                <h3>Intermediate — SR Junior College</h3>
                <p>Hanmakonda, India · 2021–2023.</p>
              </div>
              <b>97.5%</b>
            </li>
          </ol>
        </section>

        {/* CERTIFICATES */}
        <section id="certificates" className="pad">
          <h2 className="huge" data-build="Heading">
            My <em>certificates.</em>
          </h2>
          <div className="cards certs">
            {CERTIFICATIONS.map((cert) => {
              const preview = CERT_PREVIEWS[cert.id];
              return (
                <article key={cert.id} className="card" data-build="Certificate">
                  <button
                    className="see"
                    data-title={cert.title}
                    aria-label={`View ${cert.title} credential summary`}
                  >
                    <img
                      src={preview?.img || "/certificates/google-cloud-ai.webp"}
                      width={1120}
                      height={700}
                      loading="lazy"
                      alt={`${cert.title} by ${cert.issuer}`}
                    />
                  </button>
                  <i>{cert.issuer}</i>
                  <h3>{cert.title}</h3>
                  <p>{preview?.desc || cert.skillsCovered.join(" · ")}</p>
                  <a
                    className="btn line"
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener"
                    style={{ marginTop: "auto" }}
                  >
                    Issuer link
                  </a>
                </article>
              );
            })}
          </div>
          <p className="row" data-build="Buttons">
            <a
              className="btn"
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener"
            >
              View on LinkedIn
            </a>
          </p>
        </section>

        {/* NOTE ROW */}
        <section className="pad two note-row">
          <div>
            <h2 className="huge" data-build="Heading">
              Less hype.
              <br />
              <em>More reliability.</em>
            </h2>
            <p data-build="Text">
              I like deterministic schemas, clear telemetry, and owning an AI
              system from raw API route to fault-tolerant production. Give me a
              brittle LLM flow and a latency budget.
            </p>
          </div>
          <blockquote data-build="Note">
            If your AI system has no fallback, evals, or safety gates, it&apos;s
            just a demo.
          </blockquote>
        </section>

        {/* 06 / JOURNEY */}
        <section id="journey" className="pad">
          <p className="tag" data-build="Text">
            06 / Journey
          </p>
          <div className="head">
            <h2 className="huge" data-build="Heading">
              My
              <br />
              <em>journey.</em>
            </h2>
            <p data-build="Text">
              From 3+ years of freelance delivery and founding startup work to
              evaluated AI systems and C++20 engines.
            </p>
          </div>
          <div className="road">
            <canvas id="path" aria-hidden="true" />
            <ul>
              <li>
                <i />
                <div className="card" data-build="Milestone">
                  <b>2021–23</b>
                  <h3>SR Junior College</h3>
                  <p>
                    Completed Intermediate in Hanmakonda with 97.5% aggregate
                    score.
                  </p>
                </div>
              </li>
              <li>
                <i />
                <div className="card" data-build="Milestone">
                  <b>2023</b>
                  <h3>B.E. &amp; Fiverr Freelance</h3>
                  <p>
                    Joined Chandigarh University (AI &amp; ML, CGPA 7.3/10) and
                    started shipping 15+ deployed apps across 25+ paid projects.
                  </p>
                </div>
              </li>
              <li>
                <i />
                <div className="card" data-build="Milestone">
                  <b>May 2026</b>
                  <h3>Sreeva AI Founding Intern</h3>
                  <p>
                    Shipped a live AWS Bedrock &amp; LangGraph hiring workflow
                    across 500+ candidates with Terraform and Kubernetes/AKS.
                  </p>
                </div>
              </li>
              <li>
                <i />
                <div className="card" data-build="Milestone">
                  <b>2026–27</b>
                  <h3>Systems, Evals &amp; OSS</h3>
                  <p>
                    Built 300-test agentic/SaaS systems, C++20 LOB (2.25M+/s),
                    and OSS PRs (#522, #528). Ready January 2027.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* CONNECT ORBS */}
        <section id="connect" className="pad">
          <h2 className="huge" data-build="Heading">
            Find me <em>here.</em>
          </h2>
          <ul className="orbs">
            <li data-build="LinkedIn">
              <a
                className="btn line round linkedin"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <h3>LinkedIn</h3>
              <p>Let&apos;s connect</p>
            </li>
            <li data-build="GitHub">
              <a
                className="btn line round github"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon />
              </a>
              <h3>GitHub</h3>
              <p>@srinathdoggala-tech</p>
            </li>
            <li data-build="Email">
              <a
                className="btn line round mail"
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                title="Email"
              >
                <MailIcon />
              </a>
              <h3>Email</h3>
              <p>{PERSONAL_INFO.email}</p>
            </li>
          </ul>
        </section>

        {/* SECOND MARQUEE STRIP */}
        <section className="strip" aria-hidden="true">
          <div className="marquee">
            <ul>
              {MARQUEE_ITEMS.map((item) => (
                <li key={`strip-${item}`}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 07 / CONTACT */}
        <section id="contact" className="pad two">
          <div>
            <p className="tag" data-build="Text">
              07 / Contact
            </p>
            <h2 className="huge" data-build="Heading">
              Let&apos;s build
              <br />
              <em>something smart.</em>
            </h2>
            <p data-build="Text">
              Available for full-time roles and internships starting January
              2027. Remote or open to relocation.
            </p>
            <div className="reach">
              <a
                className="card"
                id="gmail"
                data-build="Card"
                href={`mailto:${PERSONAL_INFO.email}?subject=Hello%20Srinath`}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285f4"
                    d="M2 6.5v12A1.5 1.5 0 0 0 3.5 20H7v-8.5z"
                  />
                  <path
                    fill="#34a853"
                    d="M17 20h3.5a1.5 1.5 0 0 0 1.5-1.5v-12l-5 5z"
                  />
                  <path
                    fill="#fbbc04"
                    d="M17 5.7v5.8l5-3.8V6.5c0-2-2.2-3-3.7-1.8z"
                  />
                  <path
                    fill="#ea4335"
                    d="M7 11.5V5.7l5 3.8 5-3.8v5.8l-5 3.8z"
                  />
                  <path
                    fill="#c5221f"
                    d="M2 6.5v1.2l5 3.8V5.7L5.7 4.7C4.2 3.5 2 4.5 2 6.5z"
                  />
                </svg>
                <span>
                  <strong>Send an email</strong>
                  <small>{PERSONAL_INFO.email}</small>
                </span>
              </a>
            </div>
            <p className="row" data-build="Buttons">
              <button className="line" id="copy">
                Copy my email
              </button>
              <button className="line" id="cv">
                <FileIcon />
                Resume
              </button>
            </p>
            <p className="row social" data-build="Links">
              <a
                className="btn line round linkedin"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                className="btn line round github"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon />
              </a>
              <a
                className="btn line round mail"
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                title="Email"
              >
                <MailIcon />
              </a>
              <a
                className="btn line round leetcode"
                href={PERSONAL_INFO.portfolio}
                target="_blank"
                rel="noopener"
                aria-label="Portfolio website"
                title="portfolio-zwtf.vercel.app"
              >
                <GlobeIcon />
              </a>
            </p>
            <form id="hi" className="card" data-build="Form">
              <h3>Visiting? Tell me who you are</h3>
              <div>
                <label>
                  Your name
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={80}
                  />
                </label>
                <label>
                  Company or college
                  <input
                    name="from"
                    autoComplete="organization"
                    maxLength={80}
                  />
                </label>
              </div>
              <label>
                Message (optional)
                <input name="message" maxLength={400} />
              </label>
              <button type="submit">Say hi</button>
              <p id="hi-done" role="status" />
            </form>
          </div>
          <div className="team">
            <canvas id="team" aria-hidden="true" />
            <p>The whole team is already here</p>
          </div>
        </section>
      </main>

      <footer>
        <strong aria-hidden="true">Srinath Doggala</strong>
        <div>
          <span>© 2026 Srinath Doggala</span>
          <span id="clock">Hyderabad, India</span>
          <a href="#home">Back to top</a>
        </div>
      </footer>

      <dialog id="ask" aria-labelledby="ask-title">
        <div className="ask-body">
          <span className="seal">
            <FileIcon />
          </span>
          <h2 id="ask-title">Resume — Srinath Doggala</h2>
          <p>
            Preview or download my latest PDF resume directly below, or reach
            out at {PERSONAL_INFO.email}.
          </p>
          <iframe src="/resume.pdf" title="Srinath Doggala Resume PDF" />
          <div className="row">
            <a
              className="btn"
              href="/resume.pdf"
              download="Srinath_Doggala_Resume.pdf"
            >
              Download PDF
            </a>
            <a
              className="btn line"
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
            >
              Open full tab
            </a>
            <button className="line" type="button" id="ask-close">
              Close
            </button>
          </div>
        </div>
      </dialog>

      <dialog id="paper" aria-label="Certificate">
        <img alt="" />
        <p className="note">
          Credential summary — verify directly via the issuer link on the card.
        </p>
        <button id="paper-close" type="button">
          Close
        </button>
      </dialog>
    </div>
  );
}
