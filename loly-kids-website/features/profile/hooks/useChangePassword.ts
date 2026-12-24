'use client';
import type { UseFormSetError } from 'react-hook-form';
import { useFormMutation } from './useFormMutation';
import {    SettingsValues } from '../schemas/settings-schema';
import { changePasswordApi } from '../api/change-password';

export const useChangePassword = (setError: UseFormSetError<SettingsValues>) =>
  useFormMutation(changePasswordApi, setError, 'Password changed');