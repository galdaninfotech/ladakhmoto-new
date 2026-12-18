/**
 * Payload block config for NepalAdventures (`slug: 'nepalAdventures'`).
 * Shared fields are defined in `src/components/RegionalAdventures/blockConfig.ts`.
 * Registered in `src/collections/Pages/index.ts` and `src/blocks/RenderBlocks.tsx`.
 */
import { createAdventuresBlockConfig } from '@/components/RegionalAdventures/blockConfig'

export const NepalAdventures = createAdventuresBlockConfig({
  slug: 'nepalAdventures',
  interfaceName: 'NepalAdventuresBlock',
})
