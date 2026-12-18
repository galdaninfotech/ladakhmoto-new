/**
 * Payload block config for RajasthanAdventures (`slug: 'rajasthanAdventures'`).
 * Shared fields are defined in `src/components/RegionalAdventures/blockConfig.ts`.
 * Registered in `src/collections/Pages/index.ts` and `src/blocks/RenderBlocks.tsx`.
 */
import { createAdventuresBlockConfig } from '@/components/RegionalAdventures/blockConfig'

export const RajasthanAdventures = createAdventuresBlockConfig({
  slug: 'rajasthanAdventures',
  interfaceName: 'RajasthanAdventuresBlock',
})
