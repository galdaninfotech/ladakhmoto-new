import React from 'react'
import { BikesProvided } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { BikesProvided as BikesProvidedType } from '@/payload-types'

async function BikesProvidedComponent() {
  const bikesProvidedData = (await getCachedGlobal('bikesProvided', 1)()) as
    | BikesProvidedType
    | null

  return <BikesProvided bikesProvidedData={bikesProvidedData ?? undefined} />
}

export default BikesProvidedComponent
