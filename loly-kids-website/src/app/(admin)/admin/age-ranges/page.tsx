import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import serverApi from '../../../../../axios/apiServer';
import { getAgeRangesApi } from '../../../../../features/admin/AgeRanges/api/get-age-ranges';
import { ageRangeKeys } from '../../../../../features/admin/AgeRanges/utils/age-ranges.keys';
import AgeRangesClient from '../../../../../features/admin/AgeRanges/components/AgeRangesClient';

export default async function AgeRangesPage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ageRangeKeys.all,
    queryFn: () => getAgeRangesApi({ client: serverApi }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AgeRangesClient />
    </HydrationBoundary>
  );
}
