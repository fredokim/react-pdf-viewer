
import type {
  PDFTextItem,
  PDFPictureItem,
  PDFTableItem,
  HighlightedBlock,
} from '@core/types/pdfTypes';

import JSONItem from '@modules/pdfviewer/json/components/JSONItem';
import TableRenderer from '@modules/pdfviewer/json/components/TableRenderer';

interface Props {
  item: PDFTextItem | PDFPictureItem | PDFTableItem;
  hovered: boolean;
  selected: boolean;
  onClick: (block: HighlightedBlock) => void;
}

export default function JSONItemRenderer(props: Props) {
  const { item } = props;

  if (item.label === 'table') {
    return (
      <TableRenderer
        item={item as PDFTableItem}
         hovered={props.hovered}
      selected={props.selected}
        onClick={props.onClick}
      />
    );
  }

  return (
    <JSONItem
      item={item as PDFTextItem | PDFPictureItem}
      hovered={props.hovered}
      selected={props.selected}
      onClick={props.onClick}
    />
  );
}
