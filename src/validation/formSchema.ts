import { z } from 'zod';
import { initialCountries } from '../data/countries';
import { isValidEmail } from '../utils/email';
import { isAcceptedImage } from '../utils/image';

export const genders = ['Female', 'Male', 'Other'] as const;

export const formSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, 'Name is required.')
      .refine((value) => value[0] === value[0]?.toUpperCase(), {
        message: 'Name must start with an uppercase letter.',
      }),
    age: z
      .number({ error: 'Age must be a number.' })
      .finite('Age must be a number.')
      .min(0, 'Age cannot be negative.'),
    email: z
      .string()
      .trim()
      .min(1, 'Email is required.')
      .refine(isValidEmail, 'Email must include one @ and a valid domain.'),
    gender: z.enum(genders, { error: 'Choose a gender.' }),
    terms: z.literal(true, { error: 'Accept Terms and Conditions.' }),
    password: z.string().min(1, 'Password is required.'),
    confirmPassword: z.string().min(1, 'Confirm password is required.'),
    country: z
      .string()
      .trim()
      .refine((value) => initialCountries.includes(value), {
        message: 'Choose a country from the list.',
      }),
    imageFile: z
      .custom<File>((value) => value instanceof File, 'Image is required.')
      .refine(isAcceptedImage, 'Image must be PNG or JPEG and under 1 MB.'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords must match.',
    path: ['confirmPassword'],
  });

export type FormSchemaValues = z.infer<typeof formSchema>;

export function zodErrorsToFormErrors(error: z.ZodError<FormSchemaValues>) {
  return error.issues.reduce<Record<string, string>>((errors, issue) => {
    const fieldName = issue.path[0];

    if (typeof fieldName === 'string' && !errors[fieldName]) {
      errors[fieldName] = issue.message;
    }

    return errors;
  }, {});
}
