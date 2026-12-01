
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const kumbhalgarhWildlifeSanctuary: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Kumbhalgarh Wildlife Sanctuary',
        slug: 'kumbhalgarh-wildlife-sanctuary',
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
                                text: 'A vast wilderness nestled in the ancient Aravalli Hills.',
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
                                text: 'Kumbhalgarh Wildlife Sanctuary stretches across the rugged Aravalli Range, surrounding the historic Kumbhalgarh Fort. Known for its dense forests, rocky hills and diverse wildlife, the sanctuary is home to leopards, wolves, sloth bears, antelopes and numerous bird species, offering a beautiful glimpse into Rajasthan\'s natural wilderness.',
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
                image: mediaMap['kumbhalgarh-wildlife-sanctuary-gallery-image-1.webp'],
                caption: 'Kumbhalgarh Wildlife Sanctuary Gallery Image 1',
            },
            {
                image: mediaMap['kumbhalgarh-wildlife-sanctuary-gallery-image-2.webp'],
                caption: 'Kumbhalgarh Wildlife Sanctuary Gallery Image 2',
            },
            {
                image: mediaMap['kumbhalgarh-wildlife-sanctuary-gallery-image-3.webp'],
                caption: 'Kumbhalgarh Wildlife Sanctuary Gallery Image 3',
            },
            {
                image: mediaMap['kumbhalgarh-wildlife-sanctuary-gallery-image-4.webp'],
                caption: 'Kumbhalgarh Wildlife Sanctuary Gallery Image 4',
            },
            {
                image: mediaMap['kumbhalgarh-wildlife-sanctuary-gallery-image-5.webp'],
                caption: 'Kumbhalgarh Wildlife Sanctuary Gallery Image 5',
            },
            {
                image: mediaMap['kumbhalgarh-wildlife-sanctuary-gallery-image-6.webp'],
                caption: 'Kumbhalgarh Wildlife Sanctuary Gallery Image 6',
            },
            {
                image: mediaMap['kumbhalgarh-wildlife-sanctuary-gallery-image-7.webp'],
                caption: 'Kumbhalgarh Wildlife Sanctuary Gallery Image 7',
            },
            {
                image: mediaMap['kumbhalgarh-wildlife-sanctuary-gallery-image-8.webp'],
                caption: 'Kumbhalgarh Wildlife Sanctuary Gallery Image 8',
            },
            {
                image: mediaMap['kumbhalgarh-wildlife-sanctuary-gallery-image-9.webp'],
                caption: 'Kumbhalgarh Wildlife Sanctuary Gallery Image 9',
            },
            {
                image: mediaMap['kumbhalgarh-wildlife-sanctuary-gallery-image-10.webp'],
                caption: 'Kumbhalgarh Wildlife Sanctuary Gallery Image 10',
            },
        ],
    }
}
