import React, { useState } from 'react';
import { Container, Box, Button, Grid, Alert, Typography, Stack } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Navbar from '../components/Navbar';
import PresentationCard from '../components/PresentationCard';
import NewPresentationDialog from '../components/NewPresentationDialog';
import { buildSlideFromLayout } from '../slideLayouts';
import axios from 'axios';
import { API_BASE } from '../config';

const Dashboard = ({ presentations, setPresentations }) => {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [newPresentationName, setNewPresentationName] = useState('');
  const [newPresentationDescription, setNewPresentationDescription] = useState('');
  const [newPresentationThumbnail, setNewPresentationThumbnail] = useState('');
  const [error, setError] = useState(null);

  const handleCreatePresentation = async () => {
    const presentationId = Date.now();
    const firstSlide = buildSlideFromLayout('title', presentationId + 1);
    const newPresentation = {
      id: presentationId,
      name: newPresentationName,
      description: newPresentationDescription,
      thumbnail: newPresentationThumbnail,
      slides: [firstSlide],
    };

    try {
      const token = sessionStorage.getItem('token');
      const updatedPresentations = [...(presentations ?? []), newPresentation];

      const payload = {
        store: {
          presentations: updatedPresentations,
        },
      };

      await axios.put(`${API_BASE}/store`, payload, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      setPresentations(updatedPresentations);
      setError(null);
    } catch (err) {
      console.error('Error appending presentation data:', err);
      setError('Failed to create presentation. Please try again.');
    }

    setDialogOpen(false);
    resetDialogFields();
  };

  const resetDialogFields = () => {
    setNewPresentationName('');
    setNewPresentationDescription('');
    setNewPresentationThumbnail('');
  };

  const list = presentations ?? [];

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ xs: 'stretch', sm: 'flex-start' }} sx={{ mb: 3 }}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
              Your presentations
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Open a deck to edit slides, or create a new one.
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<AddIcon />}
            onClick={() => setDialogOpen(true)}
            sx={{ alignSelf: { xs: 'stretch', sm: 'center' }, flexShrink: 0 }}
          >
            New presentation
          </Button>
        </Stack>

        {error && (
          <Alert severity="error" onClose={() => setError(null)} sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <NewPresentationDialog
          open={isDialogOpen}
          onClose={() => setDialogOpen(false)}
          onCreate={handleCreatePresentation}
          name={newPresentationName}
          setName={setNewPresentationName}
          description={newPresentationDescription}
          setDescription={setNewPresentationDescription}
          thumbnail={newPresentationThumbnail}
          setThumbnail={setNewPresentationThumbnail}
        />

        {list.length === 0 ? (
          <Box
            sx={{
              textAlign: 'center',
              py: 10,
              px: 2,
              borderRadius: 2,
              border: '1px dashed',
              borderColor: 'divider',
              bgcolor: 'background.paper',
            }}
          >
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No presentations yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Create your first deck to start adding slides and content.
            </Typography>
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => setDialogOpen(true)}>
              Create presentation
            </Button>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {list.map((presentation) => (
              <Grid item xs={12} sm={6} md={4} key={presentation.id}>
                <PresentationCard presentation={presentation} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </>
  );
};

export default Dashboard;
