import type { HighlightedBlock, PDFPictureItem, PDFTextItem } from '@core/types/pdfTypes';
import styles from '@modules/pdfviewer/json/styles/JSONItem.module.scss';

interface Props {
  item: PDFTextItem | PDFPictureItem;
  selected: boolean;
  hovered: boolean;
  onClick: (block: HighlightedBlock) => void;
}

export default function JSONItem({
  item,
  selected,
  hovered,
  onClick,
}: Props) {
  const renderContent = () => {
    switch (item.label) {
      case 'text':
        return <div className={styles['json-text']}>{item.text}</div>;

      case 'section_header':
        return <h3 className={styles['json-section-header']}>{item.text}</h3>;

      case 'list_item':
        return (
          <div className={styles['json-list-item']}>
            • {item.text?.replace(/^[•\-]\s*/, '')}
          </div>
        );

      case 'picture':
        if ('image' in item && item.image?.uri) {
          return (
            <img className={styles['json-picture']} src={item.image.uri} alt="" />
          );
        }
        return null;

      default:
        return null;
    }
  };

  const itemClassNames = [
    styles['json-item'],
    selected ? styles['selected'] : '',
    hovered ? styles['hovered'] : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={itemClassNames}
      data-id={item.self_ref}
      onClick={() => {
        const prov = item.prov?.[0];
        if (!prov) return;
        onClick({
          id: item.self_ref,
          page_no: prov.page_no,
          x: prov.bbox.l,
          y: prov.bbox.b,
          width: prov.bbox.r - prov.bbox.l,
          height: prov.bbox.t - prov.bbox.b,
        });
      }}
    >
      {renderContent()}
    </div>
  );
}
