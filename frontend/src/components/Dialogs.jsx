import { useEffect, useState } from 'react';
import {
  Typography,
  Box,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tabs,
  Tab,
  FormControlLabel,
  Switch,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

function DialogTitleBar({ children, onClose }) {
  return (
    <DialogTitle
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 1,
        pr: 1,
        pb: 1,
      }}
    >
      <Box sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
      <IconButton aria-label="close" onClick={onClose} size="small" sx={{ mt: -0.5 }}>
        <CloseIcon />
      </IconButton>
    </DialogTitle>
  );
}

export const TextDialog = ({ isOpen, onClose, textData, setTextData, onSave, currentElement }) => {
  const title = currentElement ? 'Format text' : 'Insert text box';
  const subtitle = 'Text appears on the slide. Drag the box to move it; use the corner handle to resize.';

  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth scroll="paper">
      <DialogTitleBar onClose={onClose}>
        <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {subtitle}
        </Typography>
      </DialogTitleBar>
      <DialogContent dividers sx={{ pt: 2 }}>
        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            fullWidth
            label="Text"
            variant="outlined"
            value={textData.text}
            onChange={(e) => setTextData({ ...textData, text: e.target.value })}
            multiline
            rows={3}
            autoFocus
          />
          <TextField
            fullWidth
            label="Font size"
            variant="outlined"
            value={textData.fontSize}
            onChange={(e) => setTextData({ ...textData, fontSize: e.target.value })}
            placeholder="e.g. 1em, 16px, 24px"
            helperText="Use any CSS size (em, px, rem)."
          />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" sx={{ minWidth: 72 }}>
              Color
            </Typography>
            <Box
              component="input"
              type="color"
              value={textData.color}
              onChange={(e) => setTextData({ ...textData, color: e.target.value })}
              sx={{
                width: '100%',
                height: 40,
                p: 0,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                cursor: 'pointer',
              }}
            />
          </Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Button variant="text" color="inherit" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={onSave}>
          {currentElement ? 'Apply' : 'Insert'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export const ImageDialog = ({
  isOpen,
  onClose,
  imageData,
  setImageData,
  onSave,
  currentElement,
  handleFileUpload,
}) => {
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (isOpen) setTab(0);
  }, [isOpen]);

  const title = currentElement ? 'Format picture' : 'Insert picture';
  const subtitle = 'Choose an image from your device or paste a link. You can crop by resizing on the slide.';

  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth scroll="paper">
      <DialogTitleBar onClose={onClose}>
        <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {subtitle}
        </Typography>
      </DialogTitleBar>
      <DialogContent dividers sx={{ pt: 0 }}>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}
        >
          <Tab label="Upload" sx={{ textTransform: 'none', fontWeight: 600 }} />
          <Tab label="By URL" sx={{ textTransform: 'none', fontWeight: 600 }} />
        </Tabs>

        {tab === 0 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Select a file from your computer. PNG, JPG, GIF, and WebP are supported.
            </Typography>
            <Button variant="outlined" component="label" sx={{ py: 1.5, alignSelf: 'flex-start' }}>
              Choose file
              <input type="file" hidden accept="image/*" onChange={handleFileUpload} />
            </Button>
            {imageData?.src && (
              <Typography variant="caption" color="success.main">
                Image loaded — add alt text below, then insert.
              </Typography>
            )}
          </Box>
        )}

        {tab === 1 && (
          <TextField
            fullWidth
            label="Image URL"
            variant="outlined"
            value={imageData.src}
            onChange={(e) => setImageData({ ...imageData, src: e.target.value })}
            placeholder="https://…"
            helperText="Paste a direct link to an image file."
          />
        )}

        <TextField
          fullWidth
          label="Alt text"
          variant="outlined"
          value={imageData.alt}
          onChange={(e) => setImageData({ ...imageData, alt: e.target.value })}
          sx={{ mt: 2 }}
          helperText="Describes the image for accessibility."
        />
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Button variant="text" color="inherit" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={onSave}>
          {currentElement ? 'Apply' : 'Insert'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export const VideoDialog = ({ isOpen, onClose, videoData, setVideoData, onSave, currentElement }) => {
  const title = currentElement ? 'Format video' : 'Insert video';
  const subtitle = 'Embed a YouTube video. Paste the video or watch page URL.';

  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth scroll="paper">
      <DialogTitleBar onClose={onClose}>
        <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {subtitle}
        </Typography>
      </DialogTitleBar>
      <DialogContent dividers sx={{ pt: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            fullWidth
            label="YouTube URL"
            variant="outlined"
            value={videoData.url}
            onChange={(e) => setVideoData({ ...videoData, url: e.target.value })}
            placeholder="https://www.youtube.com/watch?v=…"
            autoFocus
          />
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(videoData.autoplay)}
                onChange={(e) => setVideoData({ ...videoData, autoplay: e.target.checked })}
              />
            }
            label="Try to start playback when the slide appears"
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Button variant="text" color="inherit" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={onSave}>
          {currentElement ? 'Apply' : 'Insert'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export const CodeDialog = ({ isOpen, onClose, codeData, setCodeData, onSave, currentElement }) => {
  const title = currentElement ? 'Format code' : 'Insert code';
  const subtitle = 'Add a syntax-highlighted code block. Resize the frame on the slide like any other object.';

  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth scroll="paper">
      <DialogTitleBar onClose={onClose}>
        <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {subtitle}
        </Typography>
      </DialogTitleBar>
      <DialogContent dividers sx={{ pt: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            fullWidth
            label="Code"
            variant="outlined"
            value={codeData.code}
            onChange={(e) => setCodeData({ ...codeData, code: e.target.value })}
            multiline
            rows={8}
            autoFocus
            sx={{ '& textarea': { fontFamily: 'ui-monospace, monospace', fontSize: 13 } }}
          />
          <FormControl fullWidth>
            <InputLabel id="code-language-label">Language</InputLabel>
            <Select
              labelId="code-language-label"
              value={codeData.language}
              label="Language"
              onChange={(e) => setCodeData({ ...codeData, language: e.target.value })}
            >
              <MenuItem value="javascript">JavaScript</MenuItem>
              <MenuItem value="python">Python</MenuItem>
              <MenuItem value="java">Java</MenuItem>
              <MenuItem value="tsx">TSX</MenuItem>
              <MenuItem value="bash">Bash</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Font size"
            variant="outlined"
            value={codeData.fontSize}
            onChange={(e) => setCodeData({ ...codeData, fontSize: e.target.value })}
            placeholder="e.g. 0.85em, 13px"
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Button variant="text" color="inherit" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={onSave}>
          {currentElement ? 'Apply' : 'Insert'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
