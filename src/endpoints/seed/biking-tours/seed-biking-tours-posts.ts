 
 
 
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Payload, PayloadRequest } from 'payload'

import { bhutanAdventure } from '../../seed/biking-tours/bhutan/bhutan-adventure'

import { ladakhAdventure } from '../../seed/biking-tours/ladakh/ladakh-adventure'
import { ladakhZanskarAdventure } from '../../seed/biking-tours/ladakh/ladakh-zanskar-adventure'
import { lehLadakhAdventure } from '../../seed/biking-tours/ladakh/leh-ladakh-adventure'
import { manaliLadakhSrinagar } from '../../seed/biking-tours/ladakh/manali-ladakh-srinagar'
import { srinagarLadakhManali } from '../../seed/biking-tours/ladakh/srinagar-ladakh-manali'

import { nepalAdventure } from '../../seed/biking-tours/nepal/nepal-adventure'

import { rajasthanAdventure } from '../../seed/biking-tours/rajasthan/rajasthan-adventure'



export const seedBikingAdventurePosts = async ({
  payload,
  req,
  mediaMap,
  demoAuthor,
  highlightsMap,
  hotelsMap,
  categoriesMap,
  locationsMap,
}: {
  payload: Payload
  req: PayloadRequest
  mediaMap: Record<string, any>
  demoAuthor: any
  highlightsMap: Record<string, any>
  hotelsMap: Record<string, any>
  categoriesMap: Record<string, any>
  locationsMap: Record<string, any>
}) => {
  payload.logger.info(`— Seeding biking adventure posts...`)

  await payload.create({
    collection: 'bikingAdventures',
    depth: 0,
    draft: false,
    context: req.context,
    data: bhutanAdventure({ mediaMap, author: demoAuthor, highlightsMap, hotelsMap, categoriesMap, locationsMap }),
  })

  await payload.create({
    collection: 'bikingAdventures',
    depth: 0,
    draft: false,
    context: req.context,
    data: ladakhAdventure({ mediaMap, author: demoAuthor, highlightsMap, hotelsMap, categoriesMap, locationsMap }),
  })

  await payload.create({
    collection: 'bikingAdventures',
    depth: 0,
    draft: false,
    context: req.context,
    data: ladakhZanskarAdventure({ mediaMap, author: demoAuthor, highlightsMap, hotelsMap, categoriesMap, locationsMap }),
  })

  await payload.create({
    collection: 'bikingAdventures',
    depth: 0,
    draft: false,
    context: req.context,
    data: lehLadakhAdventure({ mediaMap, author: demoAuthor, highlightsMap, hotelsMap, categoriesMap, locationsMap }),
  })

  await payload.create({
    collection: 'bikingAdventures',
    depth: 0,
    draft: false,
    context: req.context,
    data: manaliLadakhSrinagar({ mediaMap, author: demoAuthor, highlightsMap, hotelsMap, categoriesMap, locationsMap }),
  })

  await payload.create({
    collection: 'bikingAdventures',
    depth: 0,
    draft: false,
    context: req.context,
    data: srinagarLadakhManali({ mediaMap, author: demoAuthor, highlightsMap, hotelsMap, categoriesMap, locationsMap }),
  })

  await payload.create({
    collection: 'bikingAdventures',
    depth: 0,
    draft: false,
    context: req.context,
    data: nepalAdventure({ mediaMap, author: demoAuthor, highlightsMap, hotelsMap, categoriesMap, locationsMap }),
  })

  await payload.create({
    collection: 'bikingAdventures',
    depth: 0,
    draft: false,
    context: req.context,
    data: rajasthanAdventure({ mediaMap, author: demoAuthor, highlightsMap, hotelsMap, categoriesMap, locationsMap }),
  })

 

}
