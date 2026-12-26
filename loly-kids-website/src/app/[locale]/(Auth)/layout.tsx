import { redirect } from 'next/navigation';
import { getMe } from '../../../../features/profile/api/getMe';
import { getAdminMe } from '../../../../features/profile/api/getAdmin';
import serverApi from '../../../../axios/apiServer';

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let currentUser = null;
  let currentAdmin = null;

  try {
    currentUser = await getMe({ client: serverApi });
  } catch {
    currentUser = null;
  }

  if (currentUser) {
    switch (currentUser.role) {
      case 'Customer':
        redirect('/');

      case 'Admin':
        redirect('/admin/products');

      case 'Support':
        redirect('/support/orders');
    }
  }

  try {
    currentAdmin = await getAdminMe({ client: serverApi });
  } catch {
    currentAdmin = null;
  }

  if (currentAdmin) {
    redirect('/admin/products');
  }

  return children;
}