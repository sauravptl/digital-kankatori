import { render, screen } from '@testing-library/react';
import App from './App';

test('renders couple names in Gujarati', () => {
  render(<App />);
  expect(screen.getAllByText(/દૃષ્ટિ/).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/ધ્રુવિન/).length).toBeGreaterThan(0);
});
