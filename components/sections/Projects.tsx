"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { scaleIn, fadeSlideUp } from "@/lib/motionVariants";

const projects = [
  {
    title: "ExamNinja — AI Proctoring",
    desc: "Our timed exam platform checks identity by webcam, detects tab switches and scores submitted answers. I worked on session handling so students cannot reopen a previous exam screen with the browser's Back button.",
    tags: ["Flask", "Python", "JavaScript", "MongoDB"],
    image: "/projects/examninja.webp",
    link: "https://github.com/SatyamChaturvedi39/ExamNinja",
  },
  {
    title: "Tesseract — AI Chief of Staff",
    desc: "Tesseract records what a team decides in meetings, tracks who owns each task and flags decisions that conflict with earlier agreements.",
    tags: ["AI Assistant", "Neo4j", "Qdrant", "Lyzr"],
    image: "/projects/tesseract.webp",
    link: "https://tesseract-web-py1g.onrender.com/",
    action: "Open live demo",
  },
  {
    title: "NBA Trade Analyzer",
    desc: "Fans can swap players between two rosters and compare projected wins using Monte Carlo simulations. I worked on our team's React trade builder, input validation and SHAP explanations for player forecasts.",
    tags: ["React", "Flask", "XGBoost", "SHAP", "MongoDB"],
    image: "/projects/nba-finals.webp",
    photo: {
      title: "LeBron James vs. Steph Curry",
      author: "Erik Drost",
      source: "https://commons.wikimedia.org/wiki/File:LeBron_James_vs._Steph_Curry_(27676810241).jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
    link: "https://github.com/SatyamChaturvedi39/NBA-Trade-Analyser",
  },
  {
    title: "Digvijay Express — Shipment Tracker",
    desc: "Customers can follow a shipment from pickup to delivery. I built the tracking screen to receive GPS updates over WebSockets, check for missed updates every 10 seconds and flag locations older than 10 minutes.",
    tags: ["React Native", "TypeScript", "FastAPI", "PostgreSQL", "WebSockets"],
    image: "/projects/shipment-tracker.webp",
    link: "https://github.com/SatyamChaturvedi39/DGVJ-Shipment-Tracker",
  },
  {
    title: "RAG-Arena",
    desc: "Ask one question about a PDF and compare answers from vector search and document tree navigation. I built a side-by-side view where users can inspect retrieved passages, compare response times and vote on the answers.",
    tags: ["Python", "FastAPI", "React", "pgvector", "Groq API"],
    image: "/projects/rag-arena.webp",
    link: "https://github.com/SatyamChaturvedi39/RAG-Arena",
  },
];

function ProjectCard({
  title, desc, tags, image, photo, link, action = "View on GitHub", index,
}: typeof projects[0] & { index: number }) {
  const cardRef = useRef<HTMLElement>(null);

  // 3D tilt on mouse move
  useEffect(() => {
    const el = cardRef.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(el, {
        rotateY: x * 11,
        rotateX: -y * 9,
        transformPerspective: 900,
        duration: 0.4,
        ease: "power2.out",
        transformOrigin: "center center",
      });
    };

    const onLeave = () => {
      gsap.to(el, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.5)",
      });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <motion.article
      ref={cardRef}
      className="proj-card card-accent proj-card-3d"
      variants={fadeSlideUp}
      custom={index % 2}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className={photo ? "proj-card-img proj-photo" : "proj-card-img"}>
        <Image
          src={image}
          alt={photo?.title ?? ""}
          fill
          sizes="(max-width: 768px) 94vw, 47vw"
          style={{ objectFit: "cover", objectPosition: photo ? "center 5%" : "center" }}
        />
        <span
          aria-hidden="true"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 5vw, 2.8rem)",
            fontWeight: 900,
            color: "rgba(255,255,255,0.22)",
            position: "absolute",
            bottom: "0.6rem",
            right: "1rem",
            zIndex: 1,
            letterSpacing: "-0.02em",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Card info */}
      <div className="proj-info">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginBottom: "0.65rem" }}>
          {tags.map((t) => <span key={t} className="proj-tag">{t}</span>)}
        </div>

        <h3>
          {title}
        </h3>

        <p>{desc}</p>

        <div className="proj-actions">
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            aria-label={`${action} — ${title}`}
            className="proj-link-inner"
          >
            {action}
            <svg
              aria-hidden="true"
              width="13" height="13"
              viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5"
              className="proj-link-arrow"
              style={{ transition: "transform 0.25s ease" }}
            >
              <path d="M7 17L17 7M7 7h10v10"/>
            </svg>
          </a>
          {photo && (
            <small className="proj-credit">
              Photo by <a href={photo.source} target="_blank" rel="noreferrer" title={photo.title}>{photo.author}</a>
              {" · "}<a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a> · cropped
            </small>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "7rem 3%", background: "transparent" }}>
      <motion.div className="glass-heading-wrap" variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }}>
        <div className="glass-heading">Projects</div>
      </motion.div>

      <motion.div
        className="projects-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "1.5rem",
        }}
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.link} {...p} index={i} />
        ))}
      </motion.div>

      <style>{`
        .proj-card { position: relative; min-width: 0; }
        .proj-photo::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(transparent 68%, rgba(0,0,0,0.6));
          pointer-events: none;
        }
        .proj-info {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 1rem 1.25rem 1.25rem;
        }
        .proj-info h3 { font-size: 1rem; font-weight: 600; margin-bottom: 0.4rem; line-height: 1.2; }
        .proj-info p { font-size: 0.79rem; color: rgba(255,255,255,0.68); line-height: 1.7; }
        .proj-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.4rem 1rem;
          margin-top: auto;
          padding-top: 0.85rem;
        }
        .proj-link-inner {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.72rem;
          font-weight: 500;
          color: rgba(255,255,255,0.72);
          transition: color 0.2s;
        }
        /* The whole card opens the project. Photo credits stay independently clickable. */
        .proj-link-inner::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 2;
          border-radius: 20px;
        }
        .proj-link-inner:focus-visible::after { outline: 2px solid white; outline-offset: -3px; }
        .proj-credit { font-size: 0.68rem; color: #aaa; }
        .proj-credit a { position: relative; z-index: 3; text-decoration: underline; text-underline-offset: 3px; }
        .proj-credit a:hover { color: white; }
        @media (min-width: 769px) {
          .projects-grid > .proj-card:first-child:nth-last-child(odd) {
            grid-column: 1 / -1;
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: center;
          }
          .projects-grid > .proj-card:first-child:nth-last-child(odd) .proj-info {
            padding: clamp(1.25rem, 3vw, 3rem);
          }
        }
        .proj-card:hover .proj-link-inner { color: rgba(255,255,255,0.9); }
        .proj-card:hover .proj-link-arrow { transform: translate(3px,-3px); color: var(--color-cyan); }
        @media (max-width: 768px) {
          #projects { padding-block: 4.5rem !important; }
          .projects-grid { gap: 1.25rem !important; }
          .proj-info { padding: 1rem clamp(1rem, 4.5vw, 1.5rem) 1.15rem; }
          .proj-info h3 { font-size: 1.125rem; line-height: 1.3; text-wrap: balance; }
          .proj-info p { font-size: 0.9rem; line-height: 1.55; color: #c3c3c3; }
          .proj-info .proj-tag { font-size: 0.625rem; padding: 0.2rem 0.55rem; color: #bcbcbc; }
          .proj-link-inner { font-size: 0.84rem; color: #eee; }
          .proj-credit { font-size: 0.72rem; }
          .proj-credit a { display: inline-block; line-height: 1.6rem; }
        }
      `}</style>
    </section>
  );
}
