'use client';


import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import Image from 'next/image';
import {
  FaBox,
  FaEdit,
  FaEye,
  FaTrash,
} from 'react-icons/fa';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';

import { useDeleteProduct } from '../hooks/useDeleteProduct';
import type { AdminProduct } from '../products.types';
import { mediaUrl } from '../../../productDetails/utils/media-url';
import { Link } from '../../../../i18n/navigation';

interface ProductRowProps {
  product: AdminProduct;
  onEdit: () => void;
}

export default function ProductRow({
  product,
  onEdit,
}: ProductRowProps) {
  const t = useTranslations("AdminProducts");
  const en=useLocale()==="en"
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const remove = useDeleteProduct();

  const handleDelete = () => {
    remove.mutate(product.id, {
      onSuccess: () => {
        setIsDeleteDialogOpen(false);
      },
    });
  };

  const handleClose = () => {
    if (remove.isPending) return;

    setIsDeleteDialogOpen(false);
  };

  return (
    <>
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-5 flex flex-col md:flex-row items-center gap-5">
        <div className="relative w-24 h-24 shrink-0 rounded-3xl overflow-hidden bg-gray-50 flex items-center justify-center text-gray-300">
          {product.primaryImageCardUrl ? (
            <Image
              src={mediaUrl(product.primaryImageCardUrl)}
              alt={en?product.nameEn : product.nameAr}
              fill
              sizes="96px"
              className="object-cover"
            />
          ) : (
            <FaBox size={28} />
          )}
        </div>

        <div className="flex-1">
          <h3 className="font-bold text-gray-800">
            {en?product.nameEn : product.nameAr}
          </h3>

          <p className="text-sm text-loly-sky font-bold">
            {product.basePrice} {t("egp")}</p>

          <p className="text-sm text-gray-500">
  {product.variantCount} {t("variants2")} ·{" "}
  <span
    className={product.totalStock === 0 ? "text-red-500" : "text-green-600"}
  >
    {product.totalStock} {t("inStock")}
  </span>
  {" · "}
  <span className={product.isActive ? "text-green-600" : "text-red-500"}>
    {product.isActive ? t("active") : t("inactive")}
  </span>
</p>
        </div>

       <div className="flex gap-2">
  <Link
    href={`/products/${product.id}`}
    aria-label={t("view")}
    className="p-3 text-gray-400 hover:text-loly-sky transition-colors"
  >
    <FaEye />
  </Link>

  <button
    type="button"
    aria-label={t("edit")}
    onClick={onEdit}
    className="p-3 text-gray-400 hover:text-loly-rose transition-colors"
  >
    <FaEdit />
  </button>

  <button
    type="button"
    aria-label={t("delete")}
    onClick={() => setIsDeleteDialogOpen(true)}
    className="p-3 text-gray-400 hover:text-red-500 transition-colors"
  >
    <FaTrash />
  </button>
</div>
      </div>

      <Dialog
        open={isDeleteDialogOpen}
        onClose={handleClose}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle className="font-bold">
          {t("deleteProduct")}</DialogTitle>

        <DialogContent>
          <DialogContentText>
            {t("confirmDelete", { name: product.name })}
          </DialogContentText>
        </DialogContent>

        <DialogActions className="p-4">
          <Button
            onClick={handleClose}
            disabled={remove.isPending}
            color="inherit"
          >
            {t("cancel")}</Button>

          <Button
            onClick={handleDelete}
            disabled={remove.isPending}
            color="error"
            variant="contained"
          >
            {remove.isPending ? t("deleting") : t("delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
