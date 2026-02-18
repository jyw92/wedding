import {fetchWedding} from '@api/wedding';
import {QUERY_KEYS} from '@lib/constants';
import {useQuery} from '@tanstack/react-query';

export function useWedding() {
  return useQuery({
    queryKey: QUERY_KEYS.wedding,
    queryFn: fetchWedding,
  });
}
