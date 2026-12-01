
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const royalHeritageMuseum: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Royal Heritage Museum',
        slug: 'royal-heritage-museum',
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
                                text: 'A fascinating glimpse into Bhutan\'s royal history and heritage.',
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
                                text: 'The Royal Heritage Museum, located within the historic Ta Dzong watchtower in Trongsa, showcases Bhutan\'s royal legacy and the history of the Wangchuck dynasty. Through historical artefacts, photographs, royal memorabilia and cultural exhibits, the museum offers visitors an insight into the country\'s monarchy and its rich heritage.',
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
                image: mediaMap['royal-heritage-museum-gallery-image-1.webp'],
                caption: 'Royal Heritage Museum Gallery Image 1',
            },
            {
                image: mediaMap['royal-heritage-museum-gallery-image-2.webp'],
                caption: 'Royal Heritage Museum Gallery Image 2',
            },
            {
                image: mediaMap['royal-heritage-museum-gallery-image-3.webp'],
                caption: 'Royal Heritage Museum Gallery Image 3',
            },
            {
                image: mediaMap['royal-heritage-museum-gallery-image-4.webp'],
                caption: 'Royal Heritage Museum Gallery Image 4',
            },
            {
                image: mediaMap['royal-heritage-museum-gallery-image-5.webp'],
                caption: 'Royal Heritage Museum Gallery Image 5',
            },
            {
                image: mediaMap['royal-heritage-museum-gallery-image-6.webp'],
                caption: 'Royal Heritage Museum Gallery Image 6',
            },
            {
                image: mediaMap['royal-heritage-museum-gallery-image-7.webp'],
                caption: 'Royal Heritage Museum Gallery Image 7',
            },
            {
                image: mediaMap['royal-heritage-museum-gallery-image-8.webp'],
                caption: 'Royal Heritage Museum Gallery Image 8',
            },
            {
                image: mediaMap['royal-heritage-museum-gallery-image-9.webp'],
                caption: 'Royal Heritage Museum Gallery Image 9',
            },
            {
                image: mediaMap['royal-heritage-museum-gallery-image-10.webp'],
                caption: 'Royal Heritage Museum Gallery Image 10',
            },
        ],
    }
}
