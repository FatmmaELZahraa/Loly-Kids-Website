
'use client';

import { useState, type ReactNode } from 'react';
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { Toaster, toast } from 'sonner';
import { toError } from '../lib/errors';

export default function QClientProviders({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        mutationCache: new MutationCache({
          onError: (error, _variables, _context, mutation) => {
            const err = toError(error);
            if (!mutation.meta?.inlineError || err.isGlobal) {
              toast.error(err.message);
            }
          },
        }),
        queryCache: new QueryCache({
          onError: (error, query) => {
            if (query.state.data !== undefined) toast.error(toError(error).message);
          },
        }),
      })
  );

  return (
    <QueryClientProvider client={client}>
      {children}
      <Toaster position="top-center" richColors />
    </QueryClientProvider>
  );
}