
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Payload, PayloadRequest } from 'payload'

import { barPeepalResort } from './bar-peepal-resort'
import { barandaRestro } from './baranda-restro'
import { bhotekoshiHeliResort } from './bhotekoshi-heli-resort'
import { brahmaHorizonHotel } from './brahma-horizon-hotel'
import { cavalryVillaBikaner } from './cavalry-villa-bikaner'
import { delhiDreams } from './delhi-dreams'
import { drukResort } from './druk-resort'
import { famousFarmNuwakot } from './famous-farm-nuwakot'
import { fortVilla } from './fort-villa'
import { fossilResort } from './fossil-resort'
import { grandDolphin } from './grand-dolphin'
import { guaHomestay } from './gua-homestay'
import { holidayInnAgra } from './holiday-inn-agra'
import { horCottages } from './hor-cottages'
import { hotelAsianPark } from './hotel-asian-park'
import { hotelCurios } from './hotel-curios'
import { hotelHillCrest } from './hotel-hill-crest'
import { hotelIbex } from './hotel-ibex'
import { hotelKeylingaInn } from './hotel-keylinga-inn '
import { hotelLehPlaza } from './hotel-leh-plaza'
import { hotelMandawaVilas } from './hotel-mandawa-vilas'
import { hotelMiddlePath } from './hotel-middle-path'
import { hotelNamra } from './hotel-namra'
import { hotelPotala } from './hotel-potala'
import { hotelShangbar } from './hotel-shangbar'
import { hotelThrive } from './hotel-thrive'
import { kalopaniGuestHouse } from './kalopani-guest-house'
import { kenilworthInternational } from './kenilworth-international'
import { lallujiLuxe } from './lalluji-luxe'
import { mandalchanHotel } from './mandalchan-hotel'
import { mountainChalet } from './mountain-chalet'
import { mountainLodges } from './mountain-lodges'
import { nakselUrbanHotel } from './naksel-urban-hotel'
import { padmaHouse } from './padma-house'
import { pangongVistaResort } from './pangong-vista-resort'
import { pCPalace } from './pc-palace'
import { rabsalchanGuestHouse } from './rabsalchan-guest-house'
import { rajLeelaHeritageResort } from './raj-leela-heritage-resort'
import { regentaResort } from './regenta-resort'
import { rkpoGreenResort } from './rkpo-green-resort'
import { royalGasho } from './royal-gasho'
import { samyaeResort } from './samyae-resort'
import { spiritVillageLodge } from './spirit-village-lodge'
import { theMandore } from './the-mandore'
import { theSierra } from './the-sierra'
import { woodrockHotel } from './woodrock-hotel'
import { yangkhilResort } from './yangkhil-resort'
import { yunamCamp } from './yunam-camp'
import { zhideychenBoutiqueHotel } from './zhideychen-boutique-hotel'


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


  const barPeepalResortDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: barPeepalResort({ mediaMap, author: demoAuthor }),
  })

  const barandaRestroDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: barandaRestro({ mediaMap, author: demoAuthor }),
  })

  const bhotekoshiHeliResortDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: bhotekoshiHeliResort({ mediaMap, author: demoAuthor }),
  })

  const brahmaHorizonHotelDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: brahmaHorizonHotel({ mediaMap, author: demoAuthor }),
  })

  const cavalryVillaBikanerDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: cavalryVillaBikaner({ mediaMap, author: demoAuthor }),
  })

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

  const famousFarmNuwakotDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: famousFarmNuwakot({ mediaMap, author: demoAuthor }),
  })

  const fortVillaDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: fortVilla({ mediaMap, author: demoAuthor }),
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

  const holidayInnAgraDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: holidayInnAgra({ mediaMap, author: demoAuthor }),
  })

  const horCottagesDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: horCottages({ mediaMap, author: demoAuthor }),
  })

  const hotelAsianParkDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelAsianPark({ mediaMap, author: demoAuthor }),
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

  const hotelMandawaVilasDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelMandawaVilas({ mediaMap, author: demoAuthor }),
  })

  const hotelMiddlePathDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelMiddlePath({ mediaMap, author: demoAuthor }),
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

  const hotelThriveDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: hotelThrive({ mediaMap, author: demoAuthor }),
  })

  const kalopaniGuestHouseDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: kalopaniGuestHouse({ mediaMap, author: demoAuthor }),
  })

  const kenilworthInternationalDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: kenilworthInternational({ mediaMap, author: demoAuthor }),
  })

  const lallujiLuxeDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: lallujiLuxe({ mediaMap, author: demoAuthor }),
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

  const mountainLodgesDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: mountainLodges({ mediaMap, author: demoAuthor }),
  })

  const nakselUrbanHotelDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: nakselUrbanHotel({ mediaMap, author: demoAuthor }),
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

  const rajLeelaHeritageResortDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: rajLeelaHeritageResort({ mediaMap, author: demoAuthor }),
  })

  const regentaResortDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: regentaResort({ mediaMap, author: demoAuthor }),
  })

  const rkpoGreenResortDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: rkpoGreenResort({ mediaMap, author: demoAuthor }),
  })

  const royalGashoDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: royalGasho({ mediaMap, author: demoAuthor }),
  })

  const samyaeResortDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: samyaeResort({ mediaMap, author: demoAuthor }),
  })

  const spiritVillageLodgeDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: spiritVillageLodge({ mediaMap, author: demoAuthor }),
  })

  const theMandoreDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: theMandore({ mediaMap, author: demoAuthor }),
  })

  const theSierraDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: theSierra({ mediaMap, author: demoAuthor }),
  })

  const woodrockHotelDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: woodrockHotel({ mediaMap, author: demoAuthor }),
  })

  const yangkhilResortDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: yangkhilResort({ mediaMap, author: demoAuthor }),
  })

  const yunamCampDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: yunamCamp({ mediaMap, author: demoAuthor }),
  })

  const zhideychenBoutiqueHotelDoc = await payload.create({
    collection: 'hotels',
    depth: 0,
    draft: false,
    context: req.context,
    data: zhideychenBoutiqueHotel({ mediaMap, author: demoAuthor }),
  })



  return {
    hotelsMap: {
      'bar-peepal-resort': barPeepalResortDoc,
      'baranda-restro': barandaRestroDoc,
      'bhotekoshi-heli-resort': bhotekoshiHeliResortDoc,
      'brahma-horizon-hotel': brahmaHorizonHotelDoc,
      'cavalry-villa-bikaner': cavalryVillaBikanerDoc,
      'delhi-dreams': delhiDreamsDoc,
      'druk-resort': drukResortDoc,
      'famous-farm-nuwakot': famousFarmNuwakotDoc,
      'fort-villa': fortVillaDoc,
      'fossil-resort': fossilResortDoc,
      'grand-dolphin': grandDolphinDoc,
      'gua-homestay': guaHomestayDoc,
      'holiday-inn-agra': holidayInnAgraDoc,
      'hor-cottages': horCottagesDoc,
      'hotel-asian-park': hotelAsianParkDoc,
      'hotel-curios': hotelCuriosDoc,
      'hotel-hill-crest': hotelHillCrestDoc,
      'hotel-ibex': hotelIbexDoc,
      'hotel-keylinga-inn ': hotelKeylingaInnDoc,
      'hotel-leh-plaza': hotelLehPlazaDoc,
      'hotel-mandawa-vilas': hotelMandawaVilasDoc,
      'hotel-middle-path': hotelMiddlePathDoc,
      'hotel-namra': hotelNamraDoc,
      'hotel-potala': hotelPotalaDoc,
      'hotel-shangbar': hotelShangbarDoc,
      'hotel-thrive': hotelThriveDoc,
      'kalopani-guest-house': kalopaniGuestHouseDoc,
      'kenilworth-international': kenilworthInternationalDoc,
      'lalluji-luxe': lallujiLuxeDoc,
      'mandalchan-hotel': mandalchanHotelDoc,
      'mountain-chalet': mountainChaletDoc,
      'mountain-lodges': mountainLodgesDoc,
      'naksel-urban-hotel': nakselUrbanHotelDoc,
      'padma-house': padmaHouseDoc,
      'pangong-vista-resort': pangongVistaResortDoc,
      'pc-palace': pCPalaceDoc,
      'rabsalchan-guest-house': rabsalchanGuestHouseDoc,
      'raj-leela-heritage-resort': rajLeelaHeritageResortDoc,
      'regenta-resort': regentaResortDoc,
      'rkpo-green-resort': rkpoGreenResortDoc,
      'royal-gasho': royalGashoDoc,
      'samyae-resort': samyaeResortDoc,
      'spirit-village-lodge': spiritVillageLodgeDoc,
      'the-mandore': theMandoreDoc,
      'the-sierra': theSierraDoc,
      'woodrock-hotel': woodrockHotelDoc,
      'yangkhil-resort': yangkhilResortDoc,
      'yunam-camp': yunamCampDoc,
      'zhideychen-boutique-hotel': zhideychenBoutiqueHotelDoc,
    },
  }
}


