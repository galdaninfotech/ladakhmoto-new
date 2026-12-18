/**
 * Payload block config for BhutanAdventures (`slug: 'bhutanAdventures'`).
 * Shared fields are defined in `src/components/RegionalAdventures/blockConfig.ts`.
 * Registered in `src/collections/Pages/index.ts` and `src/blocks/RenderBlocks.tsx`.
 */
import { createAdventuresBlockConfig } from '@/components/RegionalAdventures/blockConfig'

export const BhutanAdventures = createAdventuresBlockConfig({
  slug: 'bhutanAdventures',
  interfaceName: 'BhutanAdventuresBlock',
})
