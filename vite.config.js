import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression'

export default defineConfig({
  plugins: [
    react(),
    // Gzip 압축 (브라우저가 가장 널리 지원)
    compression({
      algorithm: 'gzip',
      ext: '.gz',
    }),
    // Brotli 압축 (더 높은 압축률, 최신 브라우저 지원)
    compression({
      algorithm: 'brotliCompress',
      ext: '.br',
    }),
  ],
  publicDir: 'public',
  build: {
    // 소스 맵 제거로 빌드 속도 향상 및 보안 강화
    sourcemap: false,
    // 500kb 이상의 청크 경고 설정
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      external: ['/lib/pdfjs/build/pdf.mjs', '/lib/pdfjs/build/pdf.worker.mjs'],
      output: {
        // 마크다운 렌더링 계열만 별도 청크로 분리하고, 나머지 외부 라이브러리는 vendor로 묶어 순환 청크를 방지한다.
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              /node_modules\/(react-markdown|remark-|rehype-|unified|mdast-|micromark|hast-|vfile|unist-|property-information|space-separated-tokens|comma-separated-tokens|decode-named-character-reference|character-entities)/.test(
                id
              )
            ) {
              return 'markdown-vendor';
            }
            return 'vendor';
          }
        },
        // 에셋 파일 이름 규칙
        entryFileNames: `assets/[name]-[hash].js`,
        chunkFileNames: `assets/[name]-[hash].js`,
        assetFileNames: `assets/[name]-[hash].[ext]`,
      },
    },
  },
})
