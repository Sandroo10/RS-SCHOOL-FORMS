import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { useFormStore } from '../store/formStore';
import { fileToBase64 } from '../utils/image';
import {
  type FormSchemaValues,
  formSchema,
  genders,
} from '../validation/formSchema';
import { FieldError } from './FieldError';
import { PasswordStrength } from './PasswordStrength';

interface HookProfileFormProps {
  onSuccess: () => void;
}

export function HookProfileForm({ onSuccess }: HookProfileFormProps) {
  const countries = useFormStore((state) => state.countries);
  const addSubmission = useFormStore((state) => state.addSubmission);
  const {
    control,
    formState: { errors, isValid, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<FormSchemaValues>({
    mode: 'onChange',
    resolver: zodResolver(formSchema),
  });
  const password = useWatch({ control, name: 'password' }) ?? '';

  const onSubmit = async (values: FormSchemaValues) => {
    const { imageFile, ...submissionValues } = values;
    const imageDataUrl = await fileToBase64(imageFile);

    addSubmission({
      ...submissionValues,
      formKind: 'React Hook Form',
      imageDataUrl,
    });
    reset();
    onSuccess();
  };

  return (
    <form className="profileForm" onSubmit={handleSubmit(onSubmit)}>
      <div className="formGrid">
        <label htmlFor="hook-name">Name</label>
        <input id="hook-name" type="text" {...register('name')} />
        <FieldError message={errors.name?.message} />

        <label htmlFor="hook-age">Age</label>
        <input
          id="hook-age"
          type="number"
          {...register('age', { valueAsNumber: true })}
        />
        <FieldError message={errors.age?.message} />

        <label htmlFor="hook-email">Email</label>
        <input id="hook-email" type="email" {...register('email')} />
        <FieldError message={errors.email?.message} />

        <label htmlFor="hook-gender">Gender</label>
        <select id="hook-gender" defaultValue="" {...register('gender')}>
          <option value="" disabled>
            Select gender
          </option>
          {genders.map((gender) => (
            <option key={gender} value={gender}>
              {gender}
            </option>
          ))}
        </select>
        <FieldError message={errors.gender?.message} />

        <label htmlFor="hook-country">Country</label>
        <input
          id="hook-country"
          type="text"
          list="hook-countries"
          {...register('country')}
        />
        <datalist id="hook-countries">
          {countries.map((country) => (
            <option key={country} value={country} />
          ))}
        </datalist>
        <FieldError message={errors.country?.message} />

        <label htmlFor="hook-image">Image</label>
        <Controller
          control={control}
          name="imageFile"
          render={({ field }) => (
            <input
              id="hook-image"
              name={field.name}
              ref={field.ref}
              type="file"
              accept="image/png,image/jpeg"
              onBlur={field.onBlur}
              onChange={(event) => field.onChange(event.target.files?.[0])}
            />
          )}
        />
        <FieldError message={errors.imageFile?.message} />

        <label htmlFor="hook-password">Password</label>
        <input id="hook-password" type="password" {...register('password')} />
        <PasswordStrength password={password} />
        <FieldError message={errors.password?.message} />

        <label htmlFor="hook-confirm-password">Confirm password</label>
        <input
          id="hook-confirm-password"
          type="password"
          {...register('confirmPassword')}
        />
        <FieldError message={errors.confirmPassword?.message} />

        <div className="checkboxField">
          <input id="hook-terms" type="checkbox" {...register('terms')} />
          <label htmlFor="hook-terms">Accept Terms and Conditions</label>
        </div>
        <FieldError message={errors.terms?.message} />
      </div>

      <button type="submit" disabled={!isValid || isSubmitting}>
        Submit React Hook Form
      </button>
    </form>
  );
}
