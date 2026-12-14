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

export const srinagarLadakhManali: (
    args: PostArgs,
) => RequiredDataFromCollectionSlug<'bikingAdventures'> = ({ mediaMap, author, highlightsMap, hotelsMap, categoriesMap, locationsMap }) => {
    return {
        slug: 'srinagar-ladakh-manali',
        _status: 'published',
        authors: [author],
        location: [
            locationsMap?.['ladakh'],
        ].filter(Boolean),
        heroImage: mediaMap['srinagar-ladakh-manali-slide.webp'],
        homeImage: mediaMap['srinagar-ladakh-manali-home.webp'],
        duration: '11N/12D',
        distance: '1576',
        highestPeak: '18380',
        difficulty: 'hard',
        accommodation: ['hotel', 'resort'],
        meal: ['breakfast', 'dinner'],
        overviewImage: mediaMap['srinagar-ladakh-manali-overview.webp'],
        overviewGallery: [
            { image: mediaMap['srinagar-ladakh-manali-overview-gallery-image-1.webp'] },
            { image: mediaMap['srinagar-ladakh-manali-overview-gallery-image-2.webp'] },
            { image: mediaMap['srinagar-ladakh-manali-overview-gallery-image-3.webp'] },
            { image: mediaMap['srinagar-ladakh-manali-overview-gallery-image-4.webp'] },
        ],
        overviewMap: "<iframe src=\"https://www.google.com/maps/d/embed?mid=1eUUs7RpyewRlDLSeRaGW_FedeGB296w&ehbc=2E312F\" width=\"640\" height=\"480\"></iframe>",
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
                                text: "Srinagar Leh Manali is a 12-day tour that takes us through the great Himalayan mountain ranges. Beginning with the beautiful city of Srinagar, one will conquer the highest motorable passes, the beautiful lakes and remote Ladakh villages. The trip is tailor-made for explorers and thrill-seekers as it combines exciting rides, unforgettable cultural experiences, and some of the finest sights in the world. This is not merely just a ride, but an adventure through the high passes, serene plains, silent lakes, old aged monasteries and the twinkling stars in the skies of Pangong.",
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
                                text: 'This Srinagar Leh Manali motorbiking tour is a harmonious combination of thrill, picturesque landscapes and diverse cultures, crafted specifically for expert bikers who have the epic desire to travel in one of the most remote and breathtaking areas of the globe.',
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
                media: mediaMap['srinagar-ladakh-manali-day1.webp'],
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
                title: 'Delhi to Srinagar by flight',
                highestPeak: '5200',
                distance: '644',
                duration: '1',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['srinagar-ladakh-manali-day2.webp'],
                structuredHighlights: [
                    highlightsMap?.['acclimatization']?.id,
                    highlightsMap?.['dal-lake']?.id,
                    highlightsMap?.['mughal-gardens']?.id,
                    highlightsMap?.['bike-handover']?.id,
                ].filter(Boolean),
                activity: "Fly from Delhi to Srinagar, enjoy the breathtaking beauty of Kashmir, and settle into your hotel ahead of your exciting Himalayan motorcycle expedition.",
                description:
                    'Your Himalayan adventure begins with a flight from Delhi to the beautiful valley of Srinagar. Upon arrival, soak in the first glimpses of Kashmir\'s breathtaking landscapes, surrounded by majestic mountains, lush valleys, and pristine lakes. After completing the arrival formalities, transfer to your hotel and settle in. Take some time to relax, explore the beautiful surroundings, and enjoy the unique charm of Kashmir. The excitement is just beginning, as soon you\'ll be embarking on an unforgettable motorcycle expedition from Srinagar through Leh and all the way to Manali. Get ready for thrilling mountain roads, legendary high-altitude passes, spectacular landscapes, and memories that will last a lifetime. The road to adventure awaits',
                overnight: 'Hotel in Srinagar',
                hotel: hotelsMap?.['hotel-asian-park']?.id,
            },
            {
                title: 'Srinagar to Kargil via Zojila pass',
                highestPeak: '11575',
                distance: '202',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['srinagar-ladakh-manali-day3.webp'],
                structuredHighlights: [
                    highlightsMap?.['zojila-pass']?.id,
                    highlightsMap?.['kashmir-valley']?.id,
                    highlightsMap?.['sonmarg']?.id,
                ].filter(Boolean),
                activity: "Cross the spectacular Zoji La Pass, descend through the scenic Drass Valley, and ride through dramatic mountain landscapes to Kargil.",
                description:
                    'The adventure begins with a ride through the famous Zoji La pass, offering stunning views of the Himalayan mountain range. After crossing the pass, you\'ll descend into the Drass Valley, the second coldest place on earth, and continue to Kargil town. The ride is thrilling, with changing landscapes from green valleys to barren high-altitude deserts.',
                overnight: 'Hotel in Kargil',
                hotel: hotelsMap?.['royal-gasho']?.id,
            },
            {
                title: 'Kargil to Leh via Lamayuru',
                highestPeak: '13478',
                distance: '216',
                duration: '5-6',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['srinagar-ladakh-manali-day4.webp'],
                structuredHighlights: [
                    highlightsMap?.['lamayuru-monastery']?.id,
                    highlightsMap?.['fotula-pass']?.id,
                    highlightsMap?.['indus-valley']?.id,
                ].filter(Boolean),
                activity: "Cross the scenic Namika La and Fotu La passes, visit the ancient Lamayuru Monastery and Magnetic Hill, and continue to Leh.",
                description:
                    "After breakfast, head towards Leh, riding through stunning landscapes and crossing Namika La and Fotu La. The route offers breathtaking views of the mountains and valleys. Visit the ancient Lamayuru Monastery and the Magnetic Hill, known for its gravity-defying illusion. Arrive in Leh by evening.",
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
                media: mediaMap['srinagar-ladakh-manali-day5.webp'],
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
                media: mediaMap['srinagar-ladakh-manali-day6.webp'],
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
                media: mediaMap['srinagar-ladakh-manali-day7.webp'],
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
                title: 'Pangong Lake to Leh via Changla Pass',
                highestPeak: '17590',
                distance: '140',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['srinagar-ladakh-manali-day8.webp'],
                structuredHighlights: [
                    highlightsMap?.['changla-pass']?.id,
                    highlightsMap?.['thiksey-monastery']?.id,
                    highlightsMap?.['leh-market']?.id,
                ].filter(Boolean),
                activity: "Cross the spectacular Changla Pass, visit the beautiful Thiksey Monastery, and ride back to Leh with time to relax and explore the city.",
                description:
                    'The return trip to Leh may commence after breakfast, during which you will get to cross Changla Pass, one of the Highest passes and it is also possible to stop for some sightseeing including one of the best monasteries in Ladakh, Thiksey Monastery which is beautiful in its architecture style and its surrounding views. Proceed with riding back to Leh and this time you could opt for some rest and sightseeing for all the places that you might have left earlier.',
                overnight: 'Hotel in Leh',
                hotel: hotelsMap?.['hotel-leh-plaza']?.id,
            },
            {
                title: 'Leh to Serchu',
                highestPeak: '17480',
                distance: '250',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['camp'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['srinagar-ladakh-manali-day9.webp'],
                structuredHighlights: [
                    highlightsMap?.['taglangla-pass']?.id,
                    highlightsMap?.['gata-loops']?.id,
                ].filter(Boolean),
                activity: "Cross the mighty Taglang La and ride through the thrilling Gata Loops, enjoying spectacular high-altitude landscapes en route to Sarchu.",
                description:
                    'After breakfast, head towards Serchu, riding through stunning landscapes and crossing Taglang La. The route offers breathtaking views of the mountains and valleys. The hairpin bends (Gata Loops) on the Leh to Manali route offer a thrilling and challenging ride, winding through steep mountainsides with dramatic views of the surrounding valleys. Overnight stay in Serchu.',
                overnight: 'Camp in Serchu',
                hotel: hotelsMap?.['yunam-camp']?.id,
            },
            {
                title: 'Serchu to Manali via Baralacha Pass',
                highestPeak: '16040',
                distance: '230',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['srinagar-ladakh-manali-day10.webp'],
                structuredHighlights: [
                    highlightsMap?.['baralachala-pass']?.id,
                    highlightsMap?.['atal-tunnel']?.id,
                    highlightsMap?.['farewell-dinner']?.id,
                ].filter(Boolean),
                activity: "Cross the spectacular Baralacha La Pass and Atal Tunnel, descending from the high-altitude desert into the lush valleys of Manali, followed by a special farewell dinner.",
                description:
                    'The final day of riding takes you over the majestic Baralacha La Pass and through the famous Atal Tunnel. The transition from the barren high-altitude desert to the lush green hills of Manali is truly spectacular. Arrive in Manali by evening and celebrate the completion of your epic journey. Look forward to enjoying a farewell dinner whilst reminiscing all the good times you had in your tour.',
                overnight: 'Hotel in Manali',
                hotel: hotelsMap?.['woodrock-hotel']?.id,
            },
            {
                title: 'Manali to Delhi by luxury bus/taxi',
                highestPeak: '6730',
                distance: '521',
                duration: '7-10',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['srinagar-ladakh-manali-day11.webp'],
                structuredHighlights: [
                    highlightsMap?.['mall road']?.id,
                ].filter(Boolean),
                activity: "Bid farewell to the Himalayas and travel from Manali to Delhi by luxury Volvo bus or private taxi, carrying home unforgettable memories of your motorcycle expedition.",
                description:
                    'After an unforgettable motorcycle expedition through the spectacular landscapes of Ladakh, it\'s time to bid farewell to the mountains and make your way back to Delhi. Enjoy your final morning in Manali, soaking in the beautiful mountain views and reflecting on the incredible experiences, thrilling rides, and memories made along the way. After checking out of the hotel, board your luxury Volvo bus or private taxi for the journey back to Delhi, which takes approximately 7-10 hours. As the mountains slowly fade into the distance, take one last look back at the incredible journey you\'ve completed. From conquering high-altitude mountain passes to riding through remote valleys and breathtaking Himalayan landscapes, you\'ve experienced an adventure of a lifetime. Arrive in Delhi with unforgettable memories, new friendships, and stories that will stay with you long after the journey ends',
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
                "vehicleProvided": "himalayan-452-bs6",
                costPerPerson: 4200,
            },
            {
                travelMode: 'dual-ride',
                "vehicleProvided": "himalayan-452-bs6",
                costPerPerson: 3500,
            },
            {
                travelMode: 'seat-in-backup-vehicle',
                vehicleProvided: 'isuzu-camper',
                costPerPerson: 2000,
            },
        ],
        privateRoomUpgrade: '400',
        bikeUpgrade: null,
        isFeatured: true,
        order: 4,
        startEndCity: 'Delhi-Delhi',
        minCost: '2000',
        cutOutCost: '2500',
        categories: [
            categoriesMap?.['bike-tour'],
            categoriesMap?.['extreme'],
        ].filter(Boolean),
        meta: {
            description:
                'Hotel, Meal, Fuel & Mechanic included | Delhi, Srinagar, Leh, Nubra Valley, Khardongla, Turtuk, Pangong, Kargil & Manali. 100% TRAVELLERS SATISFACTION GUARANTEED!',
            image: mediaMap['srinagar-ladakh-manali-twitter.webp'],
            title:
                'Srinagar Ladakh Manali | 15 Day, 1576 km, 452cc BSVI $2000',
        },
        relatedPosts: [],
        title: 'Srinagar Ladakh Manali',
    }
}
