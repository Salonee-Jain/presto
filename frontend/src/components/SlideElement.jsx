// components/SlideElement.js
import React from 'react';
import { Box } from '@mui/material';

const SlideElement = ({ element, onEdit, onDelete }) => {
  return (
    <Box
      position="absolute"
      width={`${element.width}%`}
      height={`${element.height}%`}
      top={`${element.y}%`}
      left={`${element.x}%`}
      bgcolor="rgba(0, 0, 255, 0.3)"
      onDoubleClick={() => onEdit(element)}
      onContextMenu={(e) => {
        e.preventDefault();
        onDelete(element.id);
      }}
      sx={{ zIndex: element.layer }}
    />
  );
};

export default SlideElement;
