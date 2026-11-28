/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Payload, PayloadRequest } from 'payload'

export const seedLocations = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}) => {
  payload.logger.info(`— Seeding locations...`)

  const locations = [
    {
      title: 'Ladakh',
      slug: 'ladakh',
      description:
        'Explore Ladakh on two wheels, with select Himalayan routes beginning in Manali and Srinagar.',
    },
    {
      title: 'Nepal',
      slug: 'nepal',
      description:
        'Explore Nepal on two wheels, riding through majestic Himalayan landscapes, mountain passes, and culturally rich villages.',
    },
    {
      title: 'Bhutan',
      slug: 'bhutan',
      description:
        'Discover Bhutan on two wheels, riding through scenic mountain roads, charming villages, and breathtaking Himalayan landscapes.',
    },
    {
      title: 'Rajasthan',
      slug: 'rajasthan',
      description:
        'Explore Rajasthan on two wheels, riding through royal cities, historic forts, desert landscapes, and vibrant villages.',
    },
  ]

  const locationsMap: Record<string, any> = {}

  for (const loc of locations) {
    const doc = await payload.create({
      collection: 'locations',
      depth: 0,
      context: req.context,
      data: {
        title: loc.title,
        description: loc.description,
        slug: loc.slug,
      },
    })
    locationsMap[loc.slug] = doc
  }

  return { locationsMap }
}
