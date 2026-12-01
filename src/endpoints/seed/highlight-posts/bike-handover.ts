
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const bikeHandover: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Bike Handover',
        slug: 'bike-handover',
        _status: 'published',
        intro: {
            root: {
                type: 'root',
                children: [
                    {
                        type: 'paragraph',
                        children: [
                            {
                                type: 'text',
                                text: 'Get ready to begin your Himalayan riding adventure',
                                version: 1,
                            },
                        ],
                        direction: 'ltr',
                        format: '',
                        indent: 0,
                        version: 1,
                    },
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                version: 1,
            },
        },
        description: {
            root: {
                type: 'root',
                children: [
                    {
                        type: 'paragraph',
                        children: [
                            {
                                type: 'text',
                                text: 'Meet our local team and collect your motorcycle for the journey ahead. We\'ll walk you through the bike\'s features, complete the necessary checks and provide a short briefing on riding procedures, safety guidelines and the tour itinerary before you hit the road.',
                                version: 1,
                            },
                        ],
                        direction: 'ltr',
                        format: '',
                        indent: 0,
                        version: 1,
                    },
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                version: 1,
            },
        },
        gallery: [
            {
                image: mediaMap['bike-handover-gallery-image-1.webp'],
                caption: 'Bike Handover Gallery Image 1',
            },
            {
                image: mediaMap['bike-handover-gallery-image-2.webp'],
                caption: 'Bike Handover Gallery Image 2',
            },
            {
                image: mediaMap['bike-handover-gallery-image-3.webp'],
                caption: 'Bike Handover Gallery Image 3',
            },
            {
                image: mediaMap['bike-handover-gallery-image-4.webp'],
                caption: 'Bike Handover Gallery Image 4',
            },
            {
                image: mediaMap['bike-handover-gallery-image-5.webp'],
                caption: 'Bike Handover Gallery Image 5',
            },
            {
                image: mediaMap['bike-handover-gallery-image-6.webp'],
                caption: 'Bike Handover Gallery Image 6',
            },
            {
                image: mediaMap['bike-handover-gallery-image-7.webp'],
                caption: 'Bike Handover Gallery Image 7',
            },
            {
                image: mediaMap['bike-handover-gallery-image-8.webp'],
                caption: 'Bike Handover Gallery Image 8',
            },
            {
                image: mediaMap['bike-handover-gallery-image-9.webp'],
                caption: 'Bike Handover Gallery Image 9',
            },
            {
                image: mediaMap['bike-handover-gallery-image-10.webp'],
                caption: 'Bike Handover Gallery Image 10',
            },
        ],
    }
}
