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
