"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { projects } from "@/data/portfolio";

const filters = ["All work", "LLM evaluation", "Data engineering", "Machine learning"];
const cases = [
  { project: projects[1], category: "LLM evaluation", stages: ["BigCodeBench", "4 LLMs", "Static + judge scoring", "Dashboard"] },
  { project: projects[0], category: "Data engineering", stages: ["Kafka", "S3 / Glue", "Redshift", "Power BI"] },
  { project: projects[2], category: "Machine learning", stages: ["Logistics data", "Feature engineering", "Regression", "FastAPI"] },
  { project: projects[3], category: "Machine learning", stages: ["Video", "Embeddings", "Liveness check", "Attendance"] }
];

export function WorkIndex() {
  const [filter, setFilter] = useState(filters[0]);
  const visibleCases = cases.filter(({ category }) => filter === filters[0] || category === filter);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(label => (
          <button key={label} type="button" aria-pressed={label === filter} onClick={() => setFilter(label)}>{label}</button>
        ))}
      </div>
      <div className="work-list">
        {visibleCases.map(({ project, category, stages }) => {
          const Icon = project.icon;
          return (
            <article className="work-item" key={project.title}>
              <div className="work-heading">
                <div className="work-icon"><Icon size={22} aria-hidden /></div>
                <div><p className="meta">{category}</p><h3>{project.title}</h3></div>
                <p className="work-metric">{project.metric}</p>
              </div>
              <p className="work-description">{project.description}</p>
              <ol className="pipeline" aria-label="Project architecture">
                {stages.map((stage, index) => <li key={stage}>{index > 0 && <ArrowRight size={14} aria-hidden />}<span>{stage}</span></li>)}
              </ol>
              <details>
                <summary>Case study <ChevronDown size={16} aria-hidden /></summary>
                <dl className="case-details">
                  <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                  <div><dt>Solution</dt><dd>{project.solution}</dd></div>
                  <div><dt>Impact</dt><dd>{project.impact}</dd></div>
                </dl>
                <ul className="case-notes">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                <p className="case-stack">{project.stack.join(" / ")}</p>
              </details>
            </article>
          );
        })}
      </div>
    </>
  );
}
