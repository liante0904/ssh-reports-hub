import { useContext } from 'react';
import ReportItemContext from './reportItemContext';

/**
 * ReportItem 전용 경량 컨텍스트 훅.
 * 메뉴/검색 오버레이/타이핑 등 빈번한 UI 상태 변경으로부터 리포트 카드 리렌더링을 격리한다.
 */
export function useReportItemMeta() {
  const itemContext = useContext(ReportItemContext);
  if (!itemContext) {
    throw new Error('useReportItemMeta must be used within a ReportProvider');
  }
  return itemContext;
}
