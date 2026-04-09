import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function Landing() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: (theme) =>
          `linear-gradient(145deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 48%, #312e81 100%)`,
        color: 'primary.contrastText',
      }}
    >
      <Container maxWidth="md" sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', py: 6 }}>
        <Typography
          variant="overline"
          sx={{ letterSpacing: '0.2em', opacity: 0.9, mb: 1 }}
        >
          Presentations, simplified
        </Typography>
        <Typography variant="h2" component="h1" sx={{ fontWeight: 800, mb: 2, lineHeight: 1.15 }}>
          Welcome to Presto
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.92, fontWeight: 400, maxWidth: 520, mb: 4 }}>
          Build and share lean, lightweight decks with a focused editing experience—no clutter, just your ideas on stage.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button
            component={RouterLink}
            to="/login"
            variant="contained"
            size="large"
            sx={{
              bgcolor: 'background.paper',
              color: 'primary.main',
              px: 3,
              py: 1.25,
              '&:hover': { bgcolor: 'grey.100' },
            }}
          >
            Log in
          </Button>
          <Button
            component={RouterLink}
            to="/register"
            variant="outlined"
            size="large"
            sx={{
              borderColor: 'rgba(255,255,255,0.85)',
              color: 'common.white',
              px: 3,
              py: 1.25,
              '&:hover': { borderColor: 'common.white', bgcolor: 'rgba(255,255,255,0.08)' },
            }}
          >
            Create an account
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
