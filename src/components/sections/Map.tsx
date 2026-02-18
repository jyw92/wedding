import {useEffect, useRef} from 'react';
import classNames from 'classnames/bind';
import Section from '@shared/Section';
import styles from './Map.module.scss';
// [수정 1] 타입 전용 import로 변경 (verbatimModuleSyntax 에러 해결)
import type {Location} from '@models/wedding';

declare global {
  interface Window {
    // [수정 2] ESLint의 any 경고를 끄는 주석 추가
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    kakao: any;
  }
}

const cx = classNames.bind(styles);

function Map({location}: {location: Location}) {
  // [수정 3] Ref에 HTMLDivElement 타입 명시
  const mapContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 카카오맵 스크립트 URL (Vite 환경 기준)
    // 주의: .env 파일 변수명도 VITE_APP_KAKAO_APP_KEY 로 시작해야 합니다.
    const appKey = import.meta.env.VITE_APP_KAKAO_APP_KEY;
    // 만약 CRA(Create React App)을 쓰신다면 아래 줄을 사용하세요
    // const appKey = process.env.REACT_APP_KAKAO_APP_KEY;
    console.log('현재 적용된 키:', appKey);
    const scriptId = 'kakao-map-script';

    // 지도를 그리는 함수
    const loadMap = () => {
      if (!window.kakao || !mapContainer.current) return;

      window.kakao.maps.load(() => {
        const position = new window.kakao.maps.LatLng(location.lat, location.lng);

        const options = {
          center: position,
          level: 3,
        };

        const map = new window.kakao.maps.Map(mapContainer.current, options);

        // [수정 4] 변수명 오타 수정 (market -> marker)
        const marker = new window.kakao.maps.Marker({
          position,
        });

        marker.setMap(map);
      });
    };

    // [수정 5] 스크립트 중복 로드 방지 로직
    const existingScript = document.getElementById(scriptId);

    if (window.kakao && window.kakao.maps) {
      // 이미 로드되어 있으면 바로 지도 그림
      loadMap();
    } else if (!existingScript) {
      // 스크립트가 없으면 새로 생성
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${appKey}&autoload=false`;
      script.async = true;
      script.onload = loadMap;
      document.head.appendChild(script);
    }
  }, [location]);

  return (
    <Section
      title={
        <div className={cx('wrap-header')}>
          <span className={cx('txt-title')}>오시는길</span>
          <span className={cx('txt-subtitle')}>{location.name}</span>
          <span className={cx('txt-subtitle')}>{location.address}</span>
        </div>
      }
    >
      <div className={cx('wrap-map')}>
        <div className={cx('map')} ref={mapContainer}></div>
        <a className={cx('btn-find-way')} href={location.link} target="_blank" rel="noreferrer">
          길찾기
        </a>
      </div>

      <div>
        <WayToCome label="버스" list={location.waytocome.bus} />
        <WayToCome label="지하철" list={location.waytocome.metro} />
      </div>
    </Section>
  );
}

function WayToCome({label, list}: {label: React.ReactNode; list: string[]}) {
  // 리스트가 없거나 비어있으면 렌더링 안 함 (방어 코드)
  if (!list || list.length === 0) return null;

  return (
    <div className={cx('wrap-waytocome')}>
      <div className={cx('txt-label')}>{label}</div>
      <ul>
        {list.map((waytocome, idx) => (
          <li key={idx}>{waytocome}</li>
        ))}
      </ul>
    </div>
  );
}

export default Map;
