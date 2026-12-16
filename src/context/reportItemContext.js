import { createContext } from 'react';

// ReportItem 카드가 검색/메뉴 UI 상태 변경으로 인해 불필요하게 리렌더링되지 않도록
// 카드 렌더링에 필요한 최소 상태(telegramUser, llmVisibility, setViewerReport)만 분리한다.
const ReportItemContext = createContext(null);

export default ReportItemContext;
