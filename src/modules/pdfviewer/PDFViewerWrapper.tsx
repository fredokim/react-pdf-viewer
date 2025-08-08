
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { HighlightedBlock, PDFData } from '@core/types/pdfTypes';

import './PDFViewerWrapper.scss';

import { getOverlaysFromPDFData } from '@/utils/pdfUtils';

import JSONPane from '@modules/pdfviewer/json/components/JSONPane';
import PDFPane from '@modules/pdfviewer//pdf/components/PDFPane';


interface Props {
  pdfFileUrl: string;
  initialDataUrl: string;
}

export default function PDFViewerWrapper({
  pdfFileUrl,
  initialDataUrl,
}: Props) {

const [pdfData, setPdfData] = useState<PDFData | null>(null);
  const [hovered, setHovered] = useState<HighlightedBlock | null>(null);
  const [selected, setSelected] = useState<HighlightedBlock | null>(null);

  // load JSON once
  useEffect(() => {
    fetch(initialDataUrl)
      .then((res) => res.json())
      .then((json: PDFData) => setPdfData(json))
      .catch((err) => {
        console.error('PDF JSON load failed', err);
      });
  }, [initialDataUrl]);

  const handleHover = useCallback((block: HighlightedBlock | null) => {
    setHovered(block);
  }, []);

  const handleClick = useCallback((block: HighlightedBlock) => {
    setSelected(block);
  }, []);

 const overlays = useMemo(() => {
    return pdfData ? getOverlaysFromPDFData(pdfData) : [];
  }, [pdfData]);

  if (!pdfData) return <div>Loading...</div>;



  return (
    <div className="pdf-viewer-wrapper">
      <div className="pane-left w-1/2 ">
         <PDFPane
          pdfFileUrl={pdfFileUrl}
          data={{ ...pdfData, overlays }}
          hovered={hovered}
          selected={selected}
          onHover={handleHover}
          
        />
      </div>
      <div   className="json-scroll-wrapper w-1/2" >
        <div className="pane-right">

          <JSONPane
            data={pdfData}
            hovered={hovered}
            selected={selected}
            onClick={handleClick}
            />
        </div>
      </div>

    </div>
  );
}
