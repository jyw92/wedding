import type React from 'react';
import styles from './Dimmed.module.scss';

function Dimmed({children}: {children: React.ReactNode}) {
  return <div className={styles.dimmed}>{children}</div>;
}

export default Dimmed;
