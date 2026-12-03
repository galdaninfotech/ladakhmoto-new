/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const tajMahal: (args: PostArgs) => RequiredDataFromCollectionSlug<'destinations'> = ({
  mediaMap,
  author,
}) => {
  return {
    slug: 'taj-mahal',
    _status: 'published',
    authors: [author],
    subTitle: 'The Timeless Symbol of Love',
    heroImage: mediaMap['taj-mahal-slide.webp'],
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
                text: "The Taj Mahal, located on the banks of the Yamuna River in Agra, Uttar Pradesh, is one of the world's most celebrated architectural masterpieces and a UNESCO World Heritage Site. Built by Mughal Emperor Shah Jahan in memory of his beloved wife Mumtaz Mahal, this magnificent white marble mausoleum is widely regarded as one of the greatest symbols of love. Completed in the 17th century, the monument showcases extraordinary Mughal architecture, intricate marble craftsmanship and perfectly symmetrical gardens. Its breathtaking beauty, fascinating history and romantic legacy attract millions of visitors from around the world, making it an essential destination when exploring India's cultural heritage.",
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
                text: 'Top Attractions at the Taj Mahal:',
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
                    text: 'Main Mausoleum:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' The magnificent central structure is the heart of the Taj Mahal, featuring a grand white marble dome, elegant minarets and intricately decorated walls. The interiors house the cenotaphs of Mumtaz Mahal and Shah Jahan.',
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
                    text: 'Charbagh Gardens:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Inspired by traditional Persian garden design, the beautifully landscaped gardens are divided into four sections by water channels and pathways. Their symmetrical layout creates a stunning approach towards the main mausoleum.',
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
                    text: 'Reflecting Pool:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Stretching along the central garden pathway, the long reflecting pool offers one of the most iconic views of the Taj Mahal, beautifully mirroring its white marble structure.',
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
                    text: 'Main Gateway:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' The impressive red sandstone entrance features intricate calligraphy and decorative details. It creates a dramatic first view of the Taj Mahal as visitors enter the complex.',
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
                    text: 'Marble Inlay Work:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' The monument is famous for its exquisite pietra dura craftsmanship, featuring colourful gemstones carefully embedded into white marble to create delicate floral patterns and artistic designs.',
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
                    text: 'Mosque and Guest House:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Located on either side of the main mausoleum, these matching red sandstone structures enhance the architectural symmetry of the complex. The western mosque remains an important place of worship.',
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
                    text: 'Yamuna River View:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " The northern side of the Taj Mahal overlooks the Yamuna River, adding to the monument's peaceful setting and scenic beauty.",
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
                    text: 'Sunrise and Sunset Views:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " The changing natural light transforms the appearance of the white marble throughout the day. Sunrise and sunset are particularly popular times for photography and experiencing the monument's beauty.",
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
                text: 'Adventure and Activities:',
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
                    text: 'Heritage Exploration:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Discover the fascinating history of the Mughal Empire and the extraordinary story behind the construction of the Taj Mahal.',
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
                    text: 'Photography:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Capture the monument from different viewpoints, particularly the iconic reflecting pool, grand entrance and surrounding gardens.',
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
                    text: 'Architectural Appreciation:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Explore the intricate marble carvings, symmetrical design, decorative calligraphy and precious stone inlay work that make the Taj Mahal an architectural masterpiece.',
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
                    text: 'Cultural Experiences:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Learn about traditional Mughal craftsmanship, marble artistry and the historical significance of one of India's most treasured monuments.",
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
                    text: 'Local Shopping:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Explore Agra's traditional markets for marble handicrafts, miniature Taj Mahal souvenirs, leather products and locally made textiles.",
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
                    text: 'Culinary Exploration:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Enjoy Agra's traditional Mughlai cuisine and local specialities, including the famous Agra Petha, a traditional sweet made from ash gourd.",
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
                text: 'How to Reach',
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
                text: " Agra has a domestic airport with limited commercial connectivity. Alternatively, travellers can fly into Delhi's Indira Gandhi International Airport and continue to Agra by road or train.",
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
                text: 'By Train:',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' Agra is well connected through its railway network, with regular trains from Delhi, Jaipur, Mumbai and other major Indian cities. Agra Cantt is the main railway station serving the city.',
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
                text: ' Agra is easily accessible through the Yamuna Expressway and other major highways. It is approximately 230 kilometres from Delhi and 240 kilometres from Jaipur, making it a convenient stop on a North Indian road trip or motorcycle adventure.',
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
                text: 'The best time to visit the Taj Mahal is from October to March, when the weather is relatively pleasant for exploring the monument and its gardens. Early mornings are particularly recommended for enjoying cooler temperatures, fewer crowds and beautiful sunrise views. The monument also offers a unique experience during the full moon night on designated dates, subject to official visiting regulations.',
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
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Discover the Taj Mahal – an extraordinary masterpiece of love, artistry and Mughal architecture that continues to inspire travellers from every corner of the world.',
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
        ],
        direction: null,
      },
    },
    meta: {
      description: 'Taj Mahal - The Timeless Symbol of Love',
      image: mediaMap['taj-mahal-slide.webp'],
      title: 'Taj Mahal | Vista Journeys',
    },
    relatedPosts: [],
    title: 'Taj Mahal',
  }
}
