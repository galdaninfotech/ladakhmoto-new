
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const nationalMuseumOfBhutan: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'National Museum of Bhutan',
        slug: 'national-museum-of-bhutan',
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
                                text: 'A window into Bhutan\'s rich history and cultural heritage',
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
                                text: 'The National Museum of Bhutan is housed in the historic Ta Dzong, a former watchtower overlooking Paro Dzong. The museum showcases an impressive collection of traditional art, ancient artefacts, religious objects, textiles and historical exhibits, offering visitors a deeper understanding of Bhutan\'s culture and traditions.',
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
                image: mediaMap['national-museum-of-bhutan-gallery-image-1.webp'],
                caption: 'National Museum of Bhutan Gallery Image 1',
            },
            {
                image: mediaMap['national-museum-of-bhutan-gallery-image-2.webp'],
                caption: 'National Museum of Bhutan Gallery Image 2',
            },
            {
                image: mediaMap['national-museum-of-bhutan-gallery-image-3.webp'],
                caption: 'National Museum of Bhutan Gallery Image 3',
            },
            {
                image: mediaMap['national-museum-of-bhutan-gallery-image-4.webp'],
                caption: 'National Museum of Bhutan Gallery Image 4',
            },
            {
                image: mediaMap['national-museum-of-bhutan-gallery-image-5.webp'],
                caption: 'National Museum of Bhutan Gallery Image 5',
            },
            {
                image: mediaMap['national-museum-of-bhutan-gallery-image-6.webp'],
                caption: 'National Museum of Bhutan Gallery Image 6',
            },
            {
                image: mediaMap['national-museum-of-bhutan-gallery-image-7.webp'],
                caption: 'National Museum of Bhutan Gallery Image 7',
            },
            {
                image: mediaMap['national-museum-of-bhutan-gallery-image-8.webp'],
                caption: 'National Museum of Bhutan Gallery Image 8',
            },
            {
                image: mediaMap['national-museum-of-bhutan-gallery-image-9.webp'],
                caption: 'National Museum of Bhutan Gallery Image 9',
            },
            {
                image: mediaMap['national-museum-of-bhutan-gallery-image-10.webp'],
                caption: 'National Museum of Bhutan Gallery Image 10',
            },
        ],
    }
}
