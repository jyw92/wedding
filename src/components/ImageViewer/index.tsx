import {Swiper, SwiperSlide} from 'swiper/react';
import Dimmed from '../shared/Dimmed';
import styles from './ImageViewer.module.scss';
// 1. 가장 기본적인 레이아웃 스타일 (필수)
import 'swiper/css';

// 2. 추가 기능(Modules)을 쓴다면 해당 CSS도 꼭 가져와야 합니다.
import 'swiper/css/navigation'; // 좌우 화살표 버튼
import 'swiper/css/pagination'; // 하단 점(도트) 표시
import 'swiper/css/scrollbar'; // 스크롤바
import 'swiper/css/autoplay'; // 자동 재생 (필요한 경우)
import 'swiper/css/effect-fade'; // 페이드 효과를 쓴다면 필수

import './swiper.css';

interface Props {
  images: string[];
  open: boolean;
  selectedIdx: number;
  onClose: () => void;
}

function ImageViewer({images, open = false, selectedIdx, onClose}: Props) {
  if (open === false) {
    return null;
  }

  return (
    <Dimmed>
      <CloseButton className={styles.icon_close} onClose={onClose} />
      <Swiper spaceBetween={20} slidesPerView={1} loop={true} initialSlide={selectedIdx}>
        {images.map((src, idx) => (
          <SwiperSlide key={idx}>
            <picture>
              {/* <source
                  srcSet={generateImageUrl({
                    filename: src,
                    format: 'webp',
                  })}
                  type="image/webp"
                />
                <img
                  src={generateImageUrl({
                    filename: src,
                    format: 'jpg',
                  })}
                  alt="이미지"
                /> */}
              <img src={src} alt="" />
            </picture>
          </SwiperSlide>
        ))}
      </Swiper>
    </Dimmed>
  );
}

function CloseButton({onClose, className}: {onClose: () => void; className: string}) {
  return (
    <svg className={className} id="Icons" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" onClick={onClose}>
      <defs></defs>
      <path d="M12,0A12,12,0,1,0,24,12,12.013,12.013,0,0,0,12,0Zm0,22A10,10,0,1,1,22,12,10.011,10.011,0,0,1,12,22Z" />
      <path d="M16.707,7.293a1,1,0,0,0-1.414,0L12,10.586,8.707,7.293A1,1,0,1,0,7.293,8.707L10.586,12,7.293,15.293a1,1,0,1,0,1.414,1.414L12,13.414l3.293,3.293a1,1,0,0,0,1.414-1.414L13.414,12l3.293-3.293A1,1,0,0,0,16.707,7.293Z" />
    </svg>
  );
}

export default ImageViewer;
