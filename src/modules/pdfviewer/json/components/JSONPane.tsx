
import React, { useEffect, useRef } from 'react';
import type { PDFData, HighlightedBlock } from '@core/types/pdfTypes';
import JSONGroupRenderer from '@modules/pdfviewer/json/components/JSONGroupRenderer';
import '@modules/pdfviewer/json/styles/JSONPane.scss';

interface Props {
  data: PDFData;
  hovered: HighlightedBlock | null;
  selected: HighlightedBlock | null;
  onClick: (block: HighlightedBlock) => void;
}

export default function JSONPane({ data, hovered, selected, onClick }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = hovered?.id;
    if (id && containerRef.current) {
      const el = containerRef.current.querySelector<HTMLElement>(`[data-id="${id}"]`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [hovered]);

  return (
    <div className="json-pane" ref={containerRef}>
      {data.body?.children?.map((child, index) => (
        <JSONGroupRenderer
          key={index}
          childRef={child}
          data={data}
          selected={selected}
          hovered={hovered}
          onClick={onClick}
        />
      ))}
    </div>
  );
}
