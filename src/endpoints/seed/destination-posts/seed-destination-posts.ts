 
 
 
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Payload, PayloadRequest } from 'payload'

import { agra } from './agra'
import { bikaner } from './bikaner'
import { disketVillage } from './disket-village'
import { hanleVillage } from './hanle-village'
import { hunderVillage } from './hunder-village'
import { jaipur } from './jaipur'
import { jaisalmer } from './jaisalmer'
import { Jispa } from './jispa'
import { jodhpur } from './jodhpur'
import { Kalopani } from './kalopani'
import { kargil } from './kargil'
import { Karsha } from './karsha'
import { kathmandu } from './kathmandu'
import { lamayuruMonastery } from './lamayuru-monastery'
import { lehCity } from './leh-city'
import { Manali } from './manali'
import { Manang } from './manang'
import { mandawa } from './mandawa'
import { mustangValley } from './mustang-valley'
import { newDelhi } from './new-delhi'
import { nubraValley } from './nubra-valley'
import { padum } from './padum'
import { pangongLake } from './pangong-lake'
import { paro } from './paro'
import { phobjikhaValley } from './phobjikha-valley'
import { pokhara } from './pokhara'
import { punakha } from './punakha'
import { shantiStupa } from './shanti-stupa'
import { sonmarg } from './sonmarg'
import { srinagar } from './srinagar'
import { tajMahal } from './taj-mahal'
import { thikseyMonastery } from './thiksey-monastery'
import { thimphu } from './thimphu'
import { Trongsa } from './trongsa'
import { tsokarLake } from './tsokar-lake'
import { tsomoririLake } from './tsomoriri-lake'
import { turtukVillage } from './turtuk-village'
import { udaipur } from './udaipur'
import { zanskarValley } from './zanskar-valley'

export const seedDestinationPosts = async ({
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
  payload.logger.info(`— Seeding destination posts...`)

  const agraDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: agra({ mediaMap, author: demoAuthor }),
  })

  const bikanerDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: bikaner({ mediaMap, author: demoAuthor }),
  })

  const disketVillageDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: disketVillage({ mediaMap, author: demoAuthor }),
  })

  const hanleVillageDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: hanleVillage({ mediaMap, author: demoAuthor }),
  })

  const hunderVillageDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: hunderVillage({ mediaMap, author: demoAuthor }),
  })

  const jaipurDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: jaipur({ mediaMap, author: demoAuthor }),
  })

  const jaisalmerDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: jaisalmer({ mediaMap, author: demoAuthor }),
  })

  const jispaDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: Jispa({ mediaMap, author: demoAuthor }),
  })

  const jodhpurDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: jodhpur({ mediaMap, author: demoAuthor }),
  })

  const kalopaniDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: Kalopani({ mediaMap, author: demoAuthor }),
  })

  const kargilDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: kargil({ mediaMap, author: demoAuthor }),
  })

  const karshaDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: Karsha({ mediaMap, author: demoAuthor }),
  })

  const kathmanduDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: kathmandu({ mediaMap, author: demoAuthor }),
  })

  const lamayuruMonasteryDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: lamayuruMonastery({ mediaMap, author: demoAuthor }),
  })

  const lehCityDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: lehCity({ mediaMap, author: demoAuthor }),
  })

  const manaliDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: Manali({ mediaMap, author: demoAuthor }),
  })

  const manangDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: Manang({ mediaMap, author: demoAuthor }),
  })

  const mandawaDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: mandawa({ mediaMap, author: demoAuthor }),
  })

  const mustangValleyDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: mustangValley({ mediaMap, author: demoAuthor }),
  })

  const newDelhiDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: newDelhi({ mediaMap, author: demoAuthor }),
  })

  const nubraValleyDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: nubraValley({ mediaMap, author: demoAuthor }),
  })

  const padumDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: padum({ mediaMap, author: demoAuthor }),
  })

  const pangongLakeDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: pangongLake({ mediaMap, author: demoAuthor }),
  })

  const paroDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: paro({ mediaMap, author: demoAuthor }),
  })

  const phobjikhaValleyDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: phobjikhaValley({ mediaMap, author: demoAuthor }),
  })

  const pokharaDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: pokhara({ mediaMap, author: demoAuthor }),
  })

  const punakhaDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: punakha({ mediaMap, author: demoAuthor }),
  })

  const shantiStupaDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: shantiStupa({ mediaMap, author: demoAuthor }),
  })

  const sonmargDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: sonmarg({ mediaMap, author: demoAuthor }),
  })

  const srinagarDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: srinagar({ mediaMap, author: demoAuthor }),
  })

  const tajMahalDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: tajMahal({ mediaMap, author: demoAuthor }),
  })

  const thikseyMonasteryDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: thikseyMonastery({ mediaMap, author: demoAuthor }),
  })

  const thimphuDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: thimphu({ mediaMap, author: demoAuthor }),
  })

  const trongsaDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: Trongsa({ mediaMap, author: demoAuthor }),
  })

  const tsokarLakeDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: tsokarLake({ mediaMap, author: demoAuthor }),
  })

  const tsomoririLakeDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: tsomoririLake({ mediaMap, author: demoAuthor }),
  })

  const turtukVillageDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: turtukVillage({ mediaMap, author: demoAuthor }),
  })

  const udaipurDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: udaipur({ mediaMap, author: demoAuthor }),
  })

  const zanskarValleyDoc = await payload.create({
    collection: 'destinations',
    depth: 0,
    draft: false,
    context: req.context,
    data: zanskarValley({ mediaMap, author: demoAuthor }),
  })

  return {
    agraDoc,
    bikanerDoc,
    disketVillageDoc,
    hanleVillageDoc,
    hunderVillageDoc,
    jaipurDoc,
    jaisalmerDoc,
    jispaDoc,
    jodhpurDoc,
    kalopaniDoc,
    kargilDoc,
    karshaDoc,
    kathmanduDoc,
    lamayuruMonasteryDoc,
    lehCityDoc,
    manaliDoc,
    manangDoc,
    mandawaDoc,
    mustangValleyDoc,
    newDelhiDoc,
    nubraValleyDoc,
    padumDoc,
    pangongLakeDoc,
    paroDoc,
    phobjikhaValleyDoc,
    pokharaDoc,
    punakhaDoc,
    shantiStupaDoc,
    sonmargDoc,
    srinagarDoc,
    tajMahalDoc,
    thikseyMonasteryDoc,
    thimphuDoc,
    trongsaDoc,
    tsokarLakeDoc,
    tsomoririLakeDoc,
    turtukVillageDoc,
    udaipurDoc,
    zanskarValleyDoc,
  }
}
