import { useEffect, useMemo, useRef } from 'react';
import { Document, pdfjs } from 'react-pdf';

import type { HighlightedBlock, JSONProv, PDFData } from '@core/types/pdfTypes';

import { useOverlayRefs } from '../hooks/useOverlayRefs';
import styles from '@modules/pdfviewer/pdf/styles/PDFPane.module.scss';
import PDFPageRenderer from '@modules/pdfviewer/pdf/components/PDFPageRenderer';

pdfjs.GlobalWorkerOptions.workerSrc =
  `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface Props {
  pdfFileUrl: string;
  data: PDFData;
  hovered: HighlightedBlock | null;
  selected: HighlightedBlock | null;
  onHover: (b: HighlightedBlock | null) => void;
}

export default function PDFPane({
  pdfFileUrl,
  data,
  hovered,
  selected,
  onHover,
}: Props) {
  const overlayRefs = useOverlayRefs();
  const containerRef = useRef<HTMLDivElement>(null);
  const renderedPages = useRef<Set<number>>(new Set());

  const pageNumbers = useMemo(
    () =>
      Object.keys(data.pages)
        .map((k) => parseInt(k, 10))
        .sort((a, b) => a - b),
    [data.pages]
  );

  const handlePageRender = (pageNumber: number) => {
    renderedPages.current.add(pageNumber);
  };

  // 🔁 호버 시에도 스크롤 이동 (클릭 옵션 없음이라 했으므로 hovered 기준)
  useEffect(() => {
    if (!hovered) return;
    if (!renderedPages.current.has(hovered.page_no)) return;

    const key = `${hovered.id}-${hovered.page_no}`;
    const targetEl = overlayRefs.current[key];
    const container = containerRef.current;
    if (!targetEl || !container) return;

    const targetRect = targetEl.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const offset = targetRect.top - containerRect.top;
    const centered =
      container.scrollTop + offset - container.clientHeight / 2 + targetEl.clientHeight / 2;

    // 살짝 튐 방지용 최소 이동치
    const nextTop = Math.max(0, centered);
    if (Math.abs(container.scrollTop - nextTop) > 20) {
      container.scrollTo({ top: nextTop, behavior: 'smooth' });
    }
  }, [hovered, overlayRefs]);

  return (
    <div className={styles['pdf-pane']} ref={containerRef}>
      <Document file={pdfFileUrl}>
        {pageNumbers.map((pageNo) => {
          const pageEntry = (data.pages as any)[pageNo];
          if (!pageEntry?.size && (pageEntry.width == null || pageEntry.height == null)) return null;

          const pageWidth = 600;

          const originalWidth  = pageEntry.width  ?? pageEntry?.size?.width;
          const originalHeight = pageEntry.height ?? pageEntry?.size?.height;
          const scale = pageWidth / originalWidth;
          const pageHeight = Math.round(originalHeight * scale);

          const provItems = [
            ...(data.texts ?? []),
            ...(data.tables ?? []),
            ...(data.pictures ?? []),
            ...(Array.isArray(data.furniture) ? data.furniture : data.furniture ? [data.furniture] : []),
            ...(data.key_value_items ?? []),
            ...(data.form_items ?? []),
          ] as { self_ref: string; prov: JSONProv[] }[];

          return (
            <PDFPageRenderer
              key={pageNo}
              page_no={pageNo}
              pageWidth={pageWidth}
              pageHeight={pageHeight}
              provItems={provItems}
              hovered={hovered}
              selected={selected}
              onHover={onHover}
              onPageRender={handlePageRender}
              overlayRefs={overlayRefs}
            />
          );
        })}
      </Document>
    </div>
  );
}
