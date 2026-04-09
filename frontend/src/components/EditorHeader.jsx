import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Button,
  Popover,
  FormControlLabel,
  Switch,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import TitleIcon from '@mui/icons-material/Title';
import ImageIcon from '@mui/icons-material/Image';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import TuneIcon from '@mui/icons-material/Tune';
import { useState } from 'react';

export default function EditorHeader({
  title,
  onBack,
  onEditTitle,
  onEditThumbnail,
  onDeletePresentation,
  onPresentFromCurrent,
  onPresentFromBeginning,
  showSpeakerNotes,
  onShowSpeakerNotesChange,
}) {
  const [anchor, setAnchor] = useState(null);
  const [slideshowOptsAnchor, setSlideshowOptsAnchor] = useState(null);
  const open = Boolean(anchor);

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        color: 'text.primary',
      }}
    >
      <Toolbar variant="dense" sx={{ minHeight: 48, gap: 1 }}>
        <Tooltip title="Back to presentations">
          <IconButton edge="start" onClick={onBack} aria-label="back to dashboard" size="small">
            <ArrowBackIcon />
          </IconButton>
        </Tooltip>
        <Typography
          variant="subtitle1"
          component="button"
          onClick={onEditTitle}
          sx={{
            fontWeight: 600,
            maxWidth: { xs: 160, sm: 360 },
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            textAlign: 'left',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            color: 'text.primary',
            '&:hover': { color: 'primary.main' },
          }}
        >
          {title}
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        {onPresentFromCurrent && (
          <>
            <Button
              variant="contained"
              size="small"
              startIcon={<SlideshowIcon />}
              onClick={onPresentFromCurrent}
              sx={{ textTransform: 'none', flexShrink: 0 }}
            >
              Present
            </Button>
            {onPresentFromBeginning && onShowSpeakerNotesChange && (
              <Tooltip title="Slideshow options">
                <IconButton
                  size="small"
                  onClick={(e) => setSlideshowOptsAnchor(e.currentTarget)}
                  aria-label="slideshow options"
                >
                  <TuneIcon />
                </IconButton>
              </Tooltip>
            )}
            <Popover
              open={Boolean(slideshowOptsAnchor)}
              anchorEl={slideshowOptsAnchor}
              onClose={() => setSlideshowOptsAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              slotProps={{ paper: { sx: { p: 2, minWidth: 280, maxWidth: 360 } } }}
            >
              <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                Slideshow
              </Typography>
              <Button
                fullWidth
                variant="outlined"
                size="small"
                startIcon={<SlideshowIcon />}
                onClick={() => {
                  setSlideshowOptsAnchor(null);
                  onPresentFromBeginning();
                }}
                sx={{ textTransform: 'none', mb: 2 }}
              >
                Present from beginning
              </Button>
              <FormControlLabel
                control={
                  <Switch
                    checked={Boolean(showSpeakerNotes)}
                    onChange={(e) => onShowSpeakerNotesChange(e.target.checked)}
                    size="small"
                  />
                }
                label="Show speaker notes"
              />
            </Popover>
          </>
        )}
        <Tooltip title="More">
          <IconButton onClick={(e) => setAnchor(e.currentTarget)} size="small" aria-label="more options">
            <MoreVertIcon />
          </IconButton>
        </Tooltip>
        <Menu anchorEl={anchor} open={open} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
          <MenuItem
            onClick={() => {
              setAnchor(null);
              onEditTitle();
            }}
          >
            <ListItemIcon>
              <TitleIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Rename presentation</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              setAnchor(null);
              onEditThumbnail();
            }}
          >
            <ListItemIcon>
              <ImageIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Change thumbnail</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              setAnchor(null);
              onDeletePresentation();
            }}
            sx={{ color: 'error.main' }}
          >
            <ListItemIcon>
              <DeleteForeverIcon fontSize="small" color="error" />
            </ListItemIcon>
            <ListItemText>Delete presentation</ListItemText>
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
