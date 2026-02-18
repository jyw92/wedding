import Section from '@shared/Section';
import styles from './Heading.module.scss';
import {format, parseISO, getDay} from 'date-fns';
import {ko} from 'date-fns/locale/ko';
const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

function Heading({date}: {date: string}) {
  const weddingDate = parseISO(date);
  console.log(weddingDate);
  const title = format(weddingDate, 'yyyy. MM. dd. a h시 mm분', {locale: ko});
  const subTitle = days[getDay(weddingDate)];

  return (
    <Section className={styles.container}>
      <div className={styles.txt_date}>{title}</div>
      <div className={styles.txt_day}>{subTitle}</div>
    </Section>
  );
}

export default Heading;
