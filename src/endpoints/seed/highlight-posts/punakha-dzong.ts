
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
}

export const punakhaDzong: (args: PostArgs) => RequiredDataFromCollectionSlug<'highlights'> = ({ mediaMap, author }) => {
    return {
        title: 'Punakha Dzong',
        slug: 'punakha-dzong',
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
                                text: 'Bhutan\'s most beautiful fortress, set at the meeting of two rivers.',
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
                                text: 'Punakha Dzong is one of Bhutan\'s most magnificent and historically significant fortress monasteries, situated at the confluence of the Pho Chhu and Mo Chhu rivers. Dating back to the 17th century, it is renowned for its stunning Bhutanese architecture, intricate woodwork and beautiful surroundings, making it a must-visit cultural landmark.',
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
                image: mediaMap['punakha-dzong-gallery-image-1.webp'],
                caption: 'Punakha Dzong Gallery Image 1',
            },
            {
                image: mediaMap['punakha-dzong-gallery-image-2.webp'],
                caption: 'Punakha Dzong Gallery Image 2',
            },
            {
                image: mediaMap['punakha-dzong-gallery-image-3.webp'],
                caption: 'Punakha Dzong Gallery Image 3',
            },
            {
                image: mediaMap['punakha-dzong-gallery-image-4.webp'],
                caption: 'Punakha Dzong Gallery Image 4',
            },
            {
                image: mediaMap['punakha-dzong-gallery-image-5.webp'],
                caption: 'Punakha Dzong Gallery Image 5',
            },
            {
                image: mediaMap['punakha-dzong-gallery-image-6.webp'],
                caption: 'Punakha Dzong Gallery Image 6',
            },
            {
                image: mediaMap['punakha-dzong-gallery-image-7.webp'],
                caption: 'Punakha Dzong Gallery Image 7',
            },
            {
                image: mediaMap['punakha-dzong-gallery-image-8.webp'],
                caption: 'Punakha Dzong Gallery Image 8',
            },
            {
                image: mediaMap['punakha-dzong-gallery-image-9.webp'],
                caption: 'Punakha Dzong Gallery Image 9',
            },
            {
                image: mediaMap['punakha-dzong-gallery-image-10.webp'],
                caption: 'Punakha Dzong Gallery Image 10',
            },
        ],
    }
}
