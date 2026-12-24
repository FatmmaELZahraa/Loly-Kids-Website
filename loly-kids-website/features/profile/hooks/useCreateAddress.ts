'use client';
import type { UseFormSetError } from 'react-hook-form';
import { useFormMutation } from './useFormMutation';
import {   AddressValues } from '../schemas/settings-schema';
import { createAddressApi } from '../api/create-address';

export const useCreateAddress = (setError: UseFormSetError<AddressValues>) =>
  useFormMutation(createAddressApi, setError, 'Address added');