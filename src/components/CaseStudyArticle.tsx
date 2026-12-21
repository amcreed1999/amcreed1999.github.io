import type { ReactNode } from "react";
import Link from "next/link";
import styles from "./CaseStudyArticle.module.css";

export function CaseStudyFlow({ caption, steps }: {
  caption: string;
  steps: [string, string][];
}) {
  return (
    <figure>
      <figcaption>{caption}</figcaption>
      <ol role="list">
        {steps.map(([label, description]) => (
          <li key={label}><strong>{label}.</strong> {description}</li>
        ))}
      </ol>
    </figure>
  );
}

export default function CaseStudyArticle({ title, summary, children }: {
  title: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <main className={styles.page}>
      <Link href="/#work">← Selected work</Link>
      <article aria-labelledby="article-title">
        <header>
          <p className="eyebrow">Adam Creed · Engineering case study</p>
          <h1 id="article-title">{title}</h1>
          <p>{summary}</p>
        </header>
        {children}
      </article>
      <Link href="/#work">← Back to selected work</Link>
    </main>
  );
}
