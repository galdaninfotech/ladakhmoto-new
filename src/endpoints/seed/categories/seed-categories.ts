import type { Payload, PayloadRequest } from 'payload'

export const seedCategories = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}) => {
  payload.logger.info(`— Seeding categories...`)

  const categories = [
    { title: 'Bike Tour', slug: 'bike-tour' },
    { title: 'Group Tour', slug: 'group-tour' },
    { title: 'Extreme', slug: 'extreme' },
    { title: 'Family Tours', slug: 'family-tours' },
    { title: 'Off-Road Expeditions', slug: 'off-road-expeditions' },
    { title: 'Trekking & Hiking', slug: 'trekking-hiking' },
    { title: 'Cultural Sightseeing', slug: 'cultural-sightseeing' },
    { title: 'Spiti Valley Special', slug: 'spiti-valley' },
    { title: 'Leh Ladakh Special', slug: 'leh-ladakh' },
    { title: 'Ladakh', slug: 'ladakh' },
    { title: 'Nepal', slug: 'nepal' },
    { title: 'Bhutan', slug: 'bhutan' },
    { title: 'Rajasthan', slug: 'rajasthan' },
  ]

  const categoriesMap: Record<string, any> = {}

  for (const cat of categories) {
    const doc = await payload.create({
      collection: 'categories',
      depth: 0,
      context: req.context,
      data: {
        title: cat.title,
        slug: cat.slug,
      },
    })
    categoriesMap[cat.slug] = doc
  }

  return { categoriesMap }
}
