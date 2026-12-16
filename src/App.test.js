import { render, screen } from '@testing-library/react';
import { ThemeProvider } from './context/ThemeContext';
import App from './App';

test('renders Rajesh Rajoli portfolio heading', () => {
  render(
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
  const headings = screen.getAllByText(/Rajesh Rajoli/i);
  expect(headings.length).toBeGreaterThan(0);
});
