import { type ChangeEvent, type FormEvent, useRef, useState } from 'react';
import { useFormStore } from '../store/formStore';
import type { FormErrors } from '../types/forms';
import { fileToBase64 } from '../utils/image';
import {
  formSchema,
  genders,
  zodErrorsToFormErrors,
} from '../validation/formSchema';
import { FieldError } from './FieldError';
import { PasswordStrength } from './PasswordStrength';

interface UncontrolledProfileFormProps {
  onSuccess: () => void;
}

export function UncontrolledProfileForm({
  onSuccess,
}: UncontrolledProfileFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const countries = useFormStore((state) => state.countries);
  const addSubmission = useFormStore((state) => state.addSubmission);
  const [errors, setErrors] = useState<FormErrors>({});
  const [password, setPassword] = useState('');

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const imageFile = imageInputRef.current?.files?.[0];
    const parsedResult = formSchema.safeParse({
      name: formData.get('name'),
      age: Number(formData.get('age')),
      email: formData.get('email'),
      gender: formData.get('gender'),
      terms: formData.get('terms') === 'on',
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword'),
      country: formData.get('country'),
      imageFile,
    });

    if (!parsedResult.success) {
      setErrors(zodErrorsToFormErrors(parsedResult.error));
      return;
    }

    const { imageFile: validImageFile, ...values } = parsedResult.data;
    const imageDataUrl = await fileToBase64(validImageFile);

    addSubmission({
      ...values,
      formKind: 'Uncontrolled',
      imageDataUrl,
    });
    setErrors({});
    formRef.current?.reset();
    onSuccess();
  };

  return (
    <form ref={formRef} className="profileForm" onSubmit={handleSubmit}>
      <div className="formGrid">
        <label htmlFor="uncontrolled-name">Name</label>
        <input id="uncontrolled-name" name="name" type="text" />
        <FieldError message={errors.name} />

        <label htmlFor="uncontrolled-age">Age</label>
        <input id="uncontrolled-age" name="age" type="number" />
        <FieldError message={errors.age} />

        <label htmlFor="uncontrolled-email">Email</label>
        <input id="uncontrolled-email" name="email" type="email" />
        <FieldError message={errors.email} />

        <label htmlFor="uncontrolled-gender">Gender</label>
        <select id="uncontrolled-gender" name="gender" defaultValue="">
          <option value="" disabled>
            Select gender
          </option>
          {genders.map((gender) => (
            <option key={gender} value={gender}>
              {gender}
            </option>
          ))}
        </select>
        <FieldError message={errors.gender} />

        <label htmlFor="uncontrolled-country">Country</label>
        <input
          id="uncontrolled-country"
          name="country"
          type="text"
          list="uncontrolled-countries"
        />
        <datalist id="uncontrolled-countries">
          {countries.map((country) => (
            <option key={country} value={country} />
          ))}
        </datalist>
        <FieldError message={errors.country} />

        <label htmlFor="uncontrolled-image">Image</label>
        <input
          id="uncontrolled-image"
          ref={imageInputRef}
          name="imageFile"
          type="file"
          accept="image/png,image/jpeg"
        />
        <FieldError message={errors.imageFile} />

        <label htmlFor="uncontrolled-password">Password</label>
        <input
          id="uncontrolled-password"
          name="password"
          type="password"
          onChange={handlePasswordChange}
        />
        <PasswordStrength password={password} />
        <FieldError message={errors.password} />

        <label htmlFor="uncontrolled-confirm-password">Confirm password</label>
        <input
          id="uncontrolled-confirm-password"
          name="confirmPassword"
          type="password"
        />
        <FieldError message={errors.confirmPassword} />

        <div className="checkboxField">
          <input id="uncontrolled-terms" name="terms" type="checkbox" />
          <label htmlFor="uncontrolled-terms">
            Accept Terms and Conditions
          </label>
        </div>
        <FieldError message={errors.terms} />
      </div>

      <button type="submit">Submit uncontrolled form</button>
    </form>
  );
}
