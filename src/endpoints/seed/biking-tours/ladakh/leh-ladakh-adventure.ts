/* eslint-disable @typescript-eslint/no-explicit-any */
import type { User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type PostArgs = {
    mediaMap: Record<string, any>
    author: User
    highlightsMap?: Record<string, any>
    hotelsMap?: Record<string, any>
    categoriesMap?: Record<string, any>
    locationsMap?: Record<string, any>
}

export const lehLadakhAdventure: (
    args: PostArgs,
) => RequiredDataFromCollectionSlug<'bikingAdventures'> = ({ mediaMap, author, highlightsMap, hotelsMap, categoriesMap, locationsMap }) => {
    return {
        slug: 'leh-ladakh-adventure',
        _status: 'published',
        authors: [author],
        location: [
            locationsMap?.['ladakh'],
        ].filter(Boolean),
        heroImage: mediaMap['leh-ladakh-adventure-slide.webp'],
        homeImage: mediaMap['leh-ladakh-adventure-home.webp'],
        duration: '11N/12D',
        distance: '1356',
        highestPeak: '19024',
        difficulty: 'hard',
        accommodation: ['hotel', 'resort'],
        meal: ['breakfast', 'dinner'],
        overviewImage: mediaMap['leh-ladakh-adventure-overview.webp'],
        overviewGallery: [
            { image: mediaMap['leh-ladakh-adventure-overview-gallery-image-1.webp'] },
            { image: mediaMap['leh-ladakh-adventure-overview-gallery-image-2.webp'] },
            { image: mediaMap['leh-ladakh-adventure-overview-gallery-image-3.webp'] },
            { image: mediaMap['leh-ladakh-adventure-overview-gallery-image-4.webp'] },
        ],
        overviewMap: "<iframe src=\"https://www.google.com/maps/d/embed?mid=1yjk3xvk1rSE6JEl_djaIKmLAcWceYr8&ehbc=2E312F\" width=\"640\" height=\"480\"></iframe>",
        overviewVideo: {
            url: "https://www.youtube.com/watch?v=G7a_tPbcELY",
            video: null
        },

        description: {
            root: {
                children: [
                    {
                        children: [
                            {
                                detail: 0,
                                format: 0,
                                mode: 'normal',
                                text: "The motorbiking tour itinerary is specially curated for our foreign clients to ensure they enjoy a seamless and worry-free experience throughout their journey. From the moment guests arrive in India until their safe return, they are taken care of with attentive hospitality, smooth transfers, and comprehensive support. This exceptional Ladakh Himalayan Adventure spans 11 nights and 12 days, featuring hand-picked accommodations, expert multilingual guides, and well-maintained Royal Enfield motorbikes. Guests will explore breathtaking landscapes, rich Tibetan Buddhist culture, and challenging high-altitude routes with thoughtfully planned acclimatization schedules and safety measures. Every detail, from permits to emergency protocols, is meticulously organized to provide a perfect blend of adventure, comfort, and cultural immersion for a truly memorable journey.",
                                type: 'text',
                                version: 1,
                            },
                        ],
                        direction: 'ltr',
                        format: '',
                        indent: 0,
                        type: 'paragraph',
                        version: 1,
                    },
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                type: 'root',
                version: 1,
            },
        },
        summary: {
            root: {
                children: [
                    {
                        children: [
                            {
                                detail: 0,
                                format: 0,
                                mode: 'normal',
                                text: 'Ladakh is an isolated region in northern India, bordered by Tibet and Kashmir, famed for dramatic mountain scenery and deep-rooted Tibetan Buddhist traditions. Guests encounter vast deserts at high altitude, sparkling lakes, prayer-flag adorned villages, and ancient monasteries perched on cliffs. Locals offer heartfelt hospitality - expect genuine warmth and chances for immersive experiences.',
                                type: 'text',
                                version: 1,
                            },
                        ],
                        direction: 'ltr',
                        format: '',
                        indent: 0,
                        type: 'paragraph',
                        version: 1,
                    },
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                type: 'root',
                version: 1,
            },
        },
        itineraries: [
            {
                title: 'Arrival in Delhi',
                highestPeak: '709',
                distance: '5',
                duration: '1-2',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day1.webp'],
                structuredHighlights: [
                    highlightsMap?.['delhi-sightseeing']?.id,
                ].filter(Boolean),
                activity: "acclimatization, rest and explore delhi",
                description:
                    "Welcome to India! After landing at Delhi's Indira Gandhi International Airport, guests are greeted by Ladakhmoto staff and transferred to a comfortable hotel in the city. Delhi is India's vibrant capital, offering a mix of ancient history and modern lifestyle. Most travelers rest after their flight, but those with extra energy can take guided walks around historic sites or sample local cuisine. All logistics for the next journey, including tickets and briefings, are handled by our team.",
                overnight: 'Hotel in Delhi',
                hotel: hotelsMap?.['delhi-dreams']?.id,
            },
            {
                title: 'Delhi to Leh by flight',
                highestPeak: '11000',
                distance: '644',
                duration: '1',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day2.webp'],
                structuredHighlights: [
                    highlightsMap?.['acclimatization']?.id,
                    highlightsMap?.['bike-checkup']?.id,
                    highlightsMap?.['bike-handover']?.id,
                ].filter(Boolean),
                activity: "Enjoy a spectacular flight over the Himalayas to Leh, followed by a hotel transfer and a day of rest and acclimatisation at 3,500 metres.",
                description:
                    'Today you embark on one of the most scenic flights in the world, soaring over the snow-capped Himalayan peaks to the town of Leh—the capital of Ladakh. Ladakh is a high-altitude region, meaning the air is thinner and the climate cooler than most are used to. Upon arrival (3,500 meters), acclimatization is critical. Guests settle into a well-located hotel and receive advice on avoiding altitude sickness: stay hydrated, keep activity light, and eat small, frequent meals. Our staff provides a briefing on Ladakh\'s unique culture, geography, and local customs.',
                overnight: 'Hotel in Leh',
                hotel: hotelsMap?.['hotel-leh-plaza']?.id,
            },
            {
                title: 'Local sightseeing',
                highestPeak: '11000',
                distance: '80',
                duration: '3-4',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day3.webp'],
                structuredHighlights: [
                    highlightsMap?.['thiksey-monastery']?.id,
                    highlightsMap?.['hemis-monastery']?.id,
                    highlightsMap?.['leh-palace']?.id,
                    highlightsMap?.['shanti-stupa']?.id,
                    highlightsMap?.['leh-city']?.id,
                ].filter(Boolean),
                activity: "Enjoy a gentle acclimatisation ride through Leh, visiting the iconic Hemis and Thiksey Monasteries while getting familiar with your bike and Himalayan roads.",
                description:
                    'Start your day with a healthy breakfast, followed by a gentle motorbike ride. This short route is specifically designed for acclimatization—no strenuous activity, just smooth roads and stunning scenery. Visit Hemis Monastery, famed for its annual festivals and Buddhist culture, then explore Thiksey Monastery with its impressive 12-story structure and giant Maitreya Buddha statue. The ride allows guests to get familiar with their bikes and Himalayan roads. In the evening, stroll Leh\'s peaceful bazaar for souvenirs and enjoy Ladakhi food at a recommended restaurant.',
                overnight: 'Hotel in Leh',
                hotel: hotelsMap?.['hotel-leh-plaza']?.id,
            },
            {
                title: 'Leh to Nubra valley via Khardongla Pass',
                highestPeak: '18380',
                distance: '140',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day4.webp'],
                structuredHighlights: [
                    highlightsMap?.['khardongla-pass']?.id,
                    highlightsMap?.['diskit-monastery']?.id,
                    highlightsMap?.['hunder-sand-dunes']?.id,
                ].filter(Boolean),
                activity: "Cross the spectacular Khardung La Pass into Nubra Valley, visiting Diskit Monastery and the famous Hunder Sand Dunes, home to the double-humped Bactrian camels.",
                description:
                    'This trip will take you to the highest point on the route, Khardung La (one of the highest passes in the world). After crossing the pass, you will ride towards the beautiful valley of Nubra. You can visit the Diskit Monastery, which has a large Maitreya Buddha statue. After that, you will continue your trip to the Hunder Sand Dunes, where you could ride camels that have two humps, known as Bactrian camels.',
                overnight: 'Hotel in Nubra valley',
                hotel: hotelsMap?.['hotel-hill-crest']?.id,
            },
            {
                title: 'Nubra valley to Turtuk village and back to Nubra',
                highestPeak: '9840',
                distance: '160',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day5.webp'],
                structuredHighlights: [
                    highlightsMap?.['turtuk-village']?.id,
                    highlightsMap?.['balti-culture']?.id,
                ].filter(Boolean),
                activity: "Ride to the remote border village of Turtuk, explore its unique Balti culture, interact with locals and discover picturesque apricot orchards before returning to Hunder.",
                description:
                    'Today, we will go on an excursion to Turtuk, a remote and isolated village located close to the protecetd India Pakistan border, which is culturally diverse. Turtuk portrays the vividness of esteemed culture of balti, which is quite different from rest of Ladakh. This part of the ride lets you explore the village, interact with locals, and savor the views of the Apricot orchid\'s farms before heading back to Hunder for an overnight stay',
                overnight: 'Hotel in Nubra valley',
                hotel: hotelsMap?.['hotel-hill-crest']?.id,
            },
            {
                title: 'Nubra valley to Pangong lake via Shayok valley',
                highestPeak: '14270',
                distance: '160',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day6.webp'],
                structuredHighlights: [
                    highlightsMap?.['shyok-river']?.id,
                    highlightsMap?.['pangong-lake']?.id,
                ].filter(Boolean),
                activity: "Ride along the spectacular Shyok River through rugged mountain landscapes and remote villages to reach the breathtaking blue waters of Pangong Lake.",
                description:
                    'So, Prepare for a spectacular trip that will take you along the breathtaking and exciting route of the Shyok river to reach the exquisite Pangong Lake. The trip will take you across rough mountain landscapes and periodically tiny rural settlements of the Ladakhi people. Before long, once you have reached the lake, you will see its numerous blue waters gets refracted and scattered by sunlight. The lake is spread across of India and Tibet and ranks among the highest salt water lakes in the world.',
                overnight: 'Resort in Pangong',
                hotel: hotelsMap?.['pangong-vista-resort']?.id,
            },
            {
                title: 'Pangong Lake to Hanle',
                highestPeak: '14763',
                distance: '230',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day7.webp'],
                structuredHighlights: [
                    highlightsMap?.['hanle-observatory']?.id,
                    highlightsMap?.['remote-village-hanle']?.id,
                    highlightsMap?.['changthang-plateau']?.id,
                ].filter(Boolean),
                activity: "Ride across the vast Changthang Plateau to remote Hanle village, renowned for its high-altitude observatory, pristine night skies and spectacular stargazing.",
                description:
                    'Start your trip to Hanle, one of the most isolated places in Ladakh. You will ride through the arid Changthang Plateau which is known for the expansive scenery and some wildlife. Arriving at Hanle, the ones who are fond of astronomy may visit the Hanle Telescope, among the highest telescopes in the world. To sum up, Hanle is a small undisturbed quiet village with clear dark nights ideal for stargazing and away from the tourist crowd.',
                overnight: 'Hotel in Hanle',
                hotel: hotelsMap?.['padma-house']?.id,
            },
            {
                title: 'Hanle to Umling La Pass (world\'s highest motorable road) and back to Hanle',
                highestPeak: '19024',
                distance: '150',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day8.webp'],
                structuredHighlights: [
                    highlightsMap?.['umlingla-pass']?.id,
                ].filter(Boolean),
                activity: "Conquer Umling La Pass (5,798 m), currently the world's highest motorable pass, and celebrate this incredible Himalayan achievement before returning to Hanle.",
                description:
                    'Today is among the most difficult and exciting days of this tour. Ride up to Umling La Pass which has the distinction of being the highest motor able road in the whole world which stands at an astounding 19,024 feet. The ascent towards the Umling La pass is not easy with high altitudes and harsh weather conditions but once on top, you can see some great views. After reaching the top, ride back to Hanle and enjoy your evening.',
                overnight: 'Hotel in Hanle',
                hotel: hotelsMap?.['padma-house']?.id,
            },
            {
                title: 'Hanle to Tsomoriri Lake',
                highestPeak: '14683',
                distance: '160',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day9.webp'],
                structuredHighlights: [
                    highlightsMap?.['tsomoriri-lake']?.id,
                    highlightsMap?.['nomedic-village-korzok']?.id,
                ].filter(Boolean),
                activity: "Ride through the wild landscapes of Changthang to Tso Moriri, Ladakh's largest alpine lake, renowned for its pristine waters and rich Himalayan wildlife.",
                description:
                    'Ride from Hanle to the breathtaking Tsomoriri Lake via the newly opened direct road, bypassing Mahey. This remote and scenic route takes you through the vast, untouched landscapes of Changthang, offering an unforgettable Himalayan riding experience across rugged terrain, high-altitude plains, and spectacular mountain vistas. Arrive at the stunning Tsomoriri Lake, nestled amidst the majestic mountains of Ladakh.',
                overnight: 'Hotel in Tsomoriri Lake',
                hotel: hotelsMap?.['grand-dolphin']?.id,
            },
            {
                title: 'Tsomoriri Lake to Leh via Taglangla Pass',
                highestPeak: '17480',
                distance: '220',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day10.webp'],
                structuredHighlights: [
                    highlightsMap?.['puga-valley']?.id,
                    highlightsMap?.['tsokar-lake']?.id,
                    highlightsMap?.['taglangla-pass']?.id,
                    highlightsMap?.['farewell-dinner']?.id,
                ].filter(Boolean),
                activity: "Cross the mighty Taglang La Pass and ride back to Leh through spectacular mountain landscapes, ending the adventure with a special farewell dinner.",
                description:
                    'Ride from the stunning Tsomoriri Lake to Leh through the remote and spectacular landscapes of Puga Valley and Tso Kar Lake, a high-altitude salt lake surrounded by vast open plains and rugged mountains. Continue your journey across the mighty Taglang La Pass, one of the highest motorable mountain passes in the region, before descending towards Leh. This unforgettable riding day combines dramatic Himalayan scenery, remote wilderness, and thrilling high-altitude roads.',
                overnight: 'Hotel in Leh',
                hotel: hotelsMap?.['hotel-leh-plaza']?.id,
            },
            {
                title: 'Leh to Delhi (Flight)',
                highestPeak: '11000',
                distance: '720',
                duration: '1',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['leh-ladakh-adventure-day11.webp'],
                structuredHighlights: [
                    highlightsMap?.['Delhi-city']?.id,
                ].filter(Boolean),
                activity: "Transfer to Leh Airport for your return flight to Delhi, followed by a celebratory farewell dinner with fellow travellers.",
                description:
                    'After breakfast, transfer to Leh airport for the return flight to Delhi. Our airport assistants manage all check-in needs. A final celebratory dinner is arranged in Delhi for reflections and sharing stories with fellow travelers.',
                overnight: 'Hotel in Delhi',
                hotel: hotelsMap?.['delhi-dreams']?.id,
            },
            {
                title: 'Farewell Tour: Departure from Delhi',
                highestPeak: null,
                distance: null,
                duration: null,
                difficulty: null,
                accommodation: [],
                meal: [],
                activity: null,
                description:
                    'After breakfast, bid farewell to the mesmerizing landscapes of Ladakh and India. Transfer to Delhi Airport for your onward journey, carrying with you unforgettable memories of your motor biking adventure package across the Himalayas.',
                overnight: null,
            },
        ],
        dates: [
            {
                start: "2027-05-03T11:30:00.000Z",
                end: "2027-05-17T11:30:00.000Z",
                status: "open"
            },

            {
                start: "2027-06-05T11:30:00.000Z",
                end: "2027-06-19T11:30:00.000Z",
                status: "open"
            },

            {
                start: "2027-07-01T11:30:00.000Z",
                end: "2027-07-15T11:30:00.000Z",
                status: "open"
            },

            {
                start: "2027-07-15T11:30:00.000Z",
                end: "2027-07-29T11:30:00.000Z",
                status: "open"
            },

            {
                start: "2027-08-01T11:30:00.000Z",
                end: "2027-08-15T11:30:00.000Z",
                status: "open"
            },

            {
                start: "2027-08-15T11:30:00.000Z",
                end: "2027-08-29T11:30:00.000Z",
                status: "open"
            },
            {
                start: "2027-09-01T11:30:00.000Z",
                end: "2027-09-15T11:30:00.000Z",
                status: "open"
            },
            {
                start: "2027-09-15T11:30:00.000Z",
                end: "2027-09-29T11:30:00.000Z",
                status: "open"
            }
        ],
        cost: [
            {
                travelMode: 'solo-rider',
                "vehicleProvided": "himalayan-452-bs6",
                costPerPerson: 3200,
            },
            {
                travelMode: 'dual-ride',
                "vehicleProvided": "himalayan-452-bs6",
                costPerPerson: 2500,
            },
            {
                travelMode: 'seat-in-backup-vehicle',
                vehicleProvided: 'isuzu-camper',
                costPerPerson: 1800,
            },
        ],
        privateRoomUpgrade: '350',
        bikeUpgrade: null,
        isFeatured: true,
        order: 4,
        startEndCity: 'Delhi-Delhi',
        minCost: '1800',
        cutOutCost: '2400',
        categories: [
            categoriesMap?.['bike-tour'],
            categoriesMap?.['extreme'],
        ].filter(Boolean),
        meta: {
            description:
                'Hotel, Meal, Fuel & Mechanic included | Delhi, Leh, Nubra Valley, Khardongla, Turtuk, Pangong, Hanle, Umlingla & Tsomoriri. 100% TRAVELLERS SATISFACTION GUARANTEED!',
            image: mediaMap['leh-ladakh-adventure-twitter.webp'],
            title:
                'Leh Ladakh Adventure | 12 Day, 1356 km, 452cc BSVI @ $1800',
        },
        relatedPosts: [],
        title: 'Leh Ladakh Adventure',
    }
}
