/**
 * Payload block config for LadakhAdventures (`slug: 'ladakhAdventures'`).
 * Shared fields are defined in `src/components/RegionalAdventures/blockConfig.ts`.
 * Registered in `src/collections/Pages/index.ts` and `src/blocks/RenderBlocks.tsx`.
 */
import { createAdventuresBlockConfig } from '@/components/RegionalAdventures/blockConfig'

export const LadakhAdventures = createAdventuresBlockConfig({
  slug: 'ladakhAdventures',
  interfaceName: 'LadakhAdventuresBlock',
})
