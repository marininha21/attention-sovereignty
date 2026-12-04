import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';

import App from './App';

test('renders the hero headline', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/own your attention/i);
});
