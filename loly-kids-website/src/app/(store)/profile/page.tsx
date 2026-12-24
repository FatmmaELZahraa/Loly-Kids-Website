import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { redirect } from 'next/navigation';
import { profileKeys } from '../../../../features/profile/utils/profile.keys';
import serverApi from '../../../../axios/apiServer';
import { getMe } from '../../../../features/profile/api/getMe';
import { getAddresses } from '../../../../features/profile/api/get-addresses';
import ProfileView from '../../../../features/profile/components/ProfileView';


export default async function Page() {
  const queryClient = new QueryClient();

  // fetchQuery returns the data, so we can redirect
  const user = await queryClient.fetchQuery({
    queryKey: profileKeys.me,
    queryFn: () => getMe({ client: serverApi }),
  });
  if (!user) redirect('/login');

  await queryClient.prefetchQuery({
    queryKey: profileKeys.addresses,
    queryFn: () => getAddresses({ client: serverApi }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProfileView />
    </HydrationBoundary>
  );
}