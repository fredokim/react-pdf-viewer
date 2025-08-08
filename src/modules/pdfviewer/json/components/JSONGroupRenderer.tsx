import type { HighlightedBlock, JSONProv, PDFData } from '@core/types/pdfTypes';
import JSONItemRenderer from '@modules/pdfviewer/json/components/JSONItemRenderer';

interface Props {
  childRef: { $ref: string };
  data: PDFData;
  selected: HighlightedBlock | null;
  hovered: HighlightedBlock | null;
  onClick: (block: HighlightedBlock) => void;
}

export default function JSONGroupRenderer({ childRef, data, selected, hovered, onClick }: Props) {
  const ref = childRef.$ref.replace(/^#\//, '');
  const [collection, idxStr] = ref.split('/');
  const idx = parseInt(idxStr, 10);

  if (collection === 'groups') {
    const group = data.groups[idx];
    if (!group || !group.children) return null;

    return (
      <>
        {group.children.map((gr, i) => (
          <JSONGroupRenderer
            key={`${gr.$ref}-${i}`}
            childRef={gr}
            data={data}
            selected={selected}
            hovered={hovered}
            onClick={onClick}
          />
        ))}
      </>
    );
  }

    if (collection === 'pictures' && idx === 0) return null;

  const arr = (data as any)[collection] as any[];
  const item = arr?.[idx];
  if (!item) return null;

  const id = item.self_ref;
  const p = item.prov?.[0] as JSONProv;
  if (!p) return null;

  const block: HighlightedBlock = {
    id,
    page_no: p.page_no,
    x: p.bbox.l,
    y: p.bbox.b,
    width: p.bbox.r - p.bbox.l,
    height: p.bbox.t - p.bbox.b,
  };

  return (
    <JSONItemRenderer
      key={id}
      item={item}
      selected={ !!selected && selected?.id === id && selected.page_no === block.page_no}
      hovered={ !!hovered &&hovered?.id === id && hovered.page_no === block.page_no}
      onClick={onClick}
    />
  );
}
