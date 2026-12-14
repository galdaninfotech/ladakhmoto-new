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

export const ladakhAdventure: (
    args: PostArgs,
) => RequiredDataFromCollectionSlug<'bikingAdventures'> = ({ mediaMap, author, highlightsMap, hotelsMap, categoriesMap, locationsMap }) => {
    return {
        slug: 'ladakh-adventure',
        _status: 'published',
        authors: [author],
        location: [
            locationsMap?.['ladakh'],
        ].filter(Boolean),
        heroImage: mediaMap['ladakh-adventure-slide.webp'],
        homeImage: mediaMap['ladakh-adventure-home.webp'],
        duration: '14N/15D',
        distance: '1420',
        highestPeak: '19024',
        difficulty: 'hard',
        accommodation: ['hotel', 'camp'],
        meal: ['breakfast', 'dinner'],
        overviewImage: mediaMap['ladakh-adventure-overview.webp'],
        overviewGallery: [
            { image: mediaMap['ladakh-adventure-overview-gallery-image-1.webp'] },
            { image: mediaMap['ladakh-adventure-overview-gallery-image-2.webp'] },
            { image: mediaMap['ladakh-adventure-overview-gallery-image-3.webp'] },
            { image: mediaMap['ladakh-adventure-overview-gallery-image-4.webp'] },
        ],
        overviewMap: "<iframe src=\"https://www.google.com/maps/d/embed?mid=1F_w97vsveHlKqyOiJ0CXGh8qOJf6OiA&ehbc=2E312F\" width=\"640\" height=\"480\"></iframe>",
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
                                text: "The motorbiking tour itinerary is specially curated for our foreign clients to ensure they enjoy a seamless and worry-free experience throughout their journey. From the moment guests arrive in India until their safe return, they are taken care of with attentive hospitality, smooth transfers, and comprehensive support. This exceptional Ladakh Himalayan Adventure spans 14 nights and 15 days, featuring hand-picked accommodations, expert multilingual guides, and well-maintained Royal Enfield motorbikes. Guests will explore breathtaking landscapes, rich Tibetan Buddhist culture, and challenging high-altitude routes with thoughtfully planned acclimatization schedules and safety measures. Every detail, from permits to emergency protocols, is meticulously organized to provide a perfect blend of adventure, comfort, and cultural immersion for a truly memorable journey.",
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
                                text: 'Experience an unforgettable 15-day Ladakh Himalayan Motorcycle Adventure, specially designed for international travellers. Enjoy breathtaking mountain landscapes, rich Buddhist culture, and thrilling high-altitude rides on well-maintained Royal Enfield bikes, with expert guides, comfortable accommodations, seamless transfers, and complete safety support for a hassle-free journey.',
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
                media: mediaMap['ladakh-adventure-day1.webp'],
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
                title: 'Flight to Leh, Ladakh',
                highestPeak: '11000',
                distance: '620',
                duration: '1',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day2.webp'],
                structuredHighlights: [
                    highlightsMap?.['acclimatization']?.id,
                    highlightsMap?.['leh-market']?.id,
                    highlightsMap?.['bike-handover']?.id,
                ].filter(Boolean),
                activity: "Arrive in Leh after a spectacular Himalayan flight, followed by a hotel transfer and a day of rest and acclimatisation at 3,500 metres.",
                description:
                    'Today you embark on one of the most scenic flights in the world, soaring over the snow-capped Himalayan peaks to the town of Leh the capital of Ladakh. Ladakh is a high-altitude region, meaning the air is thinner and the climate cooler than most are used to. Upon arrival (3,500 meters), acclimatization is critical. Guests settle into a well-located hotel and receive advice on avoiding altitude sickness: stay hydrated, keep activity light, and eat small, frequent meals. Our staff provides a briefing on Ladakh\'s unique culture, geography, and local customs.',
                overnight: 'Hotel in Leh',
                hotel: hotelsMap?.['hotel-leh-plaza']?.id,
            },
            {
                title: 'First Motorbike Ride: Hemis & Thiksey Monasteries',
                highestPeak: '11000',
                distance: '95',
                duration: '3-4',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day3.webp'],
                structuredHighlights: [
                    highlightsMap?.['hemis-monastery']?.id,
                    highlightsMap?.['thiksey-monastery']?.id,
                    highlightsMap?.['leh-palace']?.id,
                    highlightsMap?.['shanti-stupa']?.id,
                ].filter(Boolean),
                activity: "Enjoy a gentle acclimatisation ride through Leh, visiting the iconic Hemis and Thiksey Monasteries while getting familiar with your bike and Himalayan roads.",
                description:
                    'Start your day with a healthy breakfast, followed by a gentle motorbike ride. This short route is specifically designed for acclimatization-no strenuous activity, just smooth roads and stunning scenery. Visit Hemis Monastery, famed for its annual festivals and Buddhist culture, then explore Thiksey Monastery with its impressive 12-story structure and giant Maitreya Buddha statue. The ride allows guests to get familiar with their bikes and Himalayan roads. In the evening, stroll Leh\'s peaceful bazaar for souvenirs and enjoy Ladakhi food at a recommended restaurant.',
                overnight: 'hotel in leh',
                hotel: hotelsMap?.['hotel-leh-plaza']?.id,
            },
            {
                title: 'Leh to Alchi, Temisgham Village',
                highestPeak: '10600',
                distance: '115',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day4.webp'],
                structuredHighlights: [
                    highlightsMap?.['magnetic-hill']?.id,
                    highlightsMap?.['alchi-monastery']?.id,
                    highlightsMap?.['sangam']?.id,
                ].filter(Boolean),
                activity: "Ride along the Indus Valley to explore the ancient Alchi Monastery, experience traditional Ladakhi village life, and spend the night in Temisgam.",
                description:
                    "This ride follows the Indus River valley toward Alchi Monastery, known for exquisite ancient murals. Along the way, guides explain the history of the Silk Route and Ladakh's trading significance. Guests visit village homes, learn about apricot farming, and taste traditional butter tea. Overnight at Temisgham village provides an authentic experience of Ladakh's rural lifestyle in eco-friendly guesthouses",
                overnight: 'Hotel in Temisgham',
                hotel: hotelsMap?.['hotel-namra']?.id,
            },
            {
                title: 'Temisgham to Lamayuru, Kargil',
                highestPeak: '13473',
                distance: '115',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day5.webp'],
                structuredHighlights: [
                    highlightsMap?.['lamayuru-monastery']?.id,
                    highlightsMap?.['fotula-pass']?.id,
                ].filter(Boolean),
                activity: "Ride through Ladakh's spectacular Moonland landscapes, visit the ancient Lamayuru Monastery, and continue to Kargil.",
                description:
                    'After breakfast, ride through dramatic landscapes to Lamayuru Monastery-famous for its "moonland" terrain. Your guides explain local legends and monastic routines. Continue to Kargil, close to the Kashmir border, with stories about India\'s diverse ethnic groups. Hotel checkin is followed by an evening cultural presentation.',
                overnight: 'Hotel in Kargil',
                hotel: hotelsMap?.['royal-gasho']?.id,
            },
            {
                title: 'Kargil to Padum, Gateway to Zanskar',
                highestPeak: '14400',
                distance: '230',
                duration: '6-7',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day6.webp'],
                structuredHighlights: [
                    highlightsMap?.['pensila-pass']?.id,
                    highlightsMap?.['suru-valley']?.id,
                    highlightsMap?.['padum']?.id,
                ].filter(Boolean),
                activity: "Ride into the remote Zanskar Valley through rugged mountain roads, river crossings and traditional villages to reach Padum, the heart of Zanskar.",
                description:
                    'Prepare for a ride into Zanskar Valley-a region so remote that roads are impassable for much of the year. Guests are briefed on riding in wilderness conditions, as support vehicles carry water, snacks, and emergency gear. The road to Padum crosses rivers, rocky paths, and tiny villages. At Padum (center of Zanskar), rest at a family-run hotel and join a campfire to hear stories about living in the Himalayas.',
                overnight: 'Hotel in Padum',
                hotel: hotelsMap?.['hotel-potala']?.id,
            },
            {
                title: 'Zanskar Valley: Zangla & Karsha Monasteries',
                highestPeak: '12037',
                distance: '85',
                duration: '3-4',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day7.webp'],
                structuredHighlights: [
                    highlightsMap?.['karsha-monastery']?.id,
                    highlightsMap?.['stongdey-monastery']?.id,
                    highlightsMap?.['zangla']?.id,
                ].filter(Boolean),
                activity: "Explore Zanskar's cultural heritage with visits to Zangla Fort and the historic Karsha Monastery, followed by an evening of traditional Ladakhi food and music in Padum.",
                description:
                    'Explore Zanskar\'s highlights via motorbike: first to Zangla village and fort, then Karsha Monastery, the largest and oldest local monastery. Expect to see spinning prayer wheels and monks in hidden caves. Guides share the unique blend of Tibetan and Ladakhi cultures. Return to Padum for an evening of local music and food.',
                overnight: 'Hotel in Padum',
                hotel: hotelsMap?.['hotel-potala']?.id,
            },
            {
                title: 'Padum to Jispa via Shinku La Pass (5090 m)',
                highestPeak: '16703',
                distance: '160',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day8.webp'],
                structuredHighlights: [
                    highlightsMap?.['gonbo-rangjon']?.id,
                    highlightsMap?.['phuktal-monastery']?.id,
                    highlightsMap?.['shinkula-pass']?.id,
                    highlightsMap?.['jispa']?.id,
                ].filter(Boolean),
                activity: "Cross the spectacular Shinku La Pass (5,090 m) and descend through dramatic Himalayan landscapes to the riverside village of Jispa.",
                description:
                    'This is a true Himalayan expedition day, crossing the Shinku La Pass at 5,090 meters above sea level. Our support team carries oxygen and safety gear. Riders are trained in spotting symptoms of altitude sickness and take frequent rests. Descend to Jispa, a riverside village in Himachal Pradesh famed for alpine scenery. Accommodation includes a riverside hotel.',
                overnight: 'Hotel in Jispa',
                hotel: hotelsMap?.['hotel-shangbar']?.id,
            },
            {
                title: 'Jispa to Tsokar Lake',
                highestPeak: '16040',
                distance: '224',
                duration: '6-7',
                difficulty: 'hard',
                accommodation: ['resort'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day9.webp'],
                structuredHighlights: [
                    highlightsMap?.['gata-loops']?.id,
                    highlightsMap?.['baralachala-pass']?.id,
                    highlightsMap?.['tsokar-lake']?.id,
                ].filter(Boolean),
                activity: "Ride through spectacular high-altitude landscapes to Tso Kar Lake, a saltwater lake renowned for its migratory birds and unique Himalayan wildlife.",
                description:
                    'Travel across sweeping valleys and mountain passes to Tsokar Lake, a saltwater lake that is a haven for migratory birds and wildlife. Guests learn about the fragile Himalayan ecosystem, spot yaks and wild asses, and enjoy simple, locally-sourced meals in a lakeside camp.',
                overnight: 'Resort in Tsokar',
                hotel: hotelsMap?.['druk-resort']?.id,
            },
            {
                title: 'Tsokar to Hanle (High-altitude Astronomy Village)',
                highestPeak: '14746',
                distance: '144',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day10.webp'],
                structuredHighlights: [
                    highlightsMap?.['hanle-observatory']?.id,
                    highlightsMap?.['stargazing-night']?.id,
                    highlightsMap?.['puga-valley']?.id,
                ].filter(Boolean),
                activity: "Ride to remote Hanle village, home to one of the world's highest astronomical observatories, and experience Ladakh's spectacular high-altitude landscapes and pristine night skies.",
                description:
                    'Ride to Hanle village, home to one of the world\'s highest astronomical observatories. Our guides explain stargazing techniques and Ladakh\'s reputation for the clearest night skies in Asia. Hanle\'s remote setting also allows guests to connect with local nomads and understand ancient trade routes.',
                overnight: 'Hotel in Hanle',
                hotel: hotelsMap?.['padma-house']?.id,
            },
            {
                title: 'Umling La Pass World\'s Highest Motorable Road, Return to Hanle',
                highestPeak: '19024',
                distance: '150',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day11.webp'],
                structuredHighlights: [
                    highlightsMap?.['umlingla-pass']?.id,
                ].filter(Boolean),
                activity: "Conquer Umling La Pass (5,798 m), currently the world's highest motorable pass, and celebrate this incredible Himalayan achievement before returning to Hanle.",
                description:
                    'Today is the adventure\'s crowning achievement: a motorbike ride to Umling La Pass at 19,024 feet (5,798 meters). Bike safety checks, altitude briefings, and guides accompany every guest. Take celebratory photos at the summit before descending for a night of rest in Hanle.',
                overnight: 'Hotel in Hanle',
                hotel: hotelsMap?.['padma-house']?.id,
            },
            {
                title: 'Hanle to Leh',
                highestPeak: '14753',
                distance: '220',
                duration: '5-6',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day12.webp'],
                structuredHighlights: [
                    highlightsMap?.['indus-river']?.id,
                ].filter(Boolean),
                activity: "Ride back to Leh through spectacular mountain landscapes and remote villages, arriving in time to relax and enjoy a comfortable hotel stay.",
                description:
                    'Retrace the route across scenic ridges, rivers, and remote villages. The journey is long but rewarding. Upon arrival in Leh, guests get time to rest, enjoy hot showers, and savor freshly cooked meals in a top-rated hotel.',
                overnight: 'Hotel in Leh',
                hotel: hotelsMap?.['hotel-leh-plaza']?.id,
            },
            {
                title: 'Leisure in Leh',
                highestPeak: '11000',
                distance: '0',
                duration: '0',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['ladakh-adventure-day13.webp'],
                structuredHighlights: [
                    highlightsMap?.['leh-city']?.id,
                    highlightsMap?.['leh-market']?.id,
                    highlightsMap?.['farewell-dinner']?.id,
                ].filter(Boolean),
                activity: "Enjoy a leisurely day exploring Leh's cultural highlights, local markets and monasteries, followed by a special farewell dinner celebrating your Himalayan adventure.",
                description:
                    'This no-ride day lets guests truly immerse in Leh\'s culture. Options include guided visits to Leh Palace, Namgyal Tsemo Fort, or the Hall of Fame military museum. Ladakhmoto offers Tibetan handicraft shopping tours and spa visits. Guests can consult with travel specialists for extra sightseeing, meditation classes, or photography walks.',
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
                media: mediaMap['ladakh-adventure-day14.webp'],
                structuredHighlights: [
                    highlightsMap?.['delhi-city']?.id,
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
                status: "closing-soon"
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
                vehicleProvided: 'himalayan-452-bs6',
                costPerPerson: 3500,
            },
            {
                travelMode: 'dual-ride',
                vehicleProvided: 'himalayan-452-bs6',
                costPerPerson: 2800,
            },
            {
                travelMode: 'seat-in-backup-vehicle',
                vehicleProvided: 'isuzu-camper',
                costPerPerson: 2000,
            },
        ],
        privateRoomUpgrade: '350',
        bikeUpgrade: null,
        isFeatured: true,
        order: 4,
        startEndCity: 'Delhi - Delhi',
        minCost: '2000',
        cutOutCost: '2800',
        categories: [
            categoriesMap?.['bike-tour'],
            categoriesMap?.['extreme'],
        ].filter(Boolean),
        meta: {
            description:
                'Hotel, Meal, Fuel & Mechanic included | Leh, Temisgham, Kargil, Padum, Hanle, Kargil & Umling La pass. 100% TRAVELLERS SATISFACTION GUARANTEED!',
            image: mediaMap['ladakh-adventure-twitter.webp'],
            title:
                'Ladakh Adventure | 15 Day, 1420 km, 452cc BSVI @ $2000',
        },
        relatedPosts: [],
        title: 'Ladakh Adventure',
    }
}
