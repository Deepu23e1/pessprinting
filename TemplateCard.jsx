import React from "react";
import styles from "./TemplateCard.module.css";

export default function TemplateCard({ template }) {
  return (
    <div className={styles.card}>
      <img src={template.image} alt={template.delivery || "Template"} />
      {template.delivery && <p>{template.delivery}</p>}
    </div>
  );
}

