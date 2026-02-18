import Section from '../shared/Section';
import styles from './Video.module.scss';

function Video() {
  return (
    <Section className={styles.container}>
      <video autoPlay loop muted poster="/src/assets/video/poster.jpg">
        <source src="/src/assets/video/길이줄인영상-Medium.webm" type="video/webm" />
        <source src="/src/assets/video/길이줄인영상-Medium.mp4" type="video/mp4" />
      </video>
    </Section>
  );
}

export default Video;
