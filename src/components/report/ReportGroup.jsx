import React from 'react';
import ReportGroupItems from './ReportGroupItems';
import TagCloud from './TagCloud';
import { getReportsArray, getCompanyGroups } from '../../utils/reportGroupModel';

function ReportGroup({ 
  date, 
  items, 
  isCollapsed, 
  onToggleDate, 
  sortBy, 
  isFavoritesPage, 
  favorites, 
  collapsedFirms, 
  onToggleFirm, 
  expandedSummaries, 
  onToggleSummary, 
  onToggleFavorite, 
  onOpenShareMenu, 
  onWriterClick,
  showSortOptions,
  setSortBy,
  isAdmin,
  onTriggerSummary,
  summaryRequestedIds,
  summaryCompletedIds,
  isAiSummary,
  hasSummaryContent,
  showTagCloud,
  onTagClick,
  highlightQuery = ''
}) {
  const isTimeSort = sortBy === 'time' || isFavoritesPage;
  const reportsArray = getReportsArray(items);
  const companyGroups = getCompanyGroups(items);

  return (
    <div className="date-group" data-report-date={date}>
      <div className="date-header">
        <div 
          className={`date-title ${!isCollapsed ? 'expanded' : ''}`} 
          onClick={() => onToggleDate(date)}
        >
          {date}
        </div>
        {showSortOptions && (
          <div className="sort-options">
            <button 
              className={`sort-btn ${sortBy === 'time' ? 'active' : ''}`} 
              onClick={() => setSortBy('time')}
            >
              시간순
            </button>
            <button 
              className={`sort-btn ${sortBy === 'company' ? 'active' : ''}`} 
              onClick={() => setSortBy('company')}
            >
              회사별
            </button>
          </div>
        )}
      </div>

      {!isCollapsed && showTagCloud && (
        <TagCloud reports={reportsArray} onTagClick={onTagClick} />
      )}

      <div className={`company-group-wrapper ${isCollapsed ? 'collapsed' : ''}`}>
        {isTimeSort ? (
          /* 평탄화 리스트 (시간순, 즐겨찾기, 또는 데이터가 아직 배열인 경우) */
          <div className="report-wrapper">
            <ReportGroupItems reports={reportsArray} isFavoritesPage={isFavoritesPage} favorites={favorites} isAiSummary={isAiSummary} hasSummaryContent={hasSummaryContent} showFirmTag expandedSummaries={expandedSummaries} onToggleFavorite={onToggleFavorite} onToggleSummary={onToggleSummary} onOpenShareMenu={onOpenShareMenu} onWriterClick={onWriterClick} onTagClick={onTagClick} isAdmin={isAdmin} onTriggerSummary={onTriggerSummary} summaryRequestedIds={summaryRequestedIds} summaryCompletedIds={summaryCompletedIds} highlightQuery={highlightQuery} />
          </div>
        ) : (
          /* 증권사별 그룹화 리스트 (회사별 모드 + 데이터가 객체인 경우) */
          companyGroups.map(([firm, firmReports]) => (
            <div className="company-group" key={firm}>
              <div 
                className={`company-title ${!collapsedFirms[date]?.[firm] ? 'expanded' : ''}`} 
                onClick={() => onToggleFirm(date, firm)}
              >
                {firm}
              </div>
              <div className={`report-wrapper ${collapsedFirms[date]?.[firm] ? 'collapsed' : ''}`}>
                {Array.isArray(firmReports) ? <ReportGroupItems reports={firmReports} favorites={favorites} isAiSummary={isAiSummary} hasSummaryContent={hasSummaryContent} showFirmTag={false} expandedSummaries={expandedSummaries} onToggleFavorite={onToggleFavorite} onToggleSummary={onToggleSummary} onOpenShareMenu={onOpenShareMenu} onWriterClick={onWriterClick} onTagClick={onTagClick} isAdmin={isAdmin} onTriggerSummary={onTriggerSummary} summaryRequestedIds={summaryRequestedIds} summaryCompletedIds={summaryCompletedIds} highlightQuery={highlightQuery} /> : null}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ReportGroup;
