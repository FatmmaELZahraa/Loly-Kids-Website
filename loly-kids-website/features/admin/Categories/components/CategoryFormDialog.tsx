'use client';

import { AdminCategory } from "../categories.types";
import { CreateCategoryForm } from "./CreateCategoryForm";
import { EditCategoryForm } from "./EditCategoryForm";


export type CategoryFormDialogProps = {
  categories: AdminCategory[];
  category?: AdminCategory;
  onClose: () => void;
};




export default function CategoryFormDialog(
  props: CategoryFormDialogProps
) {
  if (props.category) {
    return (
      <EditCategoryForm
        {...props}
        category={props.category}
      />
    );
  }

  return <CreateCategoryForm {...props} />;
}