import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
test('counter increments three times', () => {
  render(<App />); const button = screen.getByText('Increment');
  for (let i = 0; i < 3; i++) fireEvent.click(button);
  expect(screen.getByText('Count: 3')).toBeTruthy();
});
test('search and category combine, and reset restores all', () => {
  render(<App />); fireEvent.change(screen.getByLabelText('Search by name'), {target:{value:'APP'}});
  expect(screen.getByText('2 items found')).toBeTruthy();
  fireEvent.click(screen.getByText('Category: All')); fireEvent.click(screen.getByText('Vegetables'));
  expect(screen.getByText('No matching produce found.')).toBeTruthy();
  fireEvent.click(screen.getByText('Reset filters')); expect(screen.getByText('8 items found')).toBeTruthy();
});
