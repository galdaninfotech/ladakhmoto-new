
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Payload, PayloadRequest } from 'payload'

import { delhiDreams } from './delhi-dreams'
import { drukResort } from './druk-resort'
import { fossilResort } from './fossil-resort'
import { grandDolphin } from './grand-dolphin'
import { guaHomestay } from './gua-homestay'
import { horCottages } from './hor-cottages'
import { hotelCurios } from './hotel-curios'
import { hotelHillCrest } from './hotel-hill-crest'
import { hotelIbex } from './hotel-ibex'
import { hotelKeylingaInn } from './hotel-keylinga-inn '
import { hotelLehPlaza } from './hotel-leh-plaza'
import { hotelNamra } from './hotel-namra'
import { hotelPotala } from './hotel-potala'
import { hotelShangbar } from './hotel-shangbar'
import { kenilworthInternational } from './kenilworth-international'
import { mandalchanHotel } from './mandalchan-hotel'
import { mountainChalet } from './mountain-chalet'
import { padmaHouse } from './padma-house'
import { pangongVistaResort } from './pangong-vista-resort'
import { pCPalace } from './pc-palace'
import { rabsalchanGuestHouse } from './rabsalchan-guest-house'
import { royalGasho } from './royal-gasho'
import { yunamCamp } from './yunam-camp'


export const seedHotelPosts = async ({
  payload,
  req,
  mediaMap,
  demoAuthor,
}: {
  payload: Payload
  req: PayloadRequest
  mediaMap: Record<string, any>
  demoAuthor: any
}) => {
  payload.logger.info(`— Seeding hotel posts...`)


  const delhiDreamsDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: delhiDreams({ mediaMap, author: demoAuthor }),
  })
  
  const drukResortDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: drukResort({ mediaMap, author: demoAuthor }),
  })

  const fossilResortDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: fossilResort({ mediaMap, author: demoAuthor }),
  })

  const grandDolphinDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: grandDolphin({ mediaMap, author: demoAuthor }),
  })

  const guaHomestayDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: guaHomestay({ mediaMap, author: demoAuthor }),
  })

  const horCottagesDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: horCottages({ mediaMap, author: demoAuthor }),
  })

  const hotelCuriosDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelCurios({ mediaMap, author: demoAuthor }),
  })

  const hotelHillCrestDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelHillCrest({ mediaMap, author: demoAuthor }),
  })

  const hotelIbexDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelIbex({ mediaMap, author: demoAuthor }),
  })

  const hotelKeylingaInnDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelKeylingaInn({ mediaMap, author: demoAuthor }),
  })

  const hotelLehPlazaDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelLehPlaza({ mediaMap, author: demoAuthor }),
  })

  const hotelNamraDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelNamra({ mediaMap, author: demoAuthor }),
  })

  const hotelPotalaDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelPotala({ mediaMap, author: demoAuthor }),
  })

  const hotelShangbarDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelShangbar({ mediaMap, author: demoAuthor }),
  })

  const kenilworthInternationalDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: kenilworthInternational({ mediaMap, author: demoAuthor }),
  })

  const mandalchanHotelDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: mandalchanHotel({ mediaMap, author: demoAuthor }),
  })

  const mountainChaletDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: mountainChalet({ mediaMap, author: demoAuthor }),
  })

  const padmaHouseDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: padmaHouse({ mediaMap, author: demoAuthor }),
  })

  const pangongVistaResortDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: pangongVistaResort({ mediaMap, author: demoAuthor }),
  })

  const pCPalaceDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: pCPalace({ mediaMap, author: demoAuthor }),
  })

  const rabsalchanGuestHouseDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: rabsalchanGuestHouse({ mediaMap, author: demoAuthor }),
  })

  const royalGashoDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: royalGasho({ mediaMap, author: demoAuthor }),
  })

  const yunamCampDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: yunamCamp({ mediaMap, author: demoAuthor }),
  })



  return {
    hotelsMap: {
      'delhi-dreams': delhiDreamsDoc,
      'druk-resort': drukResortDoc,
      'fossil-resort': fossilResortDoc,
      'grand-dolphin': grandDolphinDoc,
      'gua-homestay': guaHomestayDoc,
      'hor-cottages': horCottagesDoc,
      'hotel-curios': hotelCuriosDoc,
      'hotel-hill-crest': hotelHillCrestDoc,
      'hotel-ibex': hotelIbexDoc,
      'hotel-keylinga-inn': hotelKeylingaInnDoc,
      'hotel-leh-plaza': hotelLehPlazaDoc,
      'hotel-namra': hotelNamraDoc,
      'hotel-potala': hotelPotalaDoc,
      'hotel-shangbar': hotelShangbarDoc,
      'kenilworth-international': kenilworthInternationalDoc,
      'mandalchan-hotel': mandalchanHotelDoc,
      'mountain-chalet': mountainChaletDoc,
      'padma-house': padmaHouseDoc,
      'pangong-vista-resort': pangongVistaResortDoc,
      'pc-palace': pCPalaceDoc,
      'rabsalchan-guest-house': rabsalchanGuestHouseDoc,
      'royal-gasho': royalGashoDoc,
      'yunam-camp': yunamCampDoc,
    },
  }
}


