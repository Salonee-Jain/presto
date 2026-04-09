import React from 'react';
import { Card, CardContent, Typography, Box, CardMedia } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const PresentationCard = ({ presentation }) => {
  const navigate = useNavigate();

  const truncateDescription = (description, maxLength) => {
    if (!description || description.length <= maxLength) {
      return description || 'No description';
    }
    return `${description.slice(0, maxLength)}…`;
  };

  return (
    <Card
      onClick={() => navigate(`/presentation/${presentation.id}`)}
      sx={{
        width: '100%',
        position: 'relative',
        cursor: 'pointer',
        overflow: 'hidden',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 28px rgba(15, 23, 42, 0.12)',
        },
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: 2,
        },
      }}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/presentation/${presentation.id}`);
        }
      }}
    >
      {presentation.thumbnail ? (
        <CardMedia
          component="img"
          height="160"
          image={presentation.thumbnail}
          alt=""
          sx={{ objectFit: 'cover' }}
        />
      ) : (
        <Box
          sx={{
            height: 160,
            background: (theme) =>
              `linear-gradient(135deg, ${theme.palette.primary.light}33 0%, ${theme.palette.secondary.light}44 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            No thumbnail
          </Typography>
        </Box>
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
          {presentation.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {truncateDescription(presentation.description, 80)}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {presentation.slides?.length ?? 0} slide{(presentation.slides?.length ?? 0) === 1 ? '' : 's'}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default PresentationCard;
