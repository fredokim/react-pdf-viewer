import type { HighlightedBlock, PDFTableItem } from '@core/types/pdfTypes';

import styles from  "@modules/pdfviewer/json/styles/TableRenderer.module.scss"

interface Props {
  item: PDFTableItem;
  selected: boolean;
  hovered: boolean;
  onClick: (block: HighlightedBlock) => void;
}

export default function TableRenderer({ item, selected,hovered, onClick }: Props) {
  const { table_cells, grid, num_rows, num_cols } = item.data as any;

  const matrix: any[][] =
    grid && grid.length > 0
      ? grid
      : (() => {
          const mat: any[][] = Array.from(
            { length: num_rows },
            () => Array(num_cols).fill(null)
          );
          table_cells.forEach((cell: any) => {
            for (let r = cell.start_row_offset_idx; r < cell.end_row_offset_idx; r++) {
              for (let c = cell.start_col_offset_idx; c < cell.end_col_offset_idx; c++) {
                mat[r][c] = cell;
              }
            }
          });
          return mat;
        })();

  return (
    <div
    className={
    `${styles['json-item']} ${selected ? styles['selected'] : ''} ${hovered ? styles['hovered'] : ''}`
  }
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
      <table className={styles['json-table']}>
        <tbody>
          {matrix.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci}>{cell?.text ?? ''}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
