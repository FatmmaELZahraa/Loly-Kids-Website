import { redirect } from 'next/navigation';
import SupportNavbar from '../../../../components/supportNavbar';
import { getMe } from '../../../../features/profile/api/getMe';
import serverApi from '../../../../axios/apiServer';

export default async function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let currentUser = null;

  try {
    currentUser = await getMe({ client: serverApi });
  } catch {
    redirect('/login');
  }

  if (!currentUser) redirect('/login');

  if (currentUser.role !== 'Support') {
    redirect(
      currentUser.role === 'Admin'
        ? '/admin/products'
        : '/'
    );
  }

  return (
    <>
      <SupportNavbar />
      {children}
    </>
  );
}