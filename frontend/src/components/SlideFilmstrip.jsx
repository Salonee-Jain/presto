import { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  List,
  ListItemButton,
  Menu,
  MenuItem,
  ListItemText,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { SLIDE_LAYOUTS, LAYOUT_LABEL_BY_ID } from '../slideLayouts';

export default function SlideFilmstrip({ slides, currentIndex, onSelect, onAddSlide }) {
  const [menuAnchor, setMenuAnchor] = useState(null);
  const menuOpen = Boolean(menuAnchor);
  return (
    <Box
      sx={{
        width: { xs: 100, sm: 128 },
        flexShrink: 0,
        borderRight: 1,
        borderColor: 'divider',
        bgcolor: 'grey.50',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: 0,
      }}
    >
      <Typography
        variant="caption"
        sx={{
          px: 1.5,
          py: 1,
          color: 'text.secondary',
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          fontSize: 10,
        }}
      >
        Slides
      </Typography>
      <List dense disablePadding sx={{ flex: 1, overflow: 'auto', px: 0.5 }}>
        {slides.map((slide, i) => (
          <ListItemButton
            key={slide.id}
            selected={i === currentIndex}
            onClick={() => onSelect(i)}
            sx={{
              flexDirection: 'column',
              alignItems: 'stretch',
              borderRadius: 1,
              mb: 0.75,
              py: 0.75,
              px: 0.5,
              '&.Mui-selected': {
                bgcolor: 'action.selected',
              },
            }}
          >
            <Box
              sx={{
                aspectRatio: '16 / 9',
                width: '100%',
                bgcolor: 'background.paper',
                borderRadius: 0.75,
                border: 2,
                borderColor: i === currentIndex ? 'primary.main' : 'divider',
                boxShadow: i === currentIndex ? '0 0 0 1px rgba(79, 70, 229, 0.35)' : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Box sx={{ textAlign: 'center', width: '100%', px: 0.25 }}>
                <Typography variant="caption" fontWeight={i === currentIndex ? 700 : 500} color="text.secondary" display="block">
                  {i + 1}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: 8,
                    lineHeight: 1.2,
                    color: 'text.disabled',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {LAYOUT_LABEL_BY_ID[slides[i]?.layout] ?? (slides[i]?.elements?.length ? 'Custom' : 'Blank')}
                </Typography>
              </Box>
            </Box>
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ p: 0.75, borderTop: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Button
          fullWidth
          size="small"
          variant="outlined"
          startIcon={<AddIcon />}
          endIcon={<ArrowDropDownIcon sx={{ ml: -0.5 }} />}
          onClick={(e) => setMenuAnchor(e.currentTarget)}
          sx={{ textTransform: 'none', fontWeight: 600 }}
        >
          New slide
        </Button>
        <Menu
          anchorEl={menuAnchor}
          open={menuOpen}
          onClose={() => setMenuAnchor(null)}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          transformOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          slotProps={{ paper: { sx: { maxHeight: 360, minWidth: 220 } } }}
        >
          {SLIDE_LAYOUTS.map((layout) => (
            <MenuItem
              key={layout.id}
              dense
              onClick={() => {
                setMenuAnchor(null);
                onAddSlide(layout.id);
              }}
            >
              <ListItemText primary={layout.label} secondary={layout.description} />
            </MenuItem>
          ))}
        </Menu>
      </Box>
    </Box>
  );
}
