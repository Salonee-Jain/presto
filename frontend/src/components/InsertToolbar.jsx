import { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Tooltip,
  Divider,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import TitleIcon from '@mui/icons-material/Title';
import ImageIcon from '@mui/icons-material/Image';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import LinkIcon from '@mui/icons-material/Link';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import CodeIcon from '@mui/icons-material/Code';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

function RibbonGroup({ label, children }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        px: 1.25,
        minWidth: 'fit-content',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 0.25,
          flex: 1,
          py: 0.5,
        }}
      >
        {children}
      </Box>
      <Typography
        variant="caption"
        sx={{
          fontSize: 10,
          fontWeight: 600,
          color: 'text.secondary',
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
          lineHeight: 1,
          mt: 0.25,
          pb: 0.35,
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}

function RibbonButton({ icon: Icon, label, onClick, disabled }) {
  return (
    <Tooltip title={label} placement="bottom" enterDelay={400}>
      <span>
        <Button
          variant="text"
          disabled={disabled}
          onClick={onClick}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0.4,
            minWidth: 56,
            maxWidth: 78,
            py: 0.85,
            px: 0.75,
            borderRadius: 1,
            color: 'text.primary',
            '&:hover': { bgcolor: 'action.hover' },
            '&:disabled': { opacity: 0.45 },
          }}
        >
          <Icon sx={{ fontSize: 26 }} />
          <Typography
            component="span"
            sx={{
              fontSize: 10,
              fontWeight: 500,
              textAlign: 'center',
              lineHeight: 1.15,
              textTransform: 'none',
            }}
          >
            {label}
          </Typography>
        </Button>
      </span>
    </Tooltip>
  );
}

export default function InsertToolbar({
  onAddText,
  onAddImage,
  onImportImage,
  onAddVideo,
  onAddCode,
  onDeleteSlide,
  canDeleteSlide,
}) {
  const [pictureAnchor, setPictureAnchor] = useState(null);
  const pictureMenuOpen = Boolean(pictureAnchor);

  return (
    <Box
      sx={{
        bgcolor: 'grey.100',
        borderBottom: 1,
        borderColor: 'divider',
        flexShrink: 0,
      }}
    >
      {/* Office-style tab strip: only Insert is active (like Slides/PowerPoint focus) */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 0,
          px: 0.5,
          pt: 0.5,
          bgcolor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Box
          sx={{
            px: 1.75,
            py: 0.75,
            borderTopLeftRadius: 1,
            borderTopRightRadius: 1,
            bgcolor: 'grey.100',
            border: 1,
            borderBottom: 0,
            borderColor: 'divider',
            mb: '-1px',
            zIndex: 1,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              fontWeight: 700,
              fontSize: 13,
              color: 'primary.main',
              letterSpacing: '0.02em',
            }}
          >
            Insert
          </Typography>
        </Box>
        <Typography
          variant="body2"
          sx={{
            px: 1.5,
            py: 0.65,
            fontSize: 13,
            color: 'text.disabled',
            userSelect: 'none',
          }}
        >
          Home
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'stretch',
          flexWrap: 'wrap',
          gap: 0,
          px: 1,
          py: 0.25,
          bgcolor: 'grey.100',
        }}
      >
        <RibbonGroup label="Text">
          <RibbonButton icon={TitleIcon} label="Text box" onClick={onAddText} />
        </RibbonGroup>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.75, my: 0.75, borderColor: 'divider' }} />

        <RibbonGroup label="Pictures">
          <Tooltip title="Insert picture" placement="bottom" enterDelay={400}>
            <span>
              <Button
                variant="text"
                onClick={(e) => setPictureAnchor(e.currentTarget)}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 0.35,
                  minWidth: 58,
                  maxWidth: 76,
                  py: 0.85,
                  px: 0.5,
                  borderRadius: 1,
                  color: 'text.primary',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                  <ImageIcon sx={{ fontSize: 26 }} />
                  <ArrowDropDownIcon sx={{ fontSize: 18, color: 'text.secondary', ml: -0.25 }} />
                </Box>
                <Typography
                  component="span"
                  sx={{
                    fontSize: 10,
                    fontWeight: 500,
                    textAlign: 'center',
                    lineHeight: 1.15,
                    textTransform: 'none',
                  }}
                >
                  Picture
                </Typography>
              </Button>
            </span>
          </Tooltip>
          <Menu
            anchorEl={pictureAnchor}
            open={pictureMenuOpen}
            onClose={() => setPictureAnchor(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            slotProps={{ paper: { sx: { minWidth: 260, mt: 0.5 } } }}
          >
            <MenuItem
              onClick={() => {
                setPictureAnchor(null);
                onImportImage();
              }}
            >
              <ListItemIcon>
                <UploadFileIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="This device…" secondary="Upload from your computer" />
            </MenuItem>
            <MenuItem
              onClick={() => {
                setPictureAnchor(null);
                onAddImage();
              }}
            >
              <ListItemIcon>
                <LinkIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="By URL" secondary="Link to an image on the web" />
            </MenuItem>
          </Menu>
        </RibbonGroup>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.75, my: 0.75, borderColor: 'divider' }} />

        <RibbonGroup label="Media">
          <RibbonButton icon={VideoLibraryIcon} label="Video" onClick={onAddVideo} />
        </RibbonGroup>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.75, my: 0.75, borderColor: 'divider' }} />

        <RibbonGroup label="Advanced">
          <RibbonButton icon={CodeIcon} label="Code" onClick={onAddCode} />
        </RibbonGroup>

        <Divider orientation="vertical" flexItem sx={{ mx: 0.75, my: 0.75, borderColor: 'divider' }} />

        <RibbonGroup label="Slides">
          <RibbonButton
            icon={DeleteOutlineIcon}
            label="Delete"
            onClick={onDeleteSlide}
            disabled={!canDeleteSlide}
          />
        </RibbonGroup>
      </Box>
    </Box>
  );
}
