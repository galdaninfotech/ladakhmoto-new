import type { Block } from 'payload'

/**
 * Shared Payload block schema factory for regional adventure blocks.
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
      name: 'description',
      type: 'textarea',
      label: 'Description',
      admin: {
        description: 'Optional intro text shown below the heading (uses the default regional summary if left blank).',
      },
    },
  ],
})
