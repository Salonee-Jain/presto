// components/EditElementDialog.js
import React from 'react';
import { Dialog, Box, Typography, TextField, Button } from '@mui/material';

const EditElementDialog = ({ open, onClose, properties, setProperties, onSave }) => (
  <Dialog open={open} onClose={onClose}>
    <Box p={3}>
      <Typography>Edit Element Properties</Typography>
      <TextField
        label="Width (%)"
        type="number"
        fullWidth
        value={properties.width}
        onChange={(e) => setProperties({ ...properties, width: Math.min(100, Math.max(0, e.target.value)) })}
        margin="normal"
      />
      <TextField
        label="Height (%)"
        type="number"
        fullWidth
        value={properties.height}
        onChange={(e) => setProperties({ ...properties, height: Math.min(100, Math.max(0, e.target.value)) })}
        margin="normal"
      />
      <TextField
        label="X Position (%)"
        type="number"
        fullWidth
        value={properties.x}
        onChange={(e) => setProperties({ ...properties, x: Math.min(100, Math.max(0, e.target.value)) })}
        margin="normal"
      />
      <TextField
        label="Y Position (%)"
        type="number"
        fullWidth
        value={properties.y}
        onChange={(e) => setProperties({ ...properties, y: Math.min(100, Math.max(0, e.target.value)) })}
        margin="normal"
      />
      <Button onClick={onSave}>Save</Button>
    </Box>
  </Dialog>
);

export default EditElementDialog;
