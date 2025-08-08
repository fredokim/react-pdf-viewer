import React from 'react'

import PDFViewerWrapper from '@/modules/pdfviewer/PDFViewerWrapper';

const App = () => {
  return <PDFViewerWrapper
   pdfFileUrl="report.pdf"          // public 폴더에 넣은 PDF 파일 경로
      initialDataUrl="report.json" 
  />;
};



export default App;