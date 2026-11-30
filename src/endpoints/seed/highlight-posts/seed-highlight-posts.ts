
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Payload, PayloadRequest } from 'payload'

import { acclimatization } from './acclimatization'
import { alchiMonastery } from './alchi-monastery'
import { aryanValley } from './aryan-valley'
import { atalTunnel } from './atal-tunnel'
import { baltiCulture } from './balti-culture'
import { baralachalaPass } from './baralachala-pass'
import { changlaPass } from './changla-pass'
import { changthangPlateau } from './changthang-plateau'
import { dalLake } from './dal-lake'
import { delhiSightseeing } from './delhi-sightseeing'
import { diskitMonastery } from './diskit-monastery'
import { drangDrungGlacier } from './drang-drung-glacier'
import { drass } from './drass'
import { farewellDinner } from './farewell-dinner'
import { fotulaPass } from './fotula-pass'
import { gataLoops } from './gata-loops'
import { gonboRangjon } from './gonbo-rangjon'
import { hadimbaTemple } from './hadimba-temple'
import { hallOfFame } from './hall-of-fame'
import { hanleObservatory } from './hanle-observatory'
import { hemisMonastery } from './hemis-monastery'
import { hunderSandDunes } from './hunder-sand-dunes'
import { indoPakBorderThang } from './indo-pak-border-thang'
import { indusValley } from './indus-valley'
import { jispa } from './jispa'
import { kargilWarMemorial } from './kargil-war-memorial'
import { karshaMonastery } from './karsha-monastery'
import { keylong } from './keylong'
import { khardonglaPass } from './khardongla-pass'
import { lamayuruMonastery } from './lamayuru-monastery'
import { lehMarket } from './leh-market'
import { lehPalace } from './leh-palace'
import { magneticHill  } from './magnetic-hill'
import { mallRoad } from './mall-road'
import { mughalGardens } from './mughal-gardens'
import { namkilaPass } from './namkila-pass'
import { nerak } from './nerak'
import { nomadicVillageKorzok } from './nomadic-village-korzok'
import { padum } from './padum'
import { pangongLake } from './pangong-lake'
import { patharSahib } from './pathar-sahib'
import { pensilaPass } from './pensila-pass'
import { phuktalMonastery } from './phuktal-monastery'
import { pugaValley } from './puga-valley'
import { ranchoSchool } from './rancho-school'
import { remoteVillageHanle } from './remote-village-hanle'
import { sangam } from './sangam'
import { shantiStupa } from './shanti-stupa'
import { sheyPalace } from './shey-palace'
import { shinkulaPass } from './shinkula-pass'
import { shyokRiver } from './shyok-river'
import { sonmarg } from './sonmarg'
import { stongdeyMonastery } from './stongdey-monastery'
import { suruValley } from './suru-valley'
import { taglanglaPass } from './taglangla-pass'
import { temisghamVillage } from './temisgham-village'
import { thikseyMonastery } from './thiksey-monastery'
import { tsokarLake } from './tsokar-lake'
import { tsomoririLake } from './tsomoriri-lake'
import { turtukVillage } from './turtuk-village'
import { umlinglaPass } from './umlingla-pass'
import { zangla } from './zangla'
import { zanskarRiver } from './zanskar-river'
import { zojilaPass } from './zojila-pass'


