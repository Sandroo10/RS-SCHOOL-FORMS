import { describe, expect, it } from 'vitest';
import { useFormStore } from './formStore';

describe('formStore', () => {
  it('stores every successful submission and marks the newest one', () => {
    useFormStore.getState().addSubmission({
      formKind: 'Uncontrolled',
      name: 'Alice',
      age: 25,
      email: 'alice@example.com',
      gender: 'Female',
      terms: true,
      password: 'Aa1!',
      confirmPassword: 'Aa1!',
      country: 'Georgia',
      imageDataUrl: 'data:image/png;base64,test',
    });

    const state = useFormStore.getState();

    expect(state.submissions).toHaveLength(1);
    expect(state.lastSubmittedId).toBe(state.submissions[0].id);
    expect(state.countries).toContain('Georgia');
  });
});
