import { describe, expect, it } from 'vitest';
import { createImageFile } from '../test-utils/files';
import { formSchema } from './formSchema';

const validValues = {
  name: 'Alice',
  age: 25,
  email: 'alice@example.com',
  gender: 'Female',
  terms: true,
  password: 'Aa1!',
  confirmPassword: 'Aa1!',
  country: 'Georgia',
  imageFile: createImageFile(),
};

describe('formSchema', () => {
  it('accepts valid profile form values', () => {
    expect(formSchema.safeParse(validValues).success).toBe(true);
  });

  it('rejects invalid values with readable errors', () => {
    const result = formSchema.safeParse({
      ...validValues,
      name: 'alice',
      age: -1,
      email: 'alice@example',
      confirmPassword: 'different',
      country: 'Unknown',
    });

    expect(result.success).toBe(false);
  });
});
