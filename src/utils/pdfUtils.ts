
import { HighlightedBlock, JSONProv, PDFData } from '@core/types/pdfTypes';

export function getOverlaysFromPDFData(data: PDFData): HighlightedBlock[] {
  const collections = ['texts', 'pictures', 'tables', 'forms', 'key_values', 'furnitures'];

  const blocks: HighlightedBlock[] = [];

  for (const key of collections) {
    const items = (data as any)[key];
    if (!Array.isArray(items)) continue;

    for (const item of items) {
      const prov = item.prov?.[0] as JSONProv;
      if (!prov) continue;

      blocks.push({
        id: item.self_ref,
        page_no: prov.page_no,
        x: prov.bbox.l,
        y: prov.bbox.b,
        width: prov.bbox.r - prov.bbox.l,
        height: prov.bbox.t - prov.bbox.b,
      });
    }
  }

  return blocks;
}
