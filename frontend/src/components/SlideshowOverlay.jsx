import { useEffect, useState, useCallback } from 'react';
import { Box, IconButton, Toolbar, Typography, Tooltip } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SlideElementContent from './SlideElementContent';

export default function SlideshowOverlay({
  open,
  onClose,
  slides,
  title,
  initialIndex,
  showNotes,
}) {
  const [idx, setIdx] = useState(initialIndex);

  useEffect(() => {
    if (open) setIdx(initialIndex);
  }, [open, initialIndex]);

  const goNext = useCallback(() => {
    setIdx((i) => Math.min(i + 1, Math.max(0, slides.length - 1)));
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setIdx((i) => Math.max(i - 1, 0));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (
        e.key === 'ArrowRight' ||
        e.key === 'ArrowDown' ||
        e.key === ' ' ||
        e.key === 'PageDown'
      ) {
        e.preventDefault();
        goNext();
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, goNext, goPrev]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open || !slides.length) return null;

  const slide = slides[idx];
  const elements = slide?.elements || [];
  const notes = slide?.notes ?? '';

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: (theme) => theme.zIndex.modal + 10,
        bgcolor: '#0b0d10',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Toolbar
        variant="dense"
        sx={{
          bgcolor: 'rgba(0,0,0,0.5)',
          color: 'common.white',
          minHeight: 48,
          gap: 1,
          flexShrink: 0,
        }}
      >
        <Typography variant="subtitle2" sx={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }} noWrap>
          {title}
        </Typography>
        <Typography variant="caption" sx={{ opacity: 0.85 }}>
          {idx + 1} / {slides.length}
        </Typography>
        <Tooltip title="Exit (Esc)">
          <IconButton size="small" onClick={onClose} sx={{ color: 'common.white' }} aria-label="exit slideshow">
            <CloseIcon />
          </IconButton>
        </Tooltip>
      </Toolbar>

      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 1, sm: 2 },
          pb: showNotes && notes ? 0 : { xs: 1, sm: 2 },
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: 960,
            aspectRatio: '16 / 9',
            position: 'relative',
            bgcolor: '#ffffff',
            borderRadius: 1,
            boxShadow: '0 8px 40px rgba(0,0,0,0.45)',
            overflow: 'hidden',
          }}
        >
          {elements.map((el) => (
            <Box
              key={el.id}
              sx={{
                position: 'absolute',
                top: el.position.y,
                left: el.position.x,
                width: el.size?.width || 'auto',
                height: el.size?.height || 'auto',
                userSelect: 'none',
              }}
            >
              <SlideElementContent el={el} />
            </Box>
          ))}
        </Box>
      </Box>

      {showNotes && notes ? (
        <Box
          sx={{
            flexShrink: 0,
            maxHeight: '28vh',
            overflow: 'auto',
            px: 2,
            py: 1.5,
            bgcolor: 'rgba(0,0,0,0.75)',
            color: 'grey.100',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Typography variant="caption" sx={{ opacity: 0.7, display: 'block', mb: 0.5 }}>
            Speaker notes
          </Typography>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
            {notes}
          </Typography>
        </Box>
      ) : null}

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          py: 1,
          flexShrink: 0,
          bgcolor: 'rgba(0,0,0,0.5)',
        }}
      >
        <Tooltip title="Previous (← or ↑)">
          <span>
            <IconButton
              size="small"
              onClick={goPrev}
              disabled={idx === 0}
              sx={{ color: 'common.white' }}
              aria-label="previous slide"
            >
              <ChevronLeftIcon />
            </IconButton>
          </span>
        </Tooltip>
        <Tooltip title="Next (→ ↓ Space)">
          <span>
            <IconButton
              size="small"
              onClick={goNext}
              disabled={idx >= slides.length - 1}
              sx={{ color: 'common.white' }}
              aria-label="next slide"
            >
              <ChevronRightIcon />
            </IconButton>
          </span>
        </Tooltip>
      </Box>
    </Box>
  );
}
