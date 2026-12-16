import React, { useCallback, useState } from 'react';
import { getDirectUrl } from '../../utils/reportLinks';
import { useReportItemMeta } from '../../context/useReportItemMeta';
import { isReportRead, markReportAsRead } from '../../utils/readReports';
import ReportItemSummary from './ReportItemSummary';
import ReportItemActions from './ReportItemActions';
import ReportItemAdminSummary from './ReportItemAdminSummary';
import ReportItemSummaryButtons from './ReportItemSummaryButtons';
import ReportItemMetadata from './ReportItemMetadata';
import { getReportItemViewModel } from '../../utils/reportItemViewModel';
import { useReportItemActions } from '../../hooks/useReportItemActions';
import './ReportSummaryControls.css';
import './ReportSummaryContent.css';

const ReportItem = ({ report, isFavorite, isSummaryExpanded, onToggleFavorite, onToggleSummary, onOpenShareMenu, showFirmTag, onWriterClick, onTagClick, isAdmin, onTriggerSummary, summaryRequestedIds, summaryCompletedIds, highlightQuery = '' }) => {
  const { telegramUser, llmVisibility } = useReportItemMeta();
  const viewModel = getReportItemViewModel(report, { isAdmin, telegramUser, llmVisibility });
  const { id, title, writer, firm, geminiSummary, fnguideSummary, rating, revisionType, reportType, stockTickers, visibleTags, canDownloadArchive, hasSummary, hasFnguideSummary, hasAnySummary, hasUnverifiedValuation, hasDirectSignal, formattedTargetPrice } = viewModel;
  const [isRead, setIsRead] = useState(() => isReportRead(id));
  const markRead = useCallback(() => {
    markReportAsRead(id);
    setIsRead(true);
  }, [id]);
  const handleToggleSummary = useCallback((reportId) => {
    markRead();
    onToggleSummary?.(reportId);
  }, [markRead, onToggleSummary]);
  const isSummaryRequested = summaryRequestedIds?.has(id);
  const isSummaryCompleted = summaryCompletedIds?.has(id);
  const { handleViewerClick, handleArchiveDownload, handleSecureShare, handlePrefetch, isArchiveDownloading, isSecureSharing, toast, showToast } = useReportItemActions(report);
  const handleOpenViewer = useCallback(() => {
    markRead();
    handleViewerClick();
  }, [handleViewerClick, markRead]);
  const finalLink = getDirectUrl(report);

  return (
    <div className={`report-container-item ${hasAnySummary ? 'has-summary' : ''} ${isRead ? 'is-read' : ''}`} key={id}>
      <div className="report">
        <div className="report-content">
          <ReportItemMetadata firm={firm} title={title} finalLink={finalLink} showFirmTag={showFirmTag} hasSummary={hasSummary} hasFnguideSummary={hasFnguideSummary} onToggleSummary={handleToggleSummary} id={id} hasDirectSignal={hasDirectSignal} hasUnverifiedValuation={hasUnverifiedValuation} rating={rating} formattedTargetPrice={formattedTargetPrice} revisionType={revisionType} reportType={reportType} stockTickers={stockTickers} visibleTags={visibleTags} onTagClick={onTagClick} isRead={isRead} onOpenReport={markRead} highlightQuery={highlightQuery} />
          {isAdmin && <ReportItemAdminSummary id={id} report={report} hasSummary={hasSummary} isSummaryRequested={isSummaryRequested} isSummaryCompleted={isSummaryCompleted} onTriggerSummary={onTriggerSummary} showToast={showToast} />}
          <ReportItemSummaryButtons id={id} hasSummary={hasSummary} hasFnguideSummary={hasFnguideSummary} expanded={isSummaryExpanded} onToggle={handleToggleSummary} />
          <div className="report-footer">
            <p className={`report-writer ${onWriterClick ? 'clickable' : ''}`} onClick={() => onWriterClick?.(writer)}>작성자: {writer} <span className="writer-search-icon">🔍</span></p>
            <ReportItemActions report={report} id={id} isFavorite={isFavorite} canDownloadArchive={canDownloadArchive} isArchiveDownloading={isArchiveDownloading} isSecureSharing={isSecureSharing} handleArchiveDownload={handleArchiveDownload} handleSecureShare={handleSecureShare} handleViewerClick={handleOpenViewer} handlePrefetch={handlePrefetch} onToggleFavorite={onToggleFavorite} onOpenShareMenu={onOpenShareMenu} />
          </div>
        </div>
      </div>
      {/* 요약이 접혀 있을 때는 DOM 마운트 및 마크다운 파싱을 생략하여 리스트 렌더링 비용을 절감한다. */}
      {hasAnySummary && isSummaryExpanded && (
        <div className="summary-content expanded">
          <ReportItemSummary geminiSummary={geminiSummary} fnguideSummary={hasFnguideSummary ? fnguideSummary : null} hasSummary={hasSummary} />
        </div>
      )}
      {toast.visible && <div className="toast-container visible">{toast.message}</div>}
    </div>
  );
};

export default React.memo(ReportItem);
