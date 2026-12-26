'use client';


import { useTranslations } from 'next-intl';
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
  const t = useTranslations("Profile");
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
      <DialogTitle>{t("deleteAddress2")}</DialogTitle>

      <DialogContent>
        <DialogContentText>
          {t("confirmDeleteAddress")}</DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={remove.isPending}>
          {t("cancel")}</Button>

        <Button
          onClick={handleDelete}
          color="error"
          variant="contained"
          disabled={remove.isPending}
        >
          {remove.isPending ? t("deleting") : t("delete")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}