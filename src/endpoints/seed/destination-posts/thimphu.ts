/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
  mediaMap: Record<string, any>
  author: User
}

export const thimphu: (args: PostArgs) => RequiredDataFromCollectionSlug<'destinations'> = ({
  mediaMap,
  author,
}) => {
  return {
    slug: 'thimphu',
    _status: 'published',
    authors: [author],
    subTitle: 'The Cultural and Spiritual Heart of Bhutan',
    heroImage: mediaMap['thimphu-slide.webp'],
    description: {
      root: {
        type: 'root',
        format: '',
        indent: 0,
        version: 1,

        children: [
          {
            tag: 'h3',
            type: 'heading',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'The Cultural and Spiritual Heart of Bhutan',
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
                text: 'Nestled in a beautiful valley along the Wang Chhu River, Thimphu is the capital and largest city of Bhutan, offering a fascinating blend of traditional Himalayan culture and modern Bhutanese life. Surrounded by forested mountains and scenic landscapes, the city is known for its magnificent monasteries, historic fortresses, colourful markets and distinctive Bhutanese architecture.',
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
                text: 'Unlike most capital cities, Thimphu retains a peaceful atmosphere and strong connection to its cultural heritage. From the magnificent Buddha Dordenma overlooking the valley to the historic Tashichho Dzong and traditional handicraft markets, the city offers visitors a wonderful opportunity to experience the spiritual, cultural and everyday life of Bhutan.',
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
                text: 'Top Attractions in Thimphu',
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
                    text: 'Buddha Dordenma:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Visit one of the world's largest Buddha statues, standing approximately 51 metres tall on a hill overlooking Thimphu Valley. The magnificent golden statue offers spectacular panoramic views and is an important Buddhist landmark.",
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
                    text: 'Tashichho Dzong:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Explore this impressive fortress monastery situated along the Wang Chhu River. Known for its beautiful traditional architecture, intricate woodwork and colourful courtyards, it serves as an important religious and administrative centre of Bhutan.',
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
                    text: 'National Memorial Chorten:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Discover this prominent Buddhist monument built in memory of Bhutan's third king, Jigme Dorji Wangchuck. The white stupa is an important place of daily worship, attracting monks and local residents who gather to pray and circumambulate.",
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
                    text: 'Dochula Pass:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Experience this spectacular mountain pass situated at approximately 3,100 metres above sea level, connecting Thimphu with Punakha. The pass is famous for its 108 memorial chortens, colourful prayer flags and breathtaking views of the Himalayan mountain range.',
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
                    text: 'Motithang Takin Preserve:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Visit this wildlife reserve dedicated to protecting Bhutan's national animal, the Takin. Surrounded by beautiful forest landscapes, it offers an opportunity to observe this unusual Himalayan animal.",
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
                    text: 'Folk Heritage Museum:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Discover traditional Bhutanese rural life through an authentic three-storey farmhouse showcasing household objects, agricultural tools, traditional architecture and cultural practices.',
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
                    text: 'National Textile Museum:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Explore Bhutan's rich textile heritage and traditional weaving techniques, featuring beautiful examples of the country's distinctive clothing and intricate fabrics.",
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
                    text: 'Changangkha Lhakhang:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Visit one of Thimphu's oldest temples, perched on a hill overlooking the valley. The monastery is an important spiritual destination for local families and is renowned for its traditional Buddhist architecture.",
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
                value: 9,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Simtokha Dzong:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Explore one of Bhutan's oldest fortresses, built in the 17th century. Known for its historical importance, religious artwork and traditional architecture, it is an important landmark near Thimphu.",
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
                value: 10,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Centenary Farmers Market:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Experience one of the city's liveliest traditional markets, where local farmers and traders sell fresh produce, spices, traditional foods and handmade products.",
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
                value: 11,
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Clock Tower Square:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Discover a popular gathering place in the heart of Thimphu, featuring traditional Bhutanese architectural elements, fountains, cafés and colourful prayer wheels.',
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
                    text: 'Motorcycling:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Experience scenic motorcycle rides through Bhutan's winding mountain roads, passing traditional villages, forested hills, river valleys and spectacular Himalayan viewpoints.",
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
                    text: 'Mountain Pass Exploration:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Ride towards Dochula Pass and enjoy breathtaking views of snow-covered Himalayan peaks, colourful prayer flags and beautiful mountain landscapes.',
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
                    text: 'Cultural Exploration:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: " Discover Bhutan's Buddhist traditions, ancient monasteries, traditional architecture and distinctive way of life through the city's cultural landmarks.",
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
                    text: 'Photography:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Capture magnificent views of Thimphu Valley, traditional fortresses, Buddhist monuments, colourful prayer flags and the surrounding Himalayan landscapes.',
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
                    text: 'Nature Walks:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Explore peaceful forest trails and scenic viewpoints around the valley, enjoying the fresh mountain air and beautiful natural surroundings.',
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
                    text: 'Local Cuisine:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Experience authentic Bhutanese food, including Ema Datshi, Kewa Datshi, Phaksha Paa, Jasha Maru and traditional red rice.',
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
                    text: 'Shopping:',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: ' Explore traditional handicraft shops and local markets offering Bhutanese textiles, handmade paper, wooden crafts, prayer flags and cultural souvenirs.',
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
                text: ' The nearest international airport is Paro International Airport, located approximately 50 km from Thimphu. Regular flights connect Paro with selected destinations in India and other Asian countries. From the airport, travellers can reach Thimphu through a scenic mountain road journey of approximately 1–1.5 hours, depending on road conditions.',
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
                text: " Thimphu is connected to Bhutan's major towns through a network of well-maintained mountain highways. Travellers entering Bhutan overland from India can access the country through the Phuentsholing border crossing and continue towards Thimphu via scenic mountain roads. The journey offers beautiful views of forested hills, river valleys and traditional Bhutanese settlements.",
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
                text: 'Permits',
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
                text: 'International travellers visiting Thimphu generally require a valid Bhutanese visa, except for Indian, Bangladeshi and Maldivian nationals, who follow separate entry procedures.',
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
                text: 'Visa Requirements:',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' Most international visitors must obtain a Bhutanese visa through the official tourism system or an authorised travel operator before travelling. Indian nationals require an entry permit, which can be obtained through the designated immigration process.',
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
                text: 'Sustainable Development Fee (SDF):',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: " International visitors are generally required to pay Bhutan's Sustainable Development Fee, subject to applicable rates and exemptions.",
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
                text: 'Road Travel Permits:',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' Travellers planning to explore destinations beyond their permitted travel areas may require additional route permits or authorisations. Motorcycle travellers should also confirm applicable vehicle entry requirements before departure.',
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
                text: 'Permit requirements, fees and entry regulations are subject to change, so travellers should verify the latest information before planning their journey.',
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
                text: "Discover Thimphu – where ancient Buddhist traditions, magnificent monasteries and breathtaking Himalayan landscapes come together to offer an authentic experience of Bhutan's unique cultural heritage.",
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
      description: 'Thimphu - The Cultural and Spiritual Heart of Bhutan',
      image: mediaMap['thimphu-slide.webp'],
      title: 'Thimphu | Vista Journeys',
    },
    relatedPosts: [],
    title: 'Thimphu',
  }
}
