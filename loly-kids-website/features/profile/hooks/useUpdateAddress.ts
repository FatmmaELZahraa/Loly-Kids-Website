'use client';
import type { UseFormSetError } from 'react-hook-form';
import { useFormMutation } from './useFormMutation';

import { updateAddressApi } from '../api/update-address';
import { AddressValues } from '../schemas/addressSchema';

export const useUpdateAddress = (setError: UseFormSetError<AddressValues>) =>
  useFormMutation(updateAddressApi, setError, 'Address updated');