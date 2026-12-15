import { z } from 'zod';

// Browser schemas must work under script-src without dynamic code generation.
if (typeof window !== 'undefined') z.config({ jitless: true });

export { z };
