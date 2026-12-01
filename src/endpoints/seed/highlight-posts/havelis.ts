
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const havelis: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Havelis',
        slug: 'havelis',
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
                                text: 'The magnificent painted mansions of Rajasthan\'s Shekhawati region.',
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
                                text: 'Mandawa is famous for its beautifully decorated havelis, showcasing the artistic and architectural heritage of Rajasthan\'s Shekhawati region. Adorned with intricate frescoes, colourful paintings and elaborate carvings, these historic mansions reflect the wealth and lifestyle of wealthy merchant families from centuries past, making Mandawa an open-air art gallery.',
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
                image: mediaMap['havelis-gallery-image-1.webp'],
                caption: 'Havelis Gallery Image 1',
            },
            {
                image: mediaMap['havelis-gallery-image-2.webp'],
                caption: 'Havelis Gallery Image 2',
            },
            {
                image: mediaMap['havelis-gallery-image-3.webp'],
                caption: 'Havelis Gallery Image 3',
            },
            {
                image: mediaMap['havelis-gallery-image-4.webp'],
                caption: 'Havelis Gallery Image 4',
            },
            {
                image: mediaMap['havelis-gallery-image-5.webp'],
                caption: 'Havelis Gallery Image 5',
            },
            {
                image: mediaMap['havelis-gallery-image-6.webp'],
                caption: 'Havelis Gallery Image 6',
            },
            {
                image: mediaMap['havelis-gallery-image-7.webp'],
                caption: 'Havelis Gallery Image 7',
            },
            {
                image: mediaMap['havelis-gallery-image-8.webp'],
                caption: 'Havelis Gallery Image 8',
            },
            {
                image: mediaMap['havelis-gallery-image-9.webp'],
                caption: 'Havelis Gallery Image 9',
            },
            {
                image: mediaMap['havelis-gallery-image-10.webp'],
                caption: 'Havelis Gallery Image 10',
            },
        ],
    }
}
