import React, { forwardRef, memo } from 'react';
import clsx from 'clsx';
import styles from '@modules/pdfviewer/pdf/styles/OverlayBlock.module.scss';

interface Props {
  style: React.CSSProperties; // px 기반 좌표/크기 (상위에서 계산)
  isSelected: boolean;
  isHovered: boolean;
  onHoverEnter: React.MouseEventHandler<HTMLDivElement>;
  onHoverLeave: React.MouseEventHandler<HTMLDivElement>;
  ['data-debug-id']?: string; // 선택 디버그
}

const OverlayBlock = forwardRef<HTMLDivElement, Props>(function OverlayBlock(
  { style, isSelected, isHovered, onHoverEnter, onHoverLeave, ...rest },
  ref
) {
  const className = clsx(
    styles['overlay-block'],
    isHovered && styles['overlay-block--hovered'],
    isSelected && styles['overlay-block--selected'],
  );

  return (
    <div
      ref={ref}
      className={className}
      style={style}
      onMouseEnter={onHoverEnter}
      onMouseLeave={onHoverLeave}
      {...rest}
    />
  );
});

OverlayBlock.displayName = 'OverlayBlock';

export default memo(OverlayBlock, (a, b) => (
  a.isHovered === b.isHovered &&
  a.isSelected === b.isSelected &&
  a.style.left === b.style.left &&
  a.style.top === b.style.top &&
  a.style.width === b.style.width &&
  a.style.height === b.style.height
));
