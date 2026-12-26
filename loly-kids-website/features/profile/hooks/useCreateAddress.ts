'use client';
import type { UseFormSetError } from 'react-hook-form';
import { useFormMutation } from './useFormMutation';
import { createAddressApi } from '../api/create-address';
import { AddressValues } from '../schemas/addressSchema';

export const useCreateAddress = (setError: UseFormSetError<AddressValues>) =>
  useFormMutation(createAddressApi, setError, 'Address added');