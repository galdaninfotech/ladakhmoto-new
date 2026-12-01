
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const kaliGandakiGorge: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Kali Gandaki Gorge',
        slug: 'kali-gandaki-gorge',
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
                                text: 'A spectacular Himalayan gorge carved by the mighty Kali Gandaki River.',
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
                                text: 'The Kali Gandaki Gorge is one of the world\'s deepest river gorges, cutting through the Himalayas between the towering Annapurna and Dhaulagiri ranges. Known for its dramatic cliffs, rugged terrain and breathtaking mountain scenery, the gorge offers an unforgettable riding experience through one of Nepal\'s most spectacular landscapes.',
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
                image: mediaMap['kali-gandaki-gorge-gallery-image-1.webp'],
                caption: 'Kali Gandaki Gorge Gallery Image 1',
            },
            {
                image: mediaMap['kali-gandaki-gorge-gallery-image-2.webp'],
                caption: 'Kali Gandaki Gorge Gallery Image 2',
            },
            {
                image: mediaMap['kali-gandaki-gorge-gallery-image-3.webp'],
                caption: 'Kali Gandaki Gorge Gallery Image 3',
            },
            {
                image: mediaMap['kali-gandaki-gorge-gallery-image-4.webp'],
                caption: 'Kali Gandaki Gorge Gallery Image 4',
            },
            {
                image: mediaMap['kali-gandaki-gorge-gallery-image-5.webp'],
                caption: 'Kali Gandaki Gorge Gallery Image 5',
            },
            {
                image: mediaMap['kali-gandaki-gorge-gallery-image-6.webp'],
                caption: 'Kali Gandaki Gorge Gallery Image 6',
            },
            {
                image: mediaMap['kali-gandaki-gorge-gallery-image-7.webp'],
                caption: 'Kali Gandaki Gorge Gallery Image 7',
            },
            {
                image: mediaMap['kali-gandaki-gorge-gallery-image-8.webp'],
                caption: 'Kali Gandaki Gorge Gallery Image 8',
            },
            {
                image: mediaMap['kali-gandaki-gorge-gallery-image-9.webp'],
                caption: 'Kali Gandaki Gorge Gallery Image 9',
            },
            {
                image: mediaMap['kali-gandaki-gorge-gallery-image-10.webp'],
                caption: 'Kali Gandaki Gorge Gallery Image 10',
            },
        ],
    }
}
