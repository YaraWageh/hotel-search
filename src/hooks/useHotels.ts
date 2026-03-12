import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { fetchHotels } from '@/services/api';
import { useSearchStore } from '@/store/useSearchStore';

export function useHotels() {
    const filters = useSearchStore(state => state.filters);
    const mapBounds = useSearchStore(state => state.mapBounds);

    return useInfiniteQuery({
        queryKey: ['hotels', filters, mapBounds],
        queryFn: ({ pageParam = 0 }) => fetchHotels(pageParam, filters, mapBounds),
        initialPageParam: 0,
        getNextPageParam: (lastPage) => lastPage.nextPage,
        placeholderData: keepPreviousData,
    });
}
