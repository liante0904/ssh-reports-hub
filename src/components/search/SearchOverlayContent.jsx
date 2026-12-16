import CompanySelect from '../CompanySelect';
import BoardSelect from '../BoardSelect';
import { getSearchCategoryLabel } from '../../utils/recentSearches';

export default function SearchOverlayContent({
  overlayRef,
  inputRef,
  category,
  query,
  recentSearches = [],
  boards,
  selectedCompanyOrder,
  selectedBoard,
  toast,
  onClose,
  onCategory,
  onQuery,
  onKeyDown,
  onSearch,
  onSelectRecent,
  onRemoveRecent,
  onClearRecent,
  onCompany,
  onBoard,
}) {
  return (
    <>
      <div className="search-overlay visible" id="searchOverlay" onClick={onClose}>
        <div
          ref={overlayRef}
          className="search-container"
          role="dialog"
          aria-modal="true"
          aria-labelledby="search-overlay-title"
          onClick={(event) => event.stopPropagation()}
        >
          <h2 id="search-overlay-title" className="sr-only">리포트 검색</h2>

          <div className="search-input-row">
            <select id="searchCategory" className="search-category" value={category} onChange={onCategory}>
              <option value="title">제목</option>
              <option value="writer">작성자</option>
              <option value="tag">태그</option>
              <option value="sector">산업</option>
              <option value="stock">종목명</option>
              <option value="company">증권사</option>
            </select>

            {category === 'company' ? (
              <div className="search-company-filter">
                <CompanySelect value={selectedCompanyOrder} onChange={onCompany} className="company-select" />
                {selectedCompanyOrder && (
                  <BoardSelect
                    value={selectedBoard}
                    boards={boards}
                    onChange={onBoard}
                    className="board-select-overlay"
                  />
                )}
              </div>
            ) : (
              <input
                ref={inputRef}
                type="text"
                id="searchInput"
                placeholder="검색어 입력..."
                className="search-input"
                value={query}
                onChange={onQuery}
                onKeyDown={onKeyDown}
              />
            )}

            {category !== 'company' && (
              <button type="button" className="search-submit" onClick={onSearch}>
                검색
              </button>
            )}
          </div>

          {recentSearches.length > 0 && (
            <div className="recent-searches-bar" aria-label="최근 검색어">
              <div className="recent-searches-header">
                <span className="recent-searches-title">최근 검색</span>
                <button
                  type="button"
                  className="recent-searches-clear"
                  onClick={onClearRecent}
                >
                  전체 삭제
                </button>
              </div>
              <div className="recent-searches-chips">
                {recentSearches.map((item) => {
                  const categoryLabel = getSearchCategoryLabel(item.category);
                  return (
                    <span
                      key={`${item.category}:${item.query}`}
                      className="recent-search-chip"
                    >
                      <button
                        type="button"
                        className="recent-search-chip-btn"
                        onClick={() => onSelectRecent?.(item)}
                      >
                        {categoryLabel && <span className="recent-search-cat">{categoryLabel}</span>}
                        <span>{item.query}</span>
                      </button>
                      <button
                        type="button"
                        className="recent-search-chip-remove"
                        aria-label={`${item.query} 삭제`}
                        onClick={() => onRemoveRecent?.(item)}
                      >
                        ×
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={`toast-container ${toast.visible ? 'visible' : ''}`}>{toast.message}</div>
    </>
  );
}
