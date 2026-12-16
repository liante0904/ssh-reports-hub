import { useState, useEffect, useMemo } from 'react';
import { useReportFetch } from '../hooks/useReportFetch';
import { useFavoriteMutation } from '../hooks/useFavoriteMutation';
import { useFavorites } from '../hooks/useFavorites';
import { useFavoriteSync } from '../hooks/useFavoriteSync';
import { useSummaryMutation } from '../hooks/useSummaryMutation';
import { hasReportSummary } from '../utils/reportCollection';
import { useReportListInteractions } from '../hooks/useReportListInteractions';
import { useSearchSummaryActions } from '../hooks/useSearchSummaryActions';
import { useReportFavorites } from '../hooks/useReportFavorites';
import { useReportListViewData } from '../hooks/useReportListViewData';
import { useReportFavoritePersistence } from '../hooks/useReportFavoritePersistence';
import { useReportListRoute } from '../hooks/useReportListRoute';
import { useReportListActions } from '../hooks/useReportListActions';
import ReportListContent from './report/ReportListContent';
import './ReportList.css';

// 활성 검색/태그 필터 바에 표시할 카테고리별 한글 라벨
const FILTER_CATEGORY_LABELS = {
  tag: '태그',
  tags: '태그',
  sector: '산업',
  stock: '종목명',
  writer: '작성자',
  title: '제목',
};

export default function ReportList({ onWriterClick }) {
  const { searchQuery, sortBy, setSortBy, telegramUser, handleSearch, location, pathname, isAdmin, isFavoritesPage, isAiSummary, isOutlook, isRecent, meta } = useReportListRoute();
  const { mutateFavorite } = useFavoriteMutation(telegramUser);
  const { favoriteItems } = useFavorites(telegramUser);
  const { syncFavoriteIds } = useFavoriteSync();
  const { triggerSummary } = useSummaryMutation();
  const [outlookYear, setOutlookYear] = useState(null);
  const initialFavorites = useState(() => { try { return JSON.parse(localStorage.getItem('report_favorites') || '{}'); } catch { return {}; } })[0];
  const [share, setShare] = useState({ isOpen: false, report: null, position: { top: 0, left: 0 } });
  const { reports, isLoading, hasMore, offset, fetchReports, error, retry } = useReportFetch(searchQuery, pathname, outlookYear, sortBy);
  const { summaryRequestedIds, summaryCompletedIds, handleTriggerSummary, reset: resetSummary } = useSearchSummaryActions(triggerSummary);
  const favoriteReports = useReportFavorites({ favoriteItems, isFavoritesPage });
  const { displayReports, sortedDates, filteredDates, summaryItems } = useReportListViewData({ reports, favoriteReports, isFavoritesPage, isAiSummary, searchQuery, meta, isLoading });
  const { dateToggles: collapsedDates, firmToggles: collapsedFirms, summaryToggles: expandedSummaries, favorites, setFavorites, reset, toggleDate, toggleFirm, toggleSummary, toggleFavorite } = useReportListInteractions({ dates: sortedDates, hasMore, isLoading, fetchMore: fetchReports, revealEnabled: isRecent, initialFavorites, mutateFavorite });
  useReportFavoritePersistence({ telegramUser, favorites, setFavorites, favoriteItems, syncFavoriteIds });
  useEffect(() => { reset(); resetSummary(); window.scrollTo(0, 0); }, [location.pathname, reset, resetSummary, searchQuery, sortBy]);
  const { openShare, handleTagClick, clearTagFilter, closeShare } = useReportListActions({ setShare, handleSearch });
  const activeTagFilter = useMemo(() => {
    if (!searchQuery?.query || !searchQuery?.category || searchQuery.category === 'company') return null;
    return {
      keyword: searchQuery.query,
      category: FILTER_CATEGORY_LABELS[searchQuery.category] || searchQuery.category,
    };
  }, [searchQuery?.category, searchQuery?.query]);
  const highlightQuery = searchQuery?.category && searchQuery.category !== 'company' && searchQuery.category !== 'writer'
    ? (searchQuery.query || '')
    : '';
  return <ReportListContent meta={{ title: meta.title || '레포트', description: meta.description, summaryItems }} filters={{ isOutlook, isLoading, outlookYear, onSetOutlookYear: setOutlookYear, tagFilter: activeTagFilter, onClearTagFilter: clearTagFilter }} data={{ dates: sortedDates, displayReports, filteredDates }} controls={{ isLoading, error, offset, retry, fetchReports, hasMore }} share={{ ...share, onOpen: openShare, onClose: closeShare }} options={{ isFavoritesPage, isAiSummary, isRecent, isSearchActive: Boolean(searchQuery.query), collapsedDates, onToggleDate: toggleDate, sortBy, favorites, collapsedFirms, onToggleFirm: toggleFirm, expandedSummaries, onToggleSummary: toggleSummary, onToggleFavorite: toggleFavorite, onWriterClick, setSortBy, isAdmin, onTriggerSummary: handleTriggerSummary, summaryRequestedIds, summaryCompletedIds, hasSummaryContent: hasReportSummary, emptyMessage: isAiSummary ? 'AI 요약이 생성된 레포트가 없습니다.' : isOutlook ? '전망 관련 레포트가 없습니다.' : '즐겨찾기한 레포트가 없습니다.', onTagClick: handleTagClick, highlightQuery }} />;
}
