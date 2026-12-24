export const profileKeys = {
  me: ['me'] as const, // invalidating this also refreshes addresses
  addresses: ['me', 'addresses'] as const,
};