import type { GlobalConfig } from 'payload'

export const BikesProvided: GlobalConfig = {
  slug: 'bikesProvided',
  label: 'Bikes Provided',
  access: {
    read: () => true,
  },

  fields: [
    {
      name: 'bikes',
      type: 'array',
      labels: {
        singular: 'Bike',
        plural: 'Bikes',
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
  ],
}
