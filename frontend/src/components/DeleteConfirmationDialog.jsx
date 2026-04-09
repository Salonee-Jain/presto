// components/DeleteConfirmationDialog.js
import React from 'react';
import { Dialog, Box, Typography, Button } from '@mui/material';

const DeleteConfirmationDialog = ({ open, onClose, onConfirm }) => (
  <Dialog open={open} onClose={onClose}>
    <Box p={3}>
      <Typography>Are you sure you want to delete this presentation?</Typography>
      <Box mt={2} display="flex" justifyContent="space-between">
        <Button onClick={onClose}>No</Button>
        <Button color="error" onClick={onConfirm}>Yes</Button>
      </Box>
    </Box>
  </Dialog>
);

export default DeleteConfirmationDialog;
