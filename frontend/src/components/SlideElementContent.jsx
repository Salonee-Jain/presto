import { Box } from '@mui/material';
import YouTube from 'react-youtube';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export function extractYouTubeVideoId(url) {
  const match = url.match(
    /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i
  );
  return match ? match[1] : null;
}

/**
 * Renders the inner content of one slide element (text, image, video, code).
 * Used in the editor canvas and in slideshow / read-only views.
 */
export default function SlideElementContent({ el, youtubePlayerVars }) {
  const playerVars = {
    autoplay: el.autoplay ? 1 : 0,
    ...youtubePlayerVars,
  };

  if (el.type === 'text') {
    return (
      <Box component="div" sx={{ fontSize: el.fontSize, color: el.color }}>
        {el.text}
      </Box>
    );
  }

  if (el.type === 'image') {
    return (
      <Box
        component="img"
        src={el.src}
        alt={el.alt || ''}
        sx={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
      />
    );
  }

  if (el.type === 'video') {
    const videoId = extractYouTubeVideoId(el.url);
    if (!videoId) {
      return (
        <Box sx={{ p: 1, fontSize: 12, color: 'text.secondary' }}>Invalid video URL</Box>
      );
    }
    return (
      <YouTube
        videoId={videoId}
        opts={{
          width: '100%',
          height: '100%',
          playerVars,
        }}
      />
    );
  }

  if (el.type === 'code') {
    return (
      <SyntaxHighlighter
        language={el.language}
        style={vscDarkPlus}
        customStyle={{
          fontSize: el.fontSize,
          margin: 0,
          width: '100%',
          height: '100%',
          overflow: 'auto',
        }}
      >
        {el.code}
      </SyntaxHighlighter>
    );
  }

  return null;
}
