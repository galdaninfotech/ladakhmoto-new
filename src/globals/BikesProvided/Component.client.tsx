import React from 'react'
import type { BikesProvided as BikesProvidedType } from '@/payload-types'
import { Media } from '@/components/Media'

export const BikesProvided: React.FC<{ bikesProvidedData: BikesProvidedType | undefined }> = ({
  bikesProvidedData,
}) => {
  const bikes = bikesProvidedData?.bikes ?? []

  if (bikes.length === 0) {
    return null
  }

  return (
    <div className="container mx-auto col-span-4 md:col-span-8 lg:col-span-9 mb-6 mt-8">
      <h2 className="mb-2 font-oswald uppercase text-foreground tracking-[2px] text-[1.25rem] font-normal leading-[1.5em] relative left-2.5 before:content-[''] before:bg-accent before:w-[5px] before:h-[18px] before:absolute before:bottom-[7px] before:-left-2.5">
        Bikes Provided
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-4">
        {bikes.map((bike, index) => (
          <div
            key={bike.id ?? index}
            className="rounded-xs border border-border bg-muted/30 overflow-hidden"
          >
            {typeof bike.image === 'object' && bike.image !== null && (
              <div className="aspect-[4/3] w-full overflow-hidden">
                <Media
                  resource={bike.image}
                  imgClassName="w-full h-full object-cover"
                  className="w-full h-full"
                />
              </div>
            )}
            <div className="p-3">
              <h3 className="font-oswald text-sm uppercase tracking-wider text-foreground">
                {bike.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
