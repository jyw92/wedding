import type React from 'react';
import styles from './Sections.module.scss';

function Section({
  children,
  className = styles.container,
  title,
}: {
  children: React.ReactNode;
  className?: string;
  title?: React.ReactNode;
}) {
  return (
    <section className={className}>
      {title !== null ? <div className={styles.txt_title}>{title}</div> : null}
      {children}
    </section>
  );
}

export default Section;
