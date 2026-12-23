'use client';
import { useMutation } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { forgotPasswordApi } from '../api/forgot-password';
import type { ForgotPasswordValues } from '../schemas/forgot-password';
import { setFormErrors } from '../../../lib/set-form-errors';

export const useForgotPassword = (setError: UseFormSetError<ForgotPasswordValues>) =>
  useMutation({
    mutationFn: forgotPasswordApi,
    meta: { inlineError: true },
    onError: (error, { identifier }) =>
      setFormErrors(error, { identifier }, setError),
  });