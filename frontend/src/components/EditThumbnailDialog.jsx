import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, Button, Box, Typography } from '@mui/material';

const EditThumbnailDialog = ({ open, onClose, thumbnail, setThumbnail, onSave }) => {
  const [newThumbnail, setNewThumbnail] = useState(thumbnail);
  const [thumbnailError, setThumbnailError] = useState('');

  const handleThumbnailUpload = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setNewThumbnail(reader.result);
          setThumbnailError('');
        };
        reader.readAsDataURL(file);
      } else {
        setThumbnailError('Please upload a valid image file');
        setNewThumbnail('');
      }
    }
  };

  const handleSave = () => {
    setThumbnail(newThumbnail);
    onSave(); // Close the dialog
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Edit Thumbnail</DialogTitle>
      <DialogContent>
        <Box mt={2}>
          <Typography variant="body1">Upload New Thumbnail</Typography>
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

        {/* Display preview of the new thumbnail if available */}
        {newThumbnail && !thumbnailError && (
          <Box mt={2} textAlign="center">
            <img src={newThumbnail} alt="Thumbnail preview" style={{ maxWidth: '100%', maxHeight: '200px' }} />
          </Box>
        )}

        <Box mt={2} display="flex" justifyContent="flex-end">
          <Button onClick={onClose}>Cancel</Button>
          <Button 
            onClick={handleSave} 
            color="primary" 
            variant="contained" 
            disabled={!!thumbnailError || !newThumbnail}
          >
            Save
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default EditThumbnailDialog;