export const seedHighlightPosts = async ({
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
  payload.logger.info(`— Seeding highlight posts...`)

  const acclimatizationDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: acclimatization({ mediaMap, author: demoAuthor }),
  })


  const alchiMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: alchiMonastery({ mediaMap, author: demoAuthor }),
  })

  const aryanValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: aryanValley({ mediaMap, author: demoAuthor }),
  })

  const atalTunnelDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: atalTunnel({ mediaMap, author: demoAuthor }),
  })

  const baltiCultureDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: baltiCulture({ mediaMap, author: demoAuthor }),
  })

  const baralachalaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: baralachalaPass({ mediaMap, author: demoAuthor }),
  })

  const changlaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: changlaPass({ mediaMap, author: demoAuthor }),
  })

  const changthangPlateauDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: changthangPlateau({ mediaMap, author: demoAuthor }),
  })

  const dalLakeDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: dalLake({ mediaMap, author: demoAuthor }),
  })

  const delhiSightseeingDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: delhiSightseeing({ mediaMap, author: demoAuthor }),
  })

  const diskitMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: diskitMonastery({ mediaMap, author: demoAuthor }),
  })

  const drangDrungGlacierDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: drangDrungGlacier({ mediaMap, author: demoAuthor }),
  })

  const drassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: drass({ mediaMap, author: demoAuthor }),
  })

  const farewellDinnerDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: farewellDinner({ mediaMap, author: demoAuthor }),
  })

  const fotulaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: fotulaPass({ mediaMap, author: demoAuthor }),
  })

  const gataLoopsDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: gataLoops({ mediaMap, author: demoAuthor }),
  })

  const gonboRangjonDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: gonboRangjon({ mediaMap, author: demoAuthor }),
  })

  const hadimbaTempleDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: hadimbaTemple({ mediaMap, author: demoAuthor }),
  })

  const hallOfFameDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: hallOfFame({ mediaMap, author: demoAuthor }),
  })

  const hanleObservatoryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: hanleObservatory({ mediaMap, author: demoAuthor }),
  })

  const hunderSandDunesDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: hunderSandDunes({ mediaMap, author: demoAuthor }),
  })

  const hemisMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: hemisMonastery({ mediaMap, author: demoAuthor }),
  })

  const indoPakBorderThangDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: indoPakBorderThang({ mediaMap, author: demoAuthor }),
  })

  const indusValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: indusValley({ mediaMap, author: demoAuthor }),
  })

  const jispaDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: jispa({ mediaMap, author: demoAuthor }),
  })

  const kargilWarMemorialDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: kargilWarMemorial({ mediaMap, author: demoAuthor }),
  })

  const karshaMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: karshaMonastery({ mediaMap, author: demoAuthor }),
  })

  const keylongDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: keylong({ mediaMap, author: demoAuthor }),
  })

  const khardonglaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: khardonglaPass({ mediaMap, author: demoAuthor }),
  })

  const lamayuruMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: lamayuruMonastery({ mediaMap, author: demoAuthor }),
  })

  const lehMarketDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: lehMarket({ mediaMap, author: demoAuthor }),
  })

  const lehPalaceDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: lehPalace({ mediaMap, author: demoAuthor }),
  })

  const magneticHillDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: magneticHill({ mediaMap, author: demoAuthor }),
  })

  const mallRoadDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: mallRoad({ mediaMap, author: demoAuthor }),
  })

  const mughalGardensDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: mughalGardens({ mediaMap, author: demoAuthor }),
  })

  const namkilaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: namkilaPass({ mediaMap, author: demoAuthor }),
  })

  const nerakDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: nerak({ mediaMap, author: demoAuthor }),
  })

  const nomadicVillageKorzokDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: nomadicVillageKorzok({ mediaMap, author: demoAuthor }),
  })

  const padumDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: padum({ mediaMap, author: demoAuthor }),
  })

  const pangongLakeDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: pangongLake({ mediaMap, author: demoAuthor }),
  })

  const patharSahibDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: patharSahib({ mediaMap, author: demoAuthor }),
  })

  const pensilaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: pensilaPass({ mediaMap, author: demoAuthor }),
  })

  const phuktalMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: phuktalMonastery({ mediaMap, author: demoAuthor }),
  })

  const pugaValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: pugaValley({ mediaMap, author: demoAuthor }),
  })

  const ranchoSchoolDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: ranchoSchool({ mediaMap, author: demoAuthor }),
  })

  const remoteVillageHanleDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: remoteVillageHanle({ mediaMap, author: demoAuthor }),
  })

  const sangamDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: sangam({ mediaMap, author: demoAuthor }),
  })

  const shantiStupaDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: shantiStupa({ mediaMap, author: demoAuthor }),
  })

  const sheyPalaceDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: sheyPalace({ mediaMap, author: demoAuthor }),
  })

  const shinkulaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: shinkulaPass({ mediaMap, author: demoAuthor }),
  })

  const shyokRiverDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: shyokRiver({ mediaMap, author: demoAuthor }),
  })

  const sonmargDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: sonmarg({ mediaMap, author: demoAuthor }),
  })

  const stongdeyMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: stongdeyMonastery({ mediaMap, author: demoAuthor }),
  })

  const suruValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: suruValley({ mediaMap, author: demoAuthor }),
  })

  const taglanglaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: taglanglaPass({ mediaMap, author: demoAuthor }),
  })

  const temisghamVillageDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: temisghamVillage({ mediaMap, author: demoAuthor }),
  })

  const thikseyMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: thikseyMonastery({ mediaMap, author: demoAuthor }),
  })

  const tsokarLakeDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: tsokarLake({ mediaMap, author: demoAuthor }),
  })

  const tsomoririLakeDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: tsomoririLake({ mediaMap, author: demoAuthor }),
  })

  const turtukVillageDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: turtukVillage({ mediaMap, author: demoAuthor }),
  })

  const umlinglaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: umlinglaPass({ mediaMap, author: demoAuthor }),
  })

  const zanglaDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: zangla({ mediaMap, author: demoAuthor }),
  })

  const zanskarRiverDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: zanskarRiver({ mediaMap, author: demoAuthor }),
  })

  const zojilaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: zojilaPass({ mediaMap, author: demoAuthor }),
  })


  return {
    highlightsMap: {
      'acclimatization': acclimatizationDoc,
      'alchi-monastery': alchiMonasteryDoc,
      'aryan-valley': aryanValleyDoc,
      'atal-tunnel': atalTunnelDoc,
      'balti-culture': baltiCultureDoc,
      'baralachala-pass': baralachalaPassDoc,
      'changla-pass': changlaPassDoc,
      'changthang-plateau': changthangPlateauDoc,
      'dal-lake': dalLakeDoc,
      'delhi-sightseeing': delhiSightseeingDoc,
      'diskit-monastery': diskitMonasteryDoc,
      'drang-drung-glacier': drangDrungGlacierDoc,
      'drass': drassDoc,
      'farewell-dinner': farewellDinnerDoc,
      'fotula-pass': fotulaPassDoc,
      'gata-loops': gataLoopsDoc,
      'gonbo-rangjon': gonboRangjonDoc,
      'hadimba-temple': hadimbaTempleDoc,
      'hall-of-fame': hallOfFameDoc,
      'hanle-observatory': hanleObservatoryDoc,
      'hemis-monastery': hemisMonasteryDoc,
      'hunder-sand-dunes': hunderSandDunesDoc,
      'indo-pak-border-thang': indoPakBorderThangDoc,
      'indus-valley': indusValleyDoc,
      'jispa': jispaDoc,
      'kargil-war-memorial': kargilWarMemorialDoc,
      'karsha-monastery': karshaMonasteryDoc,
      'keylong': keylongDoc,
      'khardongla-pass': khardonglaPassDoc,
      'lamayuru-monastery': lamayuruMonasteryDoc,
      'leh-market': lehMarketDoc,
      'leh-palace': lehPalaceDoc,
      'magnetic-hill': magneticHillDoc,
      'mall-road': mallRoadDoc,
      'mughal-gardens': mughalGardensDoc,
      'namkila-pass': namkilaPassDoc,
      'nerak': nerakDoc,
      'nomadic-village-korzok': nomadicVillageKorzokDoc,
      'padum': padumDoc,
      'pangong-lake': pangongLakeDoc,
      'pathar-sahib': patharSahibDoc,
      'pensila-pass': pensilaPassDoc,
      'phuktal-monastery': phuktalMonasteryDoc,
      'puga-valley': pugaValleyDoc,
      'rancho-school': ranchoSchoolDoc,
      'remote-village-hanle': remoteVillageHanleDoc,
      'sangam': sangamDoc,
      'shanti-stupa': shantiStupaDoc,
      'shey-palace': sheyPalaceDoc,
      'shinkula-pass': shinkulaPassDoc,
      'shyok-river': shyokRiverDoc,
      'sonmarg': sonmargDoc,
      'stongdey-monastery': stongdeyMonasteryDoc,
      'suru-valley': suruValleyDoc,
      'taglangla-pass': taglanglaPassDoc,
      'temisgham-village': temisghamVillageDoc,
      'thiksey-monastery': thikseyMonasteryDoc,
      'tsokar-lake': tsokarLakeDoc,
      'tsomoriri-lake': tsomoririLakeDoc,
      'turtuk-village': turtukVillageDoc,
      'umlingla-pass': umlinglaPassDoc,
      'zangla': zanglaDoc,
      'zanskar-river': zanskarRiverDoc,
      'zojila-pass': zojilaPassDoc,
    }
  }
}
