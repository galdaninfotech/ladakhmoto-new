import type { Block } from 'payload'

/**
 * Shared Payload block schema factory for location-based adventure carousels.
 */
export const createAdventuresBlockConfig = ({
  slug,
  interfaceName,
}: {
  slug: string
  interfaceName: string
}): Block => ({
  slug,
  interfaceName,
  imageURL: '/images/logo.webp',
  fields: [
    {
      name: 'enabled',
      type: 'checkbox',
      label: 'Enabled',
      defaultValue: true,
    },
    {
      name: 'title',
      type: 'text',
      label: 'Title',
    },
    {
      name: 'limit',
      label: 'Limit',
      type: 'number',
      defaultValue: 6,
      admin: {
        step: 1,
        description: 'Maximum number of tours to display',
      },
    },
    {
      name: 'categories',
      label: 'Categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: {
        description: 'Choose categories to filter recent tours',
      },
    },
  ],
})

export const LadakhAdventures: Block = createAdventuresBlockConfig({
  slug: 'ladakhAdventures',
  interfaceName: 'LadakhAdventuresBlock',
})