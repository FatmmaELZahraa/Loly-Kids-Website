// hooks/useUpdateMe.ts
'use client';
import type { UseFormSetError } from 'react-hook-form';
import { updateMeApi } from '../api/update-me';
import { useFormMutation } from './useFormMutation';
import {  SettingsValues } from '../schemas/settings-schema';

export const useUpdateMe = (setError: UseFormSetError<SettingsValues>) =>
  useFormMutation(updateMeApi, setError, 'Profile updated');