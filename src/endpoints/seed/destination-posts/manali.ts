/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const Manali: (args: PostArgs) => RequiredDataFromCollectionSlug<'destinations'> = ({
  mediaMap,
  author,
}) => {
  return {
    slug: 'manali',
    _status: 'published',
    authors: [author],
    subTitle: 'A Gateway to the Majestic Himalayas',
    heroImage: mediaMap['manali-slide.webp'],
    description: {
      root: {
        type: 'root',
        format: '',
        indent: 0,
        version: 1,

        children: [
          {
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: "Nestled in the beautiful Kullu Valley of Himachal Pradesh, Manali is a popular Himalayan destination surrounded by snow-capped mountains, dense pine forests, apple orchards and the flowing Beas River. Known for its scenic beauty, adventure activities and vibrant mountain culture, Manali is also the starting point for some of India's most spectacular road journeys. For motorcycle travellers, it serves as the gateway to Lahaul, Spiti and the legendary Manali–Leh Highway.",
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            tag: 'h2',
            type: 'heading',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Top Attractions in Manali',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },

          {
            tag: 'ul',
            type: 'list',
            start: 1,
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                type: 'listitem',
                value: 1,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Hadimba Devi Temple:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Set amidst a beautiful forest of towering deodar trees, this historic 16th-century temple is dedicated to Goddess Hadimba. Its distinctive wooden architecture and peaceful surroundings make it one of Manali's most iconic landmarks.",
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 2,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Solang Valley:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Located just outside Manali, Solang Valley is famous for its mountain scenery and adventure activities. Visitors can enjoy paragliding, skiing, ropeway rides and spectacular views of the surrounding peaks.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 3,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Old Manali:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Known for its traditional wooden houses, narrow lanes, riverside cafés and relaxed atmosphere, Old Manali offers a different experience from the busy main town.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 4,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Vashisht Village:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Famous for its ancient temples and natural hot water springs, Vashisht is a peaceful village overlooking the Beas Valley and a popular place to experience local culture.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 5,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Manu Temple:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Located in Old Manali, this traditional stone-and-wood temple is dedicated to Sage Manu. It holds religious significance and is closely associated with the legend behind Manali's name.",
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 6,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Rohtang Pass:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " A spectacular high-altitude mountain pass connecting the Kullu Valley with Lahaul. Surrounded by glaciers, snow-covered peaks and dramatic landscapes, it is one of the region's most famous attractions. Access is subject to seasonal road conditions and permits.",
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 7,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Naggar Castle:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Located in the nearby village of Naggar, this historic castle showcases traditional Himalayan architecture, intricate woodwork and beautiful views across the Kullu Valley.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 8,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Beas River:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Flowing through Manali, the Beas River adds to the town's natural beauty. Its scenic banks are popular for leisurely walks, photography and adventure activities such as river rafting in suitable conditions.",
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },
            ],
            listType: 'bullet',
            direction: null,
            textFormat: 1,
          },

          {
            tag: 'h2',
            type: 'heading',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Adventure and Activities',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },

          {
            tag: 'ul',
            type: 'list',
            start: 1,
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                type: 'listitem',
                value: 1,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Motorbiking:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Ride through winding mountain roads, forested valleys and scenic Himalayan routes, with Manali serving as the starting point for unforgettable journeys towards Ladakh and Spiti.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 2,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Paragliding:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Experience the thrill of flying above the mountains and valleys of Solang, enjoying panoramic views of the surrounding Himalayan landscape.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 3,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'River Rafting:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Enjoy an exciting rafting experience on the Beas River, navigating its flowing rapids under the guidance of trained professionals.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 4,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Trekking:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Explore beautiful mountain trails leading to alpine meadows, glacial lakes and panoramic viewpoints, including popular routes towards Jogini Falls and Bhrigu Lake.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 5,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Skiing and Snow Activities:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' During winter, the surrounding slopes become popular destinations for skiing and other snow-based activities.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 6,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Nature Walks:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Discover the peaceful forests, riverside paths and traditional settlements around Manali while enjoying the fresh mountain air.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },
            ],
            listType: 'bullet',
            direction: null,
            textFormat: 1,
          },

          {
            tag: 'h2',
            type: 'heading',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Cultural Insights',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },

          {
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: "Manali is part of the culturally rich Kullu Valley, often known as the Valley of Gods because of its strong traditions of local deity worship. Hindu temples, traditional wooden architecture, village festivals and colourful celebrations form an important part of local life. The region is also known for its handicrafts, woollen products and traditional Himachali cuisine. Visitors can experience the area's cultural heritage through its temples, villages, local markets and annual celebrations such as the Hadimba Devi Fair and Kullu Dussehra.",
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            tag: 'h2',
            type: 'heading',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Best Time to Visit',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },

          {
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'The best time to visit Manali is from ',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },

              {
                mode: 'normal',
                text: 'March to June',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' for pleasant weather, sightseeing and outdoor adventures. ',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },

              {
                mode: 'normal',
                text: 'September to November',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' offers clearer mountain views and a quieter atmosphere after the monsoon season. December to February is ideal for travellers looking for snowfall and winter activities. For motorcycle journeys towards Ladakh and Lahaul, the summer months are generally preferred, depending on highway conditions.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            tag: 'h2',
            type: 'heading',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'How to Reach Manali',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },

          {
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'By Air:',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' The nearest airport is Kullu–Manali Airport at Bhuntar, approximately 50 km from Manali. Taxis are available from the airport to reach the town.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 1,
          },

          {
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'By Road:',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' Manali is well connected by road to Delhi, Chandigarh, Shimla and other major North Indian cities. Regular private and government-operated buses, including Volvo services, are available from Delhi and Chandigarh.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 1,
          },

          {
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'By Motorcycle:',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' Manali is one of the most popular starting points for Himalayan motorcycle expeditions. Riders can travel towards Jispa, Keylong and Leh via the Manali–Leh Highway, or explore the scenic routes of Spiti Valley. The journey offers spectacular mountain passes, river valleys, high-altitude lakes and some of the most memorable riding landscapes in the Indian Himalayas.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 1,
          },
        ],
        direction: null,
      },
    },
    meta: {
      description: 'Manali - A Gateway to the Majestic Himalayas',
      image: mediaMap['manali-slide.webp'],
      title: 'Manali | Vista Journeys',
    },
    relatedPosts: [],
    title: 'Manali',
  }
}
