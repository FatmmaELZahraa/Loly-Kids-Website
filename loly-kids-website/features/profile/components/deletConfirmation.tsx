'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { useDeleteAddress } from '../hooks/useDeleteAddress';

interface DeleteAddressDialogProps {
  addressId: string;
  open: boolean;
  onClose: () => void;
}

export default function DeleteAddressDialog({
  addressId,
  open,
  onClose,
}: DeleteAddressDialogProps) {
  const remove = useDeleteAddress();

  const handleDelete = () => {
    remove.mutate(addressId, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <Dialog
      open={open}
      onClose={() => {
        if (!remove.isPending) onClose();
      }}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle>Delete Address</DialogTitle>

      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete this address?
          This action cannot be undone.
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={remove.isPending}>
          Cancel
        </Button>

        <Button
          onClick={handleDelete}
          color="error"
          variant="contained"
          disabled={remove.isPending}
        >
          {remove.isPending ? 'Deleting...' : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}