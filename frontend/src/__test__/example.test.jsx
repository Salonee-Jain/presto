import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';
import Landing from '../page/Landing';
import theme from '../theme';

describe('Landing', () => {
  it('renders the main heading', () => {
    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <Landing />
        </ThemeProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /welcome to presto/i })).toBeInTheDocument();
  });
});
