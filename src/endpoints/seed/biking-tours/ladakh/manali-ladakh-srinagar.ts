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

export const manaliLadakhSrinagar: (
    args: PostArgs,
) => RequiredDataFromCollectionSlug<'bikingAdventures'> = ({ mediaMap, author, highlightsMap, hotelsMap, categoriesMap, locationsMap }) => {
    return {
        slug: 'manali-ladakh-srinagar',
        _status: 'published',
        authors: [author],
        location: [
            locationsMap?.['ladakh'],
        ].filter(Boolean),
        heroImage: mediaMap['manali-ladakh-srinagar-slide.webp'],
        homeImage: mediaMap['manali-ladakh-srinagar-home.webp'],
        duration: '11N/12D',
        distance: '1576',
        highestPeak: '18380',
        difficulty: 'hard',
        accommodation: ['hotel', 'resort'],
        meal: ['breakfast', 'dinner'],
        overviewImage: mediaMap['manali-ladakh-srinagar-overview.webp'],
        overviewGallery: [
            { image: mediaMap['manali-ladakh-srinagar-overview-gallery-image-1.webp'] },
            { image: mediaMap['manali-ladakh-srinagar-overview-gallery-image-2.webp'] },
            { image: mediaMap['manali-ladakh-srinagar-overview-gallery-image-3.webp'] },
            { image: mediaMap['manali-ladakh-srinagar-overview-gallery-image-4.webp'] },
        ],
        overviewMap: "<iframe src=\"https://www.google.com/maps/d/embed?mid=11dkN41CzQ1Y6XGivR8Qmu7TZLG8TNKE&ehbc=2E312F\" width=\"640\" height=\"480\"></iframe>",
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
                                text: "Manali Leh Srinagar is a 12-day tour that takes us through the great Himalayan mountain ranges. Beginning with the lush green hills and valleys of Manali, one will conquer the highest motorable passes, the beautiful lakes and remote Ladakh villages. The trip is tailor-made for explorers and thrill-seekers as it combines exciting rides, unforgettable cultural experiences, and some of the finest sights in the world. This is not merely just a ride, but an adventure through the high passes, serene plains, silent lakes, old aged monasteries and the twinkling stars in the skies of Pangong.",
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
                                text: 'This Manali-leh-srinagar motorbiking tour is a harmonious combination of thrill, picturesque landscapes and diverse cultures, crafted specifically for expert bikers who have the epic desire to travel in one of the most remote and breathtaking areas of the globe.',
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
                media: mediaMap['manali-ladakh-srinagar-day1.webp'],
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
                title: 'Delhi to Manali - The Journey Begins',
                highestPeak: '6730',
                distance: '521',
                duration: '7-10',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['manali-ladakh-srinagar-day2.webp'],
                structuredHighlights: [
                    highlightsMap?.['acclimatization']?.id,
                    highlightsMap?.['mall-road']?.id,
                    highlightsMap?.['bike-handover']?.id,
                ].filter(Boolean),
                activity: "Travel from Delhi to Manali through scenic Himalayan landscapes, check into your hotel, and meet your team with motorcycles ready for the expedition ahead.",
                description:
                    'Begin your adventure with a scenic journey from Delhi to Manali by luxury Volvo bus or private taxi, taking approximately 7-10 hours. As you leave the bustling city behind, enjoy the changing landscapes, from the open plains to the winding mountain roads, lush valleys, and beautiful views of the Himalayas. Upon arrival in Manali, check into your hotel and take the rest of the day to relax and acclimatise to the mountain altitude. Our team and your motorcycles will be ready and waiting at the hotel, with everything prepared for your upcoming expedition. Get a good night\'s rest, as the real adventure begins tomorrow as we ride towards the breathtaking landscapes of Ladakh',
                overnight: 'Hotel in Manali',
                hotel: hotelsMap?.['woodrock-hotel']?.id,
            },
            {
                title: 'First Motorbike Ride: Manali to Serchu',
                highestPeak: '16040',
                distance: '230',
                duration: '5-6',
                difficulty: 'medium',
                accommodation: ['camp'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['manali-ladakh-srinagar-day3.webp'],
                structuredHighlights: [
                    highlightsMap?.['atal-tunnel']?.id,
                    highlightsMap?.['baralachala-pass']?.id,
                ].filter(Boolean),
                activity: "Ride through the Atal Tunnel and scenic Lahaul Valley, passing Keylong before conquering the spectacular Baralacha La Pass.",
                description:
                    'The adventure begins with a ride through the famous Atal tunnel, offering stunning views of the lush Kullu Valley. After crossing the tunnel, you\'ll descend into the Lahaul Valley, passing Keylong, and continue the ascent to the majestic Baralacha La Pass. The ride is thrilling, with changing landscapes from green valleys to barren high altitude deserts',
                overnight: 'Camp in Serchu ',
                hotel: hotelsMap?.['yunam-camp']?.id,
            },
            {
                title: 'Serchu to Leh',
                highestPeak: '17480',
                distance: '250',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['manali-ladakh-srinagar-day4.webp'],
                structuredHighlights: [
                    highlightsMap?.['gata-loops']?.id,
                    highlightsMap?.['taglangla-pass']?.id,
                    highlightsMap?.['leh-city']?.id,
                ].filter(Boolean),
                activity: "Ride through the spectacular Gata Loops and across Taglang La Pass, enjoying breathtaking mountain landscapes on your journey to Leh.",
                description:
                    "After breakfast, head towards Leh, riding through stunning landscapes and crossing Taglang la. The route offers breathtaking views of the mountains and valleys. The hairpin bends (Gataloops) on the Manali to Leh route offer a thrilling and challenging ride, winding through steep mountainsides with dramatic views of the surrounding valleys.",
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
                media: mediaMap['manali-ladakh-srinagar-day5.webp'],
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
                media: mediaMap['manali-ladakh-srinagar-day6.webp'],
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
                media: mediaMap['manali-ladakh-srinagar-day7.webp'],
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
                media: mediaMap['manali-ladakh-srinagar-day8.webp'],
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
                title: 'Leh to Kargil via Lamayuru',
                highestPeak: '13478',
                distance: '220',
                duration: '5-6',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['manali-ladakh-srinagar-day9.webp'],
                structuredHighlights: [
                    highlightsMap?.['lamayuru-monastery']?.id,
                    highlightsMap?.['indus-valley']?.id,
                    highlightsMap?.['fotula-pass']?.id,
                ].filter(Boolean),
                activity: "Ride to Kargil via Magnetic Hill, Gurudwara Pathar Sahib and the ancient Lamayuru Monastery, with a visit to the historic Kargil War Memorial.",
                description:
                    'Today ride towards Kargil, a town of great antiquity in Ladakh. On the way, visit the Magnetic Hill and Gurudwara Pathar Sahib and then head on to visit Lamayuru Gompa, which is regarded as one of the oldest and most exquisite monasteries in Ladakh. From Lamayuru, move ahead to Kargil War Memorial, a homage paying place for the soldiers who died during Kargil War. Be in Kargil by sunset.',
                overnight: 'Hotel in Kargil',
                hotel: hotelsMap?.['royal-gasho']?.id,
            },
            {
                title: 'Kargil to Srinagar via Zojila Pass',
                highestPeak: '11575',
                distance: '202',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['manali-ladakh-srinagar-day10.webp'],
                structuredHighlights: [
                    highlightsMap?.['zojila-pass']?.id,
                    highlightsMap?.['sonmarg']?.id,
                    highlightsMap?.['farewell-dinner']?.id,
                ].filter(Boolean),
                activity: "Cross the spectacular Zoji La Pass, ride through Drass and the lush meadows of Sonamarg, and arrive in Srinagar for a special farewell dinner.",
                description:
                    'We were going to start off the ride to Srinagar through the arduous and picturesque Zoji La Pass that has breathtaking views of the Himalayan mountain range. Get on the bikes and go to Drass, which is the second coldest place on earth. After a descent of the Zoji La, one will cross over the vast green plains of Sonamarg after which the alluring city of Srinagar is finally reached. Look forward to enjoying a farewell dinner whilst reminiscing all the good times you had in your tour.',
                overnight: 'Hotel in Srinagar',
                hotel: hotelsMap?.['hotel-asian-park']?.id,
            },
            {
                title: 'Srinagar to Delhi by Flight',
                highestPeak: '704',
                distance: '644',
                duration: '1',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['manali-ladakh-srinagar-day11.webp'],
                structuredHighlights: [
                    highlightsMap?.['kashmir-valley']?.id,
                ].filter(Boolean),
                activity: "Transfer to Srinagar Airport for your flight to Delhi, bidding farewell to the Himalayas with unforgettable memories of your epic motorcycle expedition.",
                description:
                    'After completing your unforgettable motorcycle expedition from Manali through Leh to Srinagar, it\'s time to bid farewell to the mighty Himalayas. After breakfast, transfer to Srinagar Airport to board your flight to Delhi. As you leave Kashmir behind, take a moment to look back on the incredible journey, breathtaking landscapes, high mountain passes, and countless memories you\'ve created along the way. Carry home not just photographs, but stories, friendships, and the thrill of having conquered some of the most spectacular roads in the world. Your Himalayan adventure may have come to an end, but the memories will last a lifetime!',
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
                costPerPerson: 2800,
            },
        ],
        privateRoomUpgrade: '400',
        bikeUpgrade: null,
        isFeatured: true,
        order: 4,
        startEndCity: 'Delhi - Delhi',
        minCost: '2000',
        cutOutCost: '2500',
        categories: [
            categoriesMap?.['bike-tour'],
            categoriesMap?.['extreme'],
        ].filter(Boolean),
        meta: {
            description:
                'Hotel, Meal, Fuel & Mechanic included | Delhi, Manali, Leh, Nubra Valley, Khardongla, Turtuk, Pangong, Kargil & Srinagar. 100% TRAVELLERS SATISFACTION GUARANTEED!',
            image: mediaMap['manali-ladakh-srinagar-twitter.webp'],
            title:
                'Manali Ladakh Srinagar | 12 Day, 1576 km, 452cc BSVI @ $2000',
        },
        relatedPosts: [],
        title: 'Manali Ladakh Srinagar',
    }
}
