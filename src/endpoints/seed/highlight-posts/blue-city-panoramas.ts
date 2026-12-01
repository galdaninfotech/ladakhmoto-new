
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const blueCityPanoramas: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Blue City Panoramas',
        slug: 'blue-city-panoramas',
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
                                text: 'Breathtaking views of Rajasthan\'s iconic Blue City',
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
                                text: 'The Blue City panoramas offer spectacular views of Jodhpur\'s famous blue-painted houses clustered beneath the mighty Mehrangarh Fort. From elevated viewpoints, visitors can admire the maze of narrow streets, traditional architecture and vibrant rooftops that give Jodhpur its distinctive character and timeless charm.',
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
                image: mediaMap['blue-city-panoramas-gallery-image-1.webp'],
                caption: 'Blue City Panoramas Gallery Image 1',
            },
            {
                image: mediaMap['blue-city-panoramas-gallery-image-2.webp'],
                caption: 'Blue City Panoramas Gallery Image 2',
            },
            {
                image: mediaMap['blue-city-panoramas-gallery-image-3.webp'],
                caption: 'Blue City Panoramas Gallery Image 3',
            },
            {
                image: mediaMap['blue-city-panoramas-gallery-image-4.webp'],
                caption: 'Blue City Panoramas Gallery Image 4',
            },
            {
                image: mediaMap['blue-city-panoramas-gallery-image-5.webp'],
                caption: 'Blue City Panoramas Gallery Image 5',
            },
            {
                image: mediaMap['blue-city-panoramas-gallery-image-6.webp'],
                caption: 'Blue City Panoramas Gallery Image 6',
            },
            {
                image: mediaMap['blue-city-panoramas-gallery-image-7.webp'],
                caption: 'Blue City Panoramas Gallery Image 7',
            },
            {
                image: mediaMap['blue-city-panoramas-gallery-image-8.webp'],
                caption: 'Blue City Panoramas Gallery Image 8',
            },
            {
                image: mediaMap['blue-city-panoramas-gallery-image-9.webp'],
                caption: 'Blue City Panoramas Gallery Image 9',
            },
            {
                image: mediaMap['blue-city-panoramas-gallery-image-10.webp'],
                caption: 'Blue City Panoramas Gallery Image 10',
            },
        ],
    }
}
