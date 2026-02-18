// Calendar.tsx
import {memo} from 'react';
import {
  parseISO,
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
} from 'date-fns';
import {ko} from 'date-fns/locale';
import classNames from 'classnames/bind';
import Section from '@shared/Section';
import styles from './Calendar.module.scss';

const cx = classNames.bind(styles);

function Calendar({date}: {date: string}) {
  const weddingDate = parseISO(date);

  // 1. 이번 달의 시작과 끝 날짜 구하기
  const monthStart = startOfMonth(weddingDate);
  const monthEnd = endOfMonth(weddingDate);

  // 2. 달력의 첫 칸(보통 이전 달의 날짜)과 마지막 칸(다음 달 날짜) 구하기
  const startDate = startOfWeek(monthStart); // 일요일 시작 기준
  const endDate = endOfWeek(monthEnd);

  // 3. 시작일부터 끝일까지의 모든 날짜 배열 생성
  const days = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  return (
    <Section
      title={
        <div className={cx('wrap-header')}>
          <span className={cx('txt-date')}>{format(weddingDate, 'yyyy.MM.dd')}</span>
          <span className={cx('txt-time')}>{format(weddingDate, 'aaa h시 eeee', {locale: ko})}</span>
        </div>
      }
    >
      <div className={cx('wrap-calendar')}>
        {/* 요일 헤더 */}
        <div className={cx('wrap-weekdays')}>
          {['일', '월', '화', '수', '목', '금', '토'].map((day) => (
            <div key={day} className={cx('weekday')}>
              {day}
            </div>
          ))}
        </div>

        {/* 날짜 그리드 */}
        <div className={cx('wrap-days')}>
          {days.map((day, idx) => {
            // 날짜 상태 판별
            const isWeddingDay = isSameDay(day, weddingDate);
            const isCurrentMonth = isSameMonth(day, weddingDate);

            return (
              <div
                key={idx}
                className={cx('day', {
                  faded: !isCurrentMonth, // 이번 달 아니면 흐리게
                  selected: isWeddingDay, // 결혼식 날이면 강조
                })}
              >
                <span>{format(day, 'd')}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export default memo(Calendar);
