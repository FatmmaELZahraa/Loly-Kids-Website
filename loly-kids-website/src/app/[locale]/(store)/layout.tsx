import Navbar from '../../../../components/Navbar';
import Footer from '../../../../components/Footer';
import { getMe } from '../../../../features/profile/api/getMe';
import { getCategoriesApi } from '../../../../features/categories/api/getCategories';
import serverApi from '../../../../axios/apiServer';
import { Category } from '../../../../features/categories/categories.types';

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let currentUser = null;
  let categories:Category[] = [];

  try {
    currentUser = await getMe({ client: serverApi });
  } catch {
    currentUser = null;
  }

  try {
    categories = await getCategoriesApi({ client: serverApi });
  } catch {
    categories = [];
  }

  return (
    <>
      <Navbar
        isAuthenticated={currentUser?.role === 'Customer'}
        categories={categories}
      />
      {children}
      <Footer />
    </>
  );
}