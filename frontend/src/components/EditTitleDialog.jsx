// components/EditTitleDialog.js
import React from 'react';
import { Dialog, Box, Typography, TextField, Button } from '@mui/material';

const EditTitleDialog = ({ open, onClose, title, setTitle, onSave }) => (
  <Dialog open={open} onClose={onClose}>
    <Box p={3}>
      <Typography>Edit Presentation Title</Typography>
      <TextField
        fullWidth
        label="Title"
        margin="normal"
        variant="outlined"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Button onClick={onSave}>Save</Button>
    </Box>
  </Dialog>
);

export default EditTitleDialog;
