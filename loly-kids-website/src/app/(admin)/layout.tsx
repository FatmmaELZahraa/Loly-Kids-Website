import { redirect } from 'next/navigation';
import AdminNavbar from '../../../components/adminNavbar';
import { getAdminMe } from '../../../features/profile/api/getAdmin';
import serverApi from '../../../axios/apiServer';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let currentAdmin = null;

  try {
    currentAdmin = await getAdminMe({ client: serverApi });
  } catch {
    redirect('/login');
  }

  if (!currentAdmin) redirect('/login');

  return (
    <>
      <AdminNavbar admin={currentAdmin.user} />
      {children}
    </>
  );
}