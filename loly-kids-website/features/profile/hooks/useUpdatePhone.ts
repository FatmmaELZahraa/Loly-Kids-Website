'use client';
import type { UseFormSetError } from 'react-hook-form';
import { useFormMutation } from './useFormMutation';
import {   SettingsValues } from '../schemas/settings-schema';
import { updatePhoneApi } from '../api/update-phone';

export const useUpdatePhone = (setError: UseFormSetError<SettingsValues>) =>
  useFormMutation(updatePhoneApi, setError, 'Phone updated');