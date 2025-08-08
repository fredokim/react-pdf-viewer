export interface JSONProv {
  page_no: number;
  bbox: { l: number; t: number; r: number; b: number; coord_origin: string };
  charspan: number[];
}

export interface PageImage {
  mimetype: string;
  dpi: number;
  size: { width: number; height: number };
  uri: string;
}



export interface PDFPageEntry {
  page_no: number;
  width: number;
  height: number;
  
}

export interface HighlightedBlock {
  id: string;
  page_no: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PDFProvItem {
  self_ref: string;
  prov: JSONProv[];
  label:string;
  text?:string;
  parent?: { $ref: string };
  children?: { $ref: string }[];
  content_layer?: string;
}


export interface PageImage {
  mimetype: string;
  dpi: number;
  size: { width: number; height: number };
  uri: string;
}



export interface PDFPictureItem extends PDFProvItem {
  captions: any[];
  references: any[];
  footnotes: any[];
  image: PageImage;
}
export interface PDFFurnitureItem extends PDFProvItem {}
export interface PDFKeyValueItem extends PDFProvItem {}
export interface PDFFormItem extends PDFProvItem {}

export interface PDFTextItem extends PDFProvItem {
  text: string;
}


export interface PDFGroupItem extends PDFProvItem {}
export interface PDFOrigin {}
export interface PDFBody {
  self_ref:string;
  children:Bodychildren[];
  content_layer:string;
  name:string;
  label:string
}

export interface Bodychildren {
  $ref:string;
}


// PDFData 내 각 테이블 항목
export interface PDFTableItem  extends PDFProvItem {
  captions: unknown[];    // 필요에 따라 캡션 타입 정의 가능
  references: unknown[];
  footnotes: unknown[];
  data: TableData;
}


// 3) 나머지 아이템들은 모두 PDFProvItem 을 상속
export interface TableCell {
  bbox: { l: number; t: number; r: number; b: number; coord_origin: string };
  row_span: number;
  col_span: number;
  start_row_offset_idx: number;
  end_row_offset_idx: number;
  start_col_offset_idx: number;
  end_col_offset_idx: number;
  text: string;
  column_header: boolean;
  row_header: boolean;
  row_section: boolean;
}

// 테이블 전체 데이터
export interface TableData {
  table_cells: TableCell[];
  num_rows: number;
  num_cols: number;
  grid: TableCell[][];
}


export interface PDFData {
  schema_name: string;
  version: string;
  name: string;
  pages: Record<number, PDFPageEntry>;
  texts: PDFTextItem[];
  tables: PDFTableItem[];
  pictures: PDFPictureItem[];
  furniture: PDFFurnitureItem;
  key_value_items: PDFKeyValueItem[];
  form_items: PDFFormItem[];
  groups: PDFGroupItem[];
  origin: PDFOrigin;
  body: PDFBody;
  overlays?: HighlightedBlock[];
}


export interface PDFPage {
  pageNumber: number;
  width: number;
  height: number;
  overlays: HighlightedBlock[];
}
