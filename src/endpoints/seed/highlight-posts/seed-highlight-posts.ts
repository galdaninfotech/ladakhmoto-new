/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Payload, PayloadRequest } from 'payload'

import { acclimatization } from './acclimatization'
import { ajmerGhats } from './ajmer-ghats'
import { alchiMonastery } from './alchi-monastery'
import { amberFort } from './amber-fort'
import { annapurnaCircuit } from './annapurna-circuit'
import { annapurnaDhaulagiriViews } from './annapurna-dhaulagiri-views'
import { annapurnaRangeViews } from './annapurna-range-views'
import { aravalliRange } from './aravalli-range'
import { aryanValley } from './aryan-valley'
import { atalTunnel } from './atal-tunnel'
import { baltiCulture } from './balti-culture'
import { baralachalaPass } from './baralachala-pass'
import { beniRiverConfluence } from './beni-river-confluence'
import { besisaharValley } from './besisahar-valley'
import { bikeHandover } from './bike-handover'
import { blueCityPanoramas } from './blue-city-panoramas'
import { bumthangCulturalValley } from './bumthang-cultural-valley'
import { burningLake } from './burning-lake'
import { chameVillage } from './chame-village'
import { chamjeGorge } from './chamje-gorge'
import { changlaPass } from './changla-pass'
import { changthangPlateau } from './changthang-plateau'
import { cheleLaPass } from './chele-la-pass'
import { chitwanNationalPark } from './chitwan-national-park'
import { chomolhariViews } from './chomolhari-views'
import { cityPalace } from './city-palace'
import { dalLake } from './dal-lake'
import { delhiSightseeing } from './delhi-sightseeing'
import { diskitMonastery } from './diskit-monastery'
import { dochulaPass } from './dochula-pass'
import { drangDrungGlacier } from './drang-drung-glacier'
import { drass } from './drass'
import { drukgyelDzongRuins } from './drukgyel-dzong-ruins'
import { farewellDinner } from './farewell-dinner'
import { fatehpurSikri } from './fatehpur-sikri'
import { fotulaPass } from './fotula-pass'
import { gangteyMonastery } from './gangtey-monastery'
import { gataLoops } from './gata-loops'
import { goldenCity } from './golden-city'
import { gonboRangjon } from './gonbo-rangjon'
import { hadimbaTemple } from './hadimba-temple'
import { hallOfFame } from './hall-of-fame'
import { hanleObservatory } from './hanle-observatory'
import { havelis } from './havelis'
import { hawaMahal } from './hawa-mahal'
import { hemisMonastery } from './hemis-monastery'
import { hunderSandDunes } from './hunder-sand-dunes'
import { indoPakBorderThang } from './indo-pak-border-thang'
import { indusValley } from './indus-valley'
import { jakarDzong } from './jakar-dzong'
import { jambayLhakhang } from './jambay-lhakhang'
import { jantarMantar } from './jantar-mantar'
import { jispa } from './jispa'
import { junagarhFort } from './junagarh-fort'
import { kaliGandakiGorge } from './kali-gandaki-gorge'
import { kalopaniVillage } from './kalopani-village'
import { kargilWarMemorial } from './kargil-war-memorial'
import { karniMataTemple } from './karni-mata-temple'
import { karshaMonastery } from './karsha-monastery'
import { keylong } from './keylong'
import { khardonglaPass } from './khardongla-pass'
import { kulekhaniReservoir } from './kulekhani-reservoir'
import { kumbhalgarhFort } from './kumbhalgarh-fort'
import { kumbhalgarhWildlifeSanctuary } from './kumbhalgarh-wildlife-sanctuary'
import { kyichuLhakhang } from './kyichu-lhakhang'
import { lakePichola } from './lake-pichola'
import { lamayuruMonastery } from './lamayuru-monastery'
import { lawalaPass } from './lawala-pass'
import { lehMarket } from './leh-market'
import { lehPalace } from './leh-palace'
import { magneticHill } from './magnetic-hill'
import { mallRoad } from './mall-road'
import { mandawaTownWalk } from './mandawa-town-walk'
import { mangdeChhuGorgeViews } from './mangde-chhu-gorge-views'
import { mehrangarhFort } from './mehrangarh-fort'
import { memorialChortens } from './memorial-chortens'
import { moChhuPhoChhuRivers } from './mo-chhu-pho-chhu-rivers'
import { motithangTakinPreserve } from './motithang-takin-preserve'
import { mughalGardens } from './mughal-gardens'
import { muktinathTemple } from './muktinath-temple'
import { mustangValley } from './mustang-valley'
import { namkilaPass } from './namkila-pass'
import { nationalMuseumOfBhutan } from './national-museum-of-bhutan'
import { nerak } from './nerak'
import { nomadicVillageKorzok } from './nomadic-village-korzok'
import { nuwakotFort } from './nuwakot-fort'
import { offroading } from './offroading'
import { padum } from './padum'
import { pangongLake } from './pangong-lake'
import { paroDzong } from './paro-dzong'
import { paroInternationalAirport } from './paro-international-airport'
import { patharSahib } from './pathar-sahib'
import { pelelaPass } from './pelela-pass'
import { pensilaPass } from './pensila-pass'
import { phobjikhaValley } from './phobjikha-valley'
import { phuktalMonastery } from './phuktal-monastery'
import { pinkCity } from './pink-city'
import { pugaValley } from './puga-valley'
import { punakhaDzong } from './punakha-dzong'
import { punakhaValley } from './punakha-valley'
import { pushkarLake } from './pushkar-lake'
import { ranchoSchool } from './rancho-school'
import { remoteVillageHanle } from './remote-village-hanle'
import { rinpungDzong } from './rinpung-dzong'
import { royalHeritageMuseum } from './royal-heritage-museum'
import { sajjangarhMonsoonPalace } from './sajjangarh-monsoon-palace'
import { sangam } from './sangam'
import { shantiStupa } from './shanti-stupa'
import { sheyPalace } from './shey-palace'
import { shinkulaPass } from './shinkula-pass'
import { shyokRiver } from './shyok-river'
import { sonmarg } from './sonmarg'
import { stongdeyMonastery } from './stongdey-monastery'
import { suruValley } from './suru-valley'
import { taglanglaPass } from './taglangla-pass'
import { tajMahal } from './taj-mahal'
import { tangValley } from './tang-valley'
import { temisghamVillage } from './temisgham-village'
import { thamelMarket } from './thamel-market'
import { tharDesert } from './thar-desert'
import { thikseyMonastery } from './thiksey-monastery'
import { thimphuSightseeing } from './thimphu-sightseeing'
import { tigerNestMonastery } from './tiger-nest-monastery'
import { trishuli } from './trishuli'
import { trongsa } from './trongsa'
import { tsokarLake } from './tsokar-lake'
import { tsomoririLake } from './tsomoriri-lake'
import { turtukVillage } from './turtuk-village'
import { umlinglaPass } from './umlingla-pass'
import { uravVillage } from './ura-village'
import { yotongLaPass } from './yotong-la-pass'
import { yotonglaPelelaPasses } from './yotongla-pelela-passes'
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

  const ajmerGhatsDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: ajmerGhats({ mediaMap, author: demoAuthor }),
  })

  const alchiMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: alchiMonastery({ mediaMap, author: demoAuthor }),
  })

  const amberFortDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: amberFort({ mediaMap, author: demoAuthor }),
  })

  const annapurnaCircuitDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: annapurnaCircuit({ mediaMap, author: demoAuthor }),
  })

  const annapurnaDhaulagiriViewsDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: annapurnaDhaulagiriViews({ mediaMap, author: demoAuthor }),
  })

  const annapurnaRangeViewsDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: annapurnaRangeViews({ mediaMap, author: demoAuthor }),
  })

  const aravalliRangeDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: aravalliRange({ mediaMap, author: demoAuthor }),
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

  const beniRiverConfluenceDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: beniRiverConfluence({ mediaMap, author: demoAuthor }),
  })

  const besisaharValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: besisaharValley({ mediaMap, author: demoAuthor }),
  })

  const bikeHandoverDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: bikeHandover({ mediaMap, author: demoAuthor }),
  })

  const blueCityPanoramasDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: blueCityPanoramas({ mediaMap, author: demoAuthor }),
  })

  const bumthangCulturalValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: bumthangCulturalValley({ mediaMap, author: demoAuthor }),
  })

  const burningLakeDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: burningLake({ mediaMap, author: demoAuthor }),
  })

  const chameVillageDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: chameVillage({ mediaMap, author: demoAuthor }),
  })

  const chamjeGorgeDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: chamjeGorge({ mediaMap, author: demoAuthor }),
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

  const cheleLaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: cheleLaPass({ mediaMap, author: demoAuthor }),
  })

  const chitwanNationalParkDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: chitwanNationalPark({ mediaMap, author: demoAuthor }),
  })

  const chomolhariViewsDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: chomolhariViews({ mediaMap, author: demoAuthor }),
  })

  const cityPalaceDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: cityPalace({ mediaMap, author: demoAuthor }),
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

  const dochulaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: dochulaPass({ mediaMap, author: demoAuthor }),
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

  const drukgyelDzongRuinsDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: drukgyelDzongRuins({ mediaMap, author: demoAuthor }),
  })

  const farewellDinnerDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: farewellDinner({ mediaMap, author: demoAuthor }),
  })

  const fatehpurSikriDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: fatehpurSikri({ mediaMap, author: demoAuthor }),
  })

  const fotulaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: fotulaPass({ mediaMap, author: demoAuthor }),
  })

  const gangteyMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: gangteyMonastery({ mediaMap, author: demoAuthor }),
  })

  const gataLoopsDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: gataLoops({ mediaMap, author: demoAuthor }),
  })

  const goldenCityDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: goldenCity({ mediaMap, author: demoAuthor }),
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

  const havelisDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: havelis({ mediaMap, author: demoAuthor }),
  })

  const hawaMahalDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: hawaMahal({ mediaMap, author: demoAuthor }),
  })

  const hemisMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: hemisMonastery({ mediaMap, author: demoAuthor }),
  })

  const hunderSandDunesDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: hunderSandDunes({ mediaMap, author: demoAuthor }),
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

  const jakarDzongDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: jakarDzong({ mediaMap, author: demoAuthor }),
  })

  const jambayLhakhangDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: jambayLhakhang({ mediaMap, author: demoAuthor }),
  })

  const jantarMantarDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: jantarMantar({ mediaMap, author: demoAuthor }),
  })

  const jispaDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: jispa({ mediaMap, author: demoAuthor }),
  })

  const junagarhFortDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: junagarhFort({ mediaMap, author: demoAuthor }),
  })

  const kaliGandakiGorgeDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: kaliGandakiGorge({ mediaMap, author: demoAuthor }),
  })

  const kalopaniVillageDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: kalopaniVillage({ mediaMap, author: demoAuthor }),
  })

  const kargilWarMemorialDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: kargilWarMemorial({ mediaMap, author: demoAuthor }),
  })

  const karniMataTempleDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: karniMataTemple({ mediaMap, author: demoAuthor }),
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

  const kulekhaniReservoirDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: kulekhaniReservoir({ mediaMap, author: demoAuthor }),
  })

  const kumbhalgarhFortDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: kumbhalgarhFort({ mediaMap, author: demoAuthor }),
  })

  const kumbhalgarhWildlifeSanctuaryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: kumbhalgarhWildlifeSanctuary({ mediaMap, author: demoAuthor }),
  })

  const kyichuLhakhangDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: kyichuLhakhang({ mediaMap, author: demoAuthor }),
  })

  const lakePicholaDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: lakePichola({ mediaMap, author: demoAuthor }),
  })

  const lamayuruMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: lamayuruMonastery({ mediaMap, author: demoAuthor }),
  })

  const lawalaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: lawalaPass({ mediaMap, author: demoAuthor }),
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

  const mandawaTownWalkDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: mandawaTownWalk({ mediaMap, author: demoAuthor }),
  })

  const mangdeChhuGorgeViewsDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: mangdeChhuGorgeViews({ mediaMap, author: demoAuthor }),
  })

  const mehrangarhFortDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: mehrangarhFort({ mediaMap, author: demoAuthor }),
  })

  const memorialChortensDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: memorialChortens({ mediaMap, author: demoAuthor }),
  })

  const moChhuPhoChhuRiversDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: moChhuPhoChhuRivers({ mediaMap, author: demoAuthor }),
  })

  const motithangTakinPreserveDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: motithangTakinPreserve({ mediaMap, author: demoAuthor }),
  })

  const mughalGardensDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: mughalGardens({ mediaMap, author: demoAuthor }),
  })

  const muktinathTempleDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: muktinathTemple({ mediaMap, author: demoAuthor }),
  })

  const mustangValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: mustangValley({ mediaMap, author: demoAuthor }),
  })

  const namkilaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: namkilaPass({ mediaMap, author: demoAuthor }),
  })

  const nationalMuseumOfBhutanDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: nationalMuseumOfBhutan({ mediaMap, author: demoAuthor }),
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

  const nuwakotFortDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: nuwakotFort({ mediaMap, author: demoAuthor }),
  })

  const offroadingDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: offroading({ mediaMap, author: demoAuthor }),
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

  const paroDzongDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: paroDzong({ mediaMap, author: demoAuthor }),
  })

  const paroInternationalAirportDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: paroInternationalAirport({ mediaMap, author: demoAuthor }),
  })

  const patharSahibDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: patharSahib({ mediaMap, author: demoAuthor }),
  })

  const pelelaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: pelelaPass({ mediaMap, author: demoAuthor }),
  })

  const pensilaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: pensilaPass({ mediaMap, author: demoAuthor }),
  })

  const phobjikhaValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: phobjikhaValley({ mediaMap, author: demoAuthor }),
  })

  const phuktalMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: phuktalMonastery({ mediaMap, author: demoAuthor }),
  })

  const pinkCityDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: pinkCity({ mediaMap, author: demoAuthor }),
  })

  const pugaValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: pugaValley({ mediaMap, author: demoAuthor }),
  })

  const punakhaDzongDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: punakhaDzong({ mediaMap, author: demoAuthor }),
  })

  const punakhaValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: punakhaValley({ mediaMap, author: demoAuthor }),
  })

  const pushkarLakeDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: pushkarLake({ mediaMap, author: demoAuthor }),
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

  const rinpungDzongDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: rinpungDzong({ mediaMap, author: demoAuthor }),
  })

  const royalHeritageMuseumDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: royalHeritageMuseum({ mediaMap, author: demoAuthor }),
  })

  const sajjangarhMonsoonPalaceDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: sajjangarhMonsoonPalace({ mediaMap, author: demoAuthor }),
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

  const tajMahalDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: tajMahal({ mediaMap, author: demoAuthor }),
  })

  const tangValleyDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: tangValley({ mediaMap, author: demoAuthor }),
  })

  const temisghamVillageDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: temisghamVillage({ mediaMap, author: demoAuthor }),
  })

  const thamelMarketDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: thamelMarket({ mediaMap, author: demoAuthor }),
  })

  const tharDesertDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: tharDesert({ mediaMap, author: demoAuthor }),
  })

  const thikseyMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: thikseyMonastery({ mediaMap, author: demoAuthor }),
  })

  const thimphuSightseeingDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: thimphuSightseeing({ mediaMap, author: demoAuthor }),
  })

  const tigerNestMonasteryDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: tigerNestMonastery({ mediaMap, author: demoAuthor }),
  })

  const trishuliDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: trishuli({ mediaMap, author: demoAuthor }),
  })

  const trongsaDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: trongsa({ mediaMap, author: demoAuthor }),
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

  const uravVillageDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: uravVillage({ mediaMap, author: demoAuthor }),
  })

  const yotongLaPassDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: yotongLaPass({ mediaMap, author: demoAuthor }),
  })

  const yotonglaPelelaPassesDoc = await payload.create({
    collection: 'highlights',
    depth: 0,
    draft: false,
    context: req.context,
    data: yotonglaPelelaPasses({ mediaMap, author: demoAuthor }),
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
      'ajmer-ghats': ajmerGhatsDoc,
      'alchi-monastery': alchiMonasteryDoc,
      'amber-fort': amberFortDoc,
      'annapurna-circuit': annapurnaCircuitDoc,
      'annapurna-dhaulagiri-views': annapurnaDhaulagiriViewsDoc,
      'annapurna-range-views': annapurnaRangeViewsDoc,
      'aravalli-range': aravalliRangeDoc,
      'aryan-valley': aryanValleyDoc,
      'atal-tunnel': atalTunnelDoc,
      'balti-culture': baltiCultureDoc,
      'baralachala-pass': baralachalaPassDoc,
      'beni-river-confluence': beniRiverConfluenceDoc,
      'besisahar-valley': besisaharValleyDoc,
      'bike-handover': bikeHandoverDoc,
      'blue-city-panoramas': blueCityPanoramasDoc,
      'bumthang-cultural-valley': bumthangCulturalValleyDoc,
      'burning-lake': burningLakeDoc,
      'chame-village': chameVillageDoc,
      'chamje-gorge': chamjeGorgeDoc,
      'changla-pass': changlaPassDoc,
      'changthang-plateau': changthangPlateauDoc,
      'chele-la-pass': cheleLaPassDoc,
      'chitwan-national-park': chitwanNationalParkDoc,
      'chomolhari-views': chomolhariViewsDoc,
      'city-palace': cityPalaceDoc,
      'dal-lake': dalLakeDoc,
      'delhi-sightseeing': delhiSightseeingDoc,
      'diskit-monastery': diskitMonasteryDoc,
      'dochula-pass': dochulaPassDoc,
      'drang-drung-glacier': drangDrungGlacierDoc,
      'drass': drassDoc,
      'drukgyel-dzong-ruins': drukgyelDzongRuinsDoc,
      'farewell-dinner': farewellDinnerDoc,
      'fatehpur-sikri': fatehpurSikriDoc,
      'fotula-pass': fotulaPassDoc,
      'gangtey-monastery': gangteyMonasteryDoc,
      'gata-loops': gataLoopsDoc,
      'golden-city': goldenCityDoc,
      'gonbo-rangjon': gonboRangjonDoc,
      'hadimba-temple': hadimbaTempleDoc,
      'hall-of-fame': hallOfFameDoc,
      'hanle-observatory': hanleObservatoryDoc,
      'havelis': havelisDoc,
      'hawa-mahal': hawaMahalDoc,
      'hemis-monastery': hemisMonasteryDoc,
      'hunder-sand-dunes': hunderSandDunesDoc,
      'indo-pak-border-thang': indoPakBorderThangDoc,
      'indus-valley': indusValleyDoc,
      'jakar-dzong': jakarDzongDoc,
      'jambay-lhakhang': jambayLhakhangDoc,
      'jantar-mantar': jantarMantarDoc,
      'jispa': jispaDoc,
      'junagarh-fort': junagarhFortDoc,
      'kali-gandaki-gorge': kaliGandakiGorgeDoc,
      'kalopani-village': kalopaniVillageDoc,
      'kargil-war-memorial': kargilWarMemorialDoc,
      'karni-mata-temple': karniMataTempleDoc,
      'karsha-monastery': karshaMonasteryDoc,
      'keylong': keylongDoc,
      'khardongla-pass': khardonglaPassDoc,
      'kulekhani-reservoir': kulekhaniReservoirDoc,
      'kumbhalgarh-fort': kumbhalgarhFortDoc,
      'kumbhalgarh-wildlife-sanctuary': kumbhalgarhWildlifeSanctuaryDoc,
      'kyichu-lhakhang': kyichuLhakhangDoc,
      'lake-pichola': lakePicholaDoc,
      'lamayuru-monastery': lamayuruMonasteryDoc,
      'lawala-pass': lawalaPassDoc,
      'leh-market': lehMarketDoc,
      'leh-palace': lehPalaceDoc,
      'magnetic-hill': magneticHillDoc,
      'mall-road': mallRoadDoc,
      'mandawa-town-walk': mandawaTownWalkDoc,
      'mangde-chhu-gorge-views': mangdeChhuGorgeViewsDoc,
      'mehrangarh-fort': mehrangarhFortDoc,
      'memorial-chortens': memorialChortensDoc,
      'mo-chhu-pho-chhu-rivers': moChhuPhoChhuRiversDoc,
      'motithang-takin-preserve': motithangTakinPreserveDoc,
      'mughal-gardens': mughalGardensDoc,
      'muktinath-temple': muktinathTempleDoc,
      'mustang-valley': mustangValleyDoc,
      'namkila-pass': namkilaPassDoc,
      'national-museum-of-bhutan': nationalMuseumOfBhutanDoc,
      'nerak': nerakDoc,
      'nomadic-village-korzok': nomadicVillageKorzokDoc,
      'nuwakot-fort': nuwakotFortDoc,
      'offroading': offroadingDoc,
      'padum': padumDoc,
      'pangong-lake': pangongLakeDoc,
      'paro-dzong': paroDzongDoc,
      'paro-international-airport': paroInternationalAirportDoc,
      'pathar-sahib': patharSahibDoc,
      'pelela-pass': pelelaPassDoc,
      'pensila-pass': pensilaPassDoc,
      'phobjikha-valley': phobjikhaValleyDoc,
      'phuktal-monastery': phuktalMonasteryDoc,
      'pink-city': pinkCityDoc,
      'puga-valley': pugaValleyDoc,
      'punakha-dzong': punakhaDzongDoc,
      'punakha-valley': punakhaValleyDoc,
      'pushkar-lake': pushkarLakeDoc,
      'rancho-school': ranchoSchoolDoc,
      'remote-village-hanle': remoteVillageHanleDoc,
      'rinpung-dzong': rinpungDzongDoc,
      'royal-heritage-museum': royalHeritageMuseumDoc,
      'sajjangarh-monsoon-palace': sajjangarhMonsoonPalaceDoc,
      'sangam': sangamDoc,
      'shanti-stupa': shantiStupaDoc,
      'shey-palace': sheyPalaceDoc,
      'shinkula-pass': shinkulaPassDoc,
      'shyok-river': shyokRiverDoc,
      'sonmarg': sonmargDoc,
      'stongdey-monastery': stongdeyMonasteryDoc,
      'suru-valley': suruValleyDoc,
      'taglangla-pass': taglanglaPassDoc,
      'taj-mahal': tajMahalDoc,
      'tang-valley': tangValleyDoc,
      'temisgham-village': temisghamVillageDoc,
      'thamel-market': thamelMarketDoc,
      'thar-desert': tharDesertDoc,
      'thiksey-monastery': thikseyMonasteryDoc,
      'thimphu-sightseeing': thimphuSightseeingDoc,
      'tiger-nest-monastery': tigerNestMonasteryDoc,
      'trishuli': trishuliDoc,
      'trongsa': trongsaDoc,
      'tsokar-lake': tsokarLakeDoc,
      'tsomoriri-lake': tsomoririLakeDoc,
      'turtuk-village': turtukVillageDoc,
      'umlingla-pass': umlinglaPassDoc,
      'ura-village': uravVillageDoc,
      'yotong-la-pass': yotongLaPassDoc,
      'yotongla-pelela-passes': yotonglaPelelaPassesDoc,
      'zangla': zanglaDoc,
      'zanskar-river': zanskarRiverDoc,
      'zojila-pass': zojilaPassDoc,
    },
  }
}
