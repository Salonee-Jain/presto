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
      border="1px solid grey"
      onDoubleClick={() => onEdit(element)}
      onContextMenu={(e) => {
        e.preventDefault();
        onDelete(element.id);
      }}
      sx={{ zIndex: element.layer, overflow: 'hidden' }}
    >
      {element.type === 'text' && (
        <Box
          color={element.color}
          fontSize={`${element.fontSize}em`}
          sx={{ whiteSpace: 'pre-wrap' }}
        >
          {element.text}
        </Box>
      )}
      {element.type === 'image' && (
        <img src={element.url} alt={element.alt} style={{ width: '100%', height: '100%' }} />
      )}
      {element.type === 'video' && (
        <iframe
          src={`https://www.youtube.com/embed/${element.url}?autoplay=${element.autoplay ? 1 : 0}`}
          width="100%"
          height="100%"
          allow="autoplay"
        ></iframe>
      )}
      {element.type === 'code' && (
        <pre style={{ fontSize: `${element.fontSize}em`, whiteSpace: 'pre-wrap' }}>
          <code>{element.code}</code>
        </pre>
      )}
    </Box>
  );
};

export default SlideElement;
