"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { PROJECT_SHOWCASE_META } from "../../data/project-showcase-meta";
import type { Locale } from "../../../lib/i18n/config";
import { getMessages } from "../../../lib/i18n/messages";
import { projectStatusLabel } from "../../../lib/i18n/projects";
import { workProjectPath } from "../../../lib/i18n/paths";
import { isComingSoon, type Project } from "../../data/projects";
import ProjectHoverEffect from "./ProjectHoverEffect";
import VeyroCover from "./VeyroCover";

export type ProjectCardVariant = "featured" | "standard" | "editorial" | "compact";

type ProjectCardProps = {
  project: Project;
  index?: number;
  variant?: ProjectCardVariant;
  /** Editorial rows alternate image side */
  reverse?: boolean;
  className?: string;
  locale?: Locale;
};

export default function ProjectCard({
  project,
  index = 0,
  variant = "standard",
  reverse = false,
  className = "",
  locale = "en",
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const comingSoon = isComingSoon(project);
  const meta = PROJECT_SHOWCASE_META[project.slug];
  const category = project.category ?? meta?.category ?? project.context;
  const caseNumber = String(index + 1).padStart(2, "0");
  const href = workProjectPath(project.slug, locale);
  const { viewProject, visitSite } = getMessages(locale).case;

  const sizes =
    variant === "featured"
      ? "(max-width: 1024px) 100vw, 56vw"
      : "(max-width: 899px) 100vw, 50vw";

  return (
    <motion.article
      id={project.slug}
      className={`showcase-card showcase-card--${variant} ${reverse ? "showcase-card--reverse" : ""} ${
        project.coverLayout === "poster" ||
        (project.image && project.image.height > project.image.width)
          ? "showcase-card--poster"
          : ""
      } ${className}`}
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -4% 0px" }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        delay: reduceMotion ? 0 : Math.min(index * 0.06, 0.28),
      }}
    >
      <ProjectHoverEffect
        className="showcase-card-hover"
        intensity={variant === "featured" ? 4 : 5}
      >
        <Link href={href} className="showcase-card-media" data-cursor aria-label={`${project.title} case study`}>
          <div className="showcase-card-frame">
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                className="showcase-card-img"
                style={{ objectFit: "cover", objectPosition: "center" }}
                sizes={sizes}
                loading={variant === "featured" && index === 0 ? "eager" : "lazy"}
                priority={variant === "featured" && index === 0}
                decoding="async"
              />
            ) : project.slug === "veyro" ? (
              <VeyroCover />
            ) : (
              <div className="showcase-card-placeholder">
                <span>{project.title}</span>
              </div>
            )}
            <div className="showcase-card-veil" aria-hidden />
            <div className="showcase-card-spot" aria-hidden />
          </div>
        </Link>

        <div className="showcase-card-body">
          <div className="showcase-card-meta">
            <span className="showcase-card-index">{caseNumber}</span>
            <span className="showcase-card-dot" aria-hidden />
            <span className="showcase-card-category">{category}</span>
            <span
              className={`showcase-card-status ${
                comingSoon || project.status === "concept"
                  ? "showcase-card-status--soon"
                  : "showcase-card-status--live"
              }`}
            >
              {projectStatusLabel(project, locale)}
            </span>
          </div>

          <h3 className="showcase-card-title">
            <Link href={href} data-cursor>
              {project.title}
            </Link>
          </h3>

          <p className="showcase-card-summary">{project.overview || project.summary}</p>

          <div className="showcase-card-actions">
            <Link href={href} className="showcase-card-cta" data-cursor>
              <span>{viewProject}</span>
              <span className="showcase-card-cta-arrow" aria-hidden>
                →
              </span>
            </Link>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="showcase-card-external"
                data-cursor
              >
                <span>{visitSite}</span>
                <svg
                  className="showcase-card-external-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M5 15 15 5M6 5h9v9"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            ) : null}
          </div>
        </div>
      </ProjectHoverEffect>
    </motion.article>
  );
}
