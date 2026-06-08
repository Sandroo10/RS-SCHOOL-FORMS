import { create } from 'zustand';
import { initialCountries } from '../data/countries';
import type { FormKind, FormSubmission, FormValues } from '../types/forms';

interface AddSubmissionParams extends FormValues {
  formKind: FormKind;
  imageDataUrl: string;
}

interface FormStoreState {
  countries: string[];
  submissions: FormSubmission[];
  lastSubmittedId: string | null;
  addSubmission: (submission: AddSubmissionParams) => void;
}

export const useFormStore = create<FormStoreState>((set) => ({
  countries: initialCountries,
  submissions: [],
  lastSubmittedId: null,
  addSubmission: (submission) => {
    const id = crypto.randomUUID();

    set((state) => ({
      submissions: [
        {
          ...submission,
          id,
          submittedAt: new Date().toISOString(),
        },
        ...state.submissions,
      ],
      lastSubmittedId: id,
    }));
  },
}));
