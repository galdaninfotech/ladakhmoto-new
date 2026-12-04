/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const srinagar: (args: PostArgs) => RequiredDataFromCollectionSlug<'destinations'> = ({
  mediaMap,
  author,
}) => {
  return {
    slug: 'srinagar',
    _status: 'published',
    authors: [author],
    subTitle: 'The Jewel of Kashmir',
    heroImage: mediaMap['srinagar-slide.webp'],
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
                text: "Surrounded by the majestic Himalayas and nestled along the banks of the Jhelum River, Srinagar is the summer capital of Jammu and Kashmir and one of India's most beautiful destinations. Famous for its picturesque Dal Lake, traditional houseboats, Mughal gardens and snow-capped mountain views, the city offers a unique blend of natural beauty, history and Kashmiri culture. For motorcycle travellers, Srinagar is also an important gateway to the spectacular Himalayan routes connecting Kashmir with Ladakh.",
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
                text: 'Top Attractions in Srinagar',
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
                    text: 'Dal Lake:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " The heart of Srinagar, Dal Lake is famous for its traditional houseboats, colourful shikaras and floating markets. Surrounded by mountains, it offers some of the city's most iconic views.",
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
                    text: 'Mughal Gardens:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Explore Srinagar's historic Mughal gardens, including Shalimar Bagh, Nishat Bagh and Chashme Shahi. Known for their terraced lawns, fountains, flowering plants and mountain views, these gardens reflect the elegance of Mughal landscape design.",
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
                    text: 'Shankaracharya Temple:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Situated on a hill overlooking Srinagar, this ancient temple offers panoramic views of Dal Lake and the surrounding city. It is an important religious and historical landmark.',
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
                    text: 'Hazratbal Shrine:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Located on the western shore of Dal Lake, this beautiful white-marble mosque is one of Kashmir's most important Islamic religious sites.",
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
                    text: 'Pari Mahal:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Also known as the Palace of Fairies, this historic terraced garden sits on the Zabarwan hillside and offers spectacular views of Dal Lake and Srinagar.',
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
                    text: 'Old Srinagar:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Discover the city's historic neighbourhoods, traditional wooden architecture, narrow streets, old mosques and bustling local markets.",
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
                    text: 'Nigeen Lake:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' A quieter alternative to Dal Lake, Nigeen Lake is known for its peaceful surroundings, houseboats and beautiful mountain reflections.',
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
                    text: 'Floating Vegetable Market:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Experience one of Srinagar's distinctive traditions at the early-morning floating market, where local vendors trade fresh vegetables from their wooden boats.",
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
                    text: 'Shikara Ride:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Enjoy a traditional wooden boat ride across Dal Lake, passing houseboats, floating gardens and scenic mountain landscapes.',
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
                    text: 'Motorbiking:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Explore the beautiful mountain roads around Kashmir and ride towards Sonamarg, Zoji La and the spectacular Srinagar–Leh Highway.',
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
                    text: 'Houseboat Stay:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Experience traditional Kashmiri hospitality by staying in a beautifully decorated houseboat on Dal Lake or Nigeen Lake.',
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
                    text: ' Discover scenic Himalayan trails around Srinagar, including routes towards the surrounding mountain meadows and viewpoints.',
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
                    text: 'Photography:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Capture the beauty of Dal Lake, traditional Kashmiri architecture, Mughal gardens and the dramatic Himalayan backdrop.',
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
                    text: 'Shopping:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Explore Srinagar's traditional markets for Kashmiri handicrafts, Pashmina shawls, carpets, papier-mâché products, saffron and dry fruits.",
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
                text: "Srinagar has a rich cultural heritage shaped by centuries of Kashmiri traditions, craftsmanship, architecture and religious influences. The city is particularly famous for its intricate woodwork, handwoven carpets, Pashmina shawls, papier-mâché art and traditional Kashmiri cuisine. Its historic mosques, shrines and temples reflect the region's diverse spiritual heritage. Visitors can experience local hospitality, enjoy traditional dishes such as Wazwan and Kahwa, and explore the distinctive lifestyle that makes Kashmir culturally unique.",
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
                text: 'The best time to visit Srinagar is from ',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },

              {
                mode: 'normal',
                text: 'March to October',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ', when the weather is generally pleasant and suitable for sightseeing and outdoor activities. Spring brings blooming flowers and gardens, while summer offers comfortable temperatures and beautiful views of Dal Lake. Autumn is particularly attractive for its golden Chinar trees and colourful landscapes. December to February is ideal for experiencing winter scenery and snowfall in and around the city.',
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
                text: 'How to Reach Srinagar',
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
                text: ' Srinagar International Airport connects the city with major Indian destinations, including Delhi, Mumbai and other metropolitan cities. Taxis and local transport are available from the airport.',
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
                text: ' Srinagar is well connected to Jammu and other parts of northern India through National Highway 44. The journey from Jammu passes through scenic mountain roads, tunnels and the beautiful Kashmir Valley.',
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
                text: ' Srinagar is one of the major starting and finishing points for Himalayan motorcycle expeditions. Riders can travel towards Leh via Sonamarg and Zoji La Pass, experiencing dramatic mountain landscapes, high-altitude roads and some of the most spectacular scenery in the Himalayas.',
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
      description: 'Srinagar - The Jewel of Kashmir',
      image: mediaMap['srinagar-slide.webp'],
      title: 'Srinagar | Vista Journeys',
    },
    relatedPosts: [],
    title: 'Srinagar',
  }
}
