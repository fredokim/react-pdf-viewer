import React, { useMemo, useCallback } from 'react';
import { Page } from 'react-pdf';
import type { HighlightedBlock, JSONProv } from '@core/types/pdfTypes';

import OverlayBlock from '@modules/pdfviewer/pdf/components/OverlayBlock';
import styles from '@modules/pdfviewer/pdf/styles/PDFPageRenderer.module.scss';

interface Props {
  page_no: number;
  pageWidth: number;   // 렌더 폭 (예: 600)
  pageHeight: number;  // 렌더 높이(스케일 반영된 값)
  provItems: { self_ref: string; prov: JSONProv[] }[];

  hovered: HighlightedBlock | null;
  selected: HighlightedBlock | null;
  onHover: (b: HighlightedBlock | null) => void;

  onPageRender: (pageNumber: number) => void;
  overlayRefs: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
}

export default function PDFPageRenderer({
  page_no,
  pageWidth,
  pageHeight,
  provItems,
  hovered,
  selected,
  onHover,
  onPageRender,
  overlayRefs,
}: Props) {
  const layerStyle = useMemo<React.CSSProperties>(
    () => ({ width: pageWidth, height: pageHeight }),
    [pageWidth, pageHeight]
  );

  return (
    <div className={styles['pdf-page']}>
      <Page
        pageNumber={page_no}
        width={pageWidth}
        onRenderSuccess={() => onPageRender(page_no)}
      />

      {/* overlay-layer를 별도 레이어로 유지 (Page 위에 덮음) */}
      <div className={styles['overlay-layer']} style={layerStyle}>
        {provItems.flatMap((item) => {
          if (!item.prov) return [];

          return item.prov
            .filter((p) => p.page_no === page_no)
            .map((p, idx) => {
              const idKey = item.self_ref;
              const baseKey = `${idKey}-${page_no}`;
              const key = `${baseKey}-${idx}`;

              const isSelected =
                selected?.id === idKey && selected.page_no === page_no;
              const isHovered =
                hovered?.id === idKey && hovered.page_no === page_no;

              const { l, t, r, b } = p.bbox;

              // ⚠️ bbox가 이미 렌더 기준(px)이라면 그대로 사용.
              // 원본 좌표계라면 상위(PDFPane)에서 scale 적용 후 내려오게 하거나,
              // 여기서도 scale을 곱해줘야 함. (현재는 렌더 기준이라고 가정)
              const style: React.CSSProperties = {
                left: `${l}px`,
                top: `${pageHeight - t}px`, // PDF 좌표 보정 (상하 반전)
                width: `${r - l}px`,
                height: `${t - b}px`,
              };

              const block: HighlightedBlock = {
                id: idKey,
                page_no,
                x: l,
                y: b,
                width: r - l,
                height: t - b,
              };

              const handleEnter = useCallback(
                () => onHover(block),
                // eslint-disable-next-line react-hooks/exhaustive-deps
                [onHover, block.id, block.page_no, block.x, block.y, block.width, block.height]
              );
              const handleLeave = useCallback(
                () => onHover(null),
                [onHover]
              );

              return (
                <OverlayBlock
                  key={key}
                  ref={(el) => {
                    if (el && !overlayRefs.current[baseKey]) {
                      overlayRefs.current[baseKey] = el; // 첫 엘리먼트만 저장(충돌 회피)
                    }
                  }}
                  style={style}
                  isSelected={!!isSelected}
                  isHovered={!!isHovered}
                  onHoverEnter={handleEnter}
                  onHoverLeave={handleLeave}
                  data-debug-id={key}
                />
              );
            });
        })}
      </div>
    </div>
  );
}
