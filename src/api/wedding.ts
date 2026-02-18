import type {Wedding} from '@models/wedding';

export async function fetchWedding() {
  const response = await fetch('http://localhost:4000/wedding');

  if (!response.ok) {
    throw new Error('웨딩 데이터를 불러오는데 실패했습니다.');
  }

  return response.json() as Promise<Wedding>;
}
