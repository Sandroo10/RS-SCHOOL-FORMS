export type FormKind = 'Uncontrolled' | 'React Hook Form';

export interface FormValues {
  name: string;
  age: number;
  email: string;
  gender: string;
  terms: boolean;
  password: string;
  confirmPassword: string;
  country: string;
}

export interface FormSubmission extends FormValues {
  id: string;
  formKind: FormKind;
  imageDataUrl: string;
  submittedAt: string;
}

export type FormErrors = Partial<
  Record<keyof FormValues | 'imageFile', string>
>;
