
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const annapurnaCircuit: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Annapurna Circuit',
        slug: 'annapurna-circuit',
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
                                text: "One of the world's most spectacular trekking routes, offering breathtaking Himalayan landscapes, traditional villages and dramatic mountain passes.",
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
                                text: "The Annapurna Circuit is a legendary trekking route in Nepal that winds through the Annapurna mountain range, crossing diverse landscapes, remote villages and deep river valleys. The journey's highlight is Thorong La Pass (5,416 m), one of the world's highest trekking passes. Along the way, travellers experience stunning Himalayan views, Buddhist monasteries and the rich culture of local mountain communities.",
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
                image: mediaMap['annapurna-circuit-gallery-image-1.webp'],
                caption: 'Annapurna Circuit Gallery Image 1',
            },
            {
                image: mediaMap['annapurna-circuit-gallery-image-2.webp'],
                caption: 'Annapurna Circuit Gallery Image 2',
            },
            {
                image: mediaMap['annapurna-circuit-gallery-image-3.webp'],
                caption: 'Annapurna Circuit Gallery Image 3',
            },
            {
                image: mediaMap['annapurna-circuit-gallery-image-4.webp'],
                caption: 'Annapurna Circuit Gallery Image 4',
            },
            {
                image: mediaMap['annapurna-circuit-gallery-image-5.webp'],
                caption: 'Annapurna Circuit Gallery Image 5',
            },
            {
                image: mediaMap['annapurna-circuit-gallery-image-6.webp'],
                caption: 'Annapurna Circuit Gallery Image 6',
            },
            {
                image: mediaMap['annapurna-circuit-gallery-image-7.webp'],
                caption: 'Annapurna Circuit Gallery Image 7',
            },
            {
                image: mediaMap['annapurna-circuit-gallery-image-8.webp'],
                caption: 'Annapurna Circuit Gallery Image 8',
            },
            {
                image: mediaMap['annapurna-circuit-gallery-image-9.webp'],
                caption: 'Annapurna Circuit Gallery Image 9',
            },
            {
                image: mediaMap['annapurna-circuit-gallery-image-10.webp'],
                caption: 'Annapurna Circuit Gallery Image 10',
            },
        ],
    }
}
