import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { useFormStore } from './store/formStore';

afterEach(() => {
  cleanup();
  useFormStore.setState({
    submissions: [],
    lastSubmittedId: null,
    countries: [
      'Georgia',
      'Germany',
      'France',
      'Italy',
      'Spain',
      'United States',
    ],
  });
});
