import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// AI 요약을 실제로 펼칠 때만 markdown-vendor 청크를 로드하기 위한 지연 로딩 전용 컴포넌트
export default function MarkdownSummary({ content }) {
  return <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>;
}
