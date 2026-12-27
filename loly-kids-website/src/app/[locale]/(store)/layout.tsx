import Navbar from '../../../../components/Navbar';
import AdminNavbar from '../../../../components/adminNavbar';
import SupportNavbar from '../../../../components/supportNavbar';
import Footer from '../../../../components/Footer';
import { getMe } from '../../../../features/profile/api/getMe';
import { getAdminMe } from '../../../../features/profile/api/getAdmin';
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

  // Admin accounts are exposed by the admin auth endpoint rather than `me`.
  if (!currentUser) {
    try {
      const currentAdmin = await getAdminMe({ client: serverApi });
      currentUser = currentAdmin?.user ?? null;
    } catch {
      currentUser = null;
    }
  }

  try {
    categories = await getCategoriesApi({ client: serverApi });
  } catch {
    categories = [];
  }

  return (
    <>
      {currentUser?.role === 'Admin' ? (
        <AdminNavbar admin={currentUser} />
      ) : currentUser?.role === 'Support' ? (
        <SupportNavbar />
      ) : (
        <Navbar
          isAuthenticated={currentUser?.role === 'Customer'}
          categories={categories}
        />
      )}
      {children}
      <Footer />
    </>
  );
}
