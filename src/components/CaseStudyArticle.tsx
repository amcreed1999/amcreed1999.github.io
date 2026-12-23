import type { ReactNode } from "react";
import "@/app/legacy-fonts.css";
import styles from "./CaseStudyArticle.module.css";

export function CaseStudyFlow({ caption, steps }: {
  caption: string;
  steps: [string, string][];
}) {
  return (
    <figure className={styles.flow}>
      <figcaption>{caption}</figcaption>
      <ol role="list">
        {steps.map(([label, description]) => (
          <li key={label}><strong>{label}.</strong> {description}</li>
        ))}
      </ol>
    </figure>
  );
}

function WorkLink({ children }: { children: ReactNode }) {
  // Keep native history entries in both directions so Back restores the page at #work.
  // eslint-disable-next-line @next/next/no-html-link-for-pages
  return <a href="/#work">{children}</a>;
}

export default function CaseStudyArticle({ title, summary, children }: {
  title: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <main className={styles.page}>
      <WorkLink>← Selected work</WorkLink>
      <article aria-labelledby="article-title">
        <header>
          <p className="eyebrow">Adam Creed · Engineering case study</p>
          <h1 id="article-title">{title}</h1>
          <p>{summary}</p>
        </header>
        {children}
      </article>
      <WorkLink>← Back to selected work</WorkLink>
    </main>
  );
}
