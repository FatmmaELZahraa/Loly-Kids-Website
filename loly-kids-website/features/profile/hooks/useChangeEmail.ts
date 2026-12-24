'use client';
import type { UseFormSetError } from 'react-hook-form';
import { useFormMutation } from './useFormMutation';
import {   SettingsValues } from '../schemas/settings-schema';
import { changeEmailApi } from '../api/change-email';

export const useChangeEmail = (setError: UseFormSetError<SettingsValues>) =>
  useFormMutation(changeEmailApi, setError, 'Confirmation email sent');