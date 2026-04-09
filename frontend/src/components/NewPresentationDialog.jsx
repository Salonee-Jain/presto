import React from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, Button, Box, Typography } from '@mui/material';

const NewPresentationDialog = ({
  open,
  onClose,
  onCreate,
  name,
  setName,
  description,
  setDescription,
  // thumbnail,
  setThumbnail,
}) => {
  const [error, setError] = React.useState('');
  const [thumbnailError, setThumbnailError] = React.useState('');

  const handleNameChange = (e) => {
    const newValue = e.target.value;
    if (newValue.length > 50) {
      setError('Title should not be more than 50 characters');
    } else {
      setError('');
      setName(newValue);
    }
  };

  const handleThumbnailUpload = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setThumbnail(reader.result); // Store the base64 URL or file URL
          setThumbnailError('');
        };
        reader.readAsDataURL(file);
      } else {
        setThumbnailError('Please upload a valid image file');
        setThumbnail('');
      }
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Create New Presentation</DialogTitle>
      <DialogContent>
        <TextField
          label="Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={handleNameChange}
          error={!!error}
          helperText={error}
        />
        <TextField
          label="Description"
          fullWidth
          margin="normal"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        
        <Box mt={2}>
          <Typography variant="body1">Upload Thumbnail</Typography>
          <input
            type="file"
            accept="image/*"
            onChange={handleThumbnailUpload}
            style={{ marginTop: '10px' }}
          />
          {thumbnailError && (
            <Typography color="error" variant="body2">
              {thumbnailError}
            </Typography>
          )}
        </Box>

        <Box mt={2} display="flex" justifyContent="flex-end">
          <Button onClick={onClose}>Cancel</Button>
          <Button 
            onClick={onCreate} 
            color="primary" 
            variant="contained" 
            disabled={!!error || !!thumbnailError}
          >
            Create
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default NewPresentationDialog;
