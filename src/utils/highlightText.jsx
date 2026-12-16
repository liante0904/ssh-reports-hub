import React from 'react';

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * 텍스트 내에서 검색어와 일치하는 부분을 <mark>로 강조한다.
 */
export function renderHighlightedText(text, keyword) {
  if (!text || typeof text !== 'string') return text;
  const trimmed = typeof keyword === 'string' ? keyword.trim() : '';
  if (!trimmed || trimmed.length < 1) return text;

  const pattern = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi');
  const parts = text.split(pattern);
  if (parts.length <= 1) return text;

  return parts.map((part, index) => (
    part.toLowerCase() === trimmed.toLowerCase()
      ? <mark key={`hl-${index}`} className="search-highlight">{part}</mark>
      : <React.Fragment key={`txt-${index}`}>{part}</React.Fragment>
  ));
}
