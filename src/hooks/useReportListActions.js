import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { buildShareMenuData } from '../utils/shareMenuData';
import { buildSearchParams, createClearedSearch, createTextSearch } from '../utils/searchSelection';
import { saveRecentSearch } from '../utils/recentSearches';

export function useReportListActions({ setShare, handleSearch }) {
  const navigate = useNavigate();
  const openShare = useCallback((event, report, shareUrl) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setShare({ isOpen: true, report: buildShareMenuData(report, shareUrl), position: { top: rect.bottom, left: rect.left + rect.width / 2 } });
  }, [setShare]);
  const handleTagClick = useCallback((keyword, typeOrIsSector) => {
    // 백엔드 /recent 및 /search API의 쿼리 파라미터 규격(sector, stock, tag)에 맞춰 매핑한다.
    const category = typeof typeOrIsSector === 'string'
      ? ({ sector: 'sector', stock: 'stock', keyword: 'tag' }[typeOrIsSector] || 'tag')
      : (typeOrIsSector ? 'sector' : 'title');
    saveRecentSearch(keyword, category);
    const nextSearch = createTextSearch(keyword, category);
    handleSearch(nextSearch);
    const params = buildSearchParams(nextSearch);
    navigate({ pathname: '/recent', search: `?${params.toString()}` });
  }, [handleSearch, navigate]);
  const clearTagFilter = useCallback(() => {
    handleSearch(createClearedSearch());
    navigate({ pathname: '/recent', search: '' });
  }, [handleSearch, navigate]);
  const closeShare = useCallback(() => setShare((current) => ({ ...current, isOpen: false })), [setShare]);
  return { openShare, handleTagClick, clearTagFilter, closeShare };
}
