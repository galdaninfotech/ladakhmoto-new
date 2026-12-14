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

export const bhutanAdventure: (
    args: PostArgs,
) => RequiredDataFromCollectionSlug<'bikingAdventures'> = ({ mediaMap, author, highlightsMap, hotelsMap, categoriesMap, locationsMap }) => {
    return {
        slug: 'bhutan-adventure',
        _status: 'published',
        authors: [author],
        location: [
            locationsMap?.['bhutan'],
        ].filter(Boolean),
        heroImage: mediaMap['bhutan-adventure-slide.webp'],
        homeImage: mediaMap['bhutan-adventure-home.webp'],
        duration: '11N/12D',
        distance: '1576',
        highestPeak: '13083',
        difficulty: 'medium',
        accommodation: ['hotel', 'resort'],
        meal: ['breakfast', 'dinner'],
        overviewImage: mediaMap['bhutan-adventure-overview.webp'],
        overviewGallery: [
            { image: mediaMap['bhutan-adventure-overview-gallery-image-1.webp'] },
            { image: mediaMap['bhutan-adventure-overview-gallery-image-2.webp'] },
            { image: mediaMap['bhutan-adventure-overview-gallery-image-3.webp'] },
            { image: mediaMap['bhutan-adventure-overview-gallery-image-4.webp'] },
        ],
        overviewMap: "<iframe src=\"https://www.google.com/maps/d/embed?mid=1H81S0nRLSukv77Bm_W0Iuk6y_7sryZ0&ehbc=2E312F\" width=\"640\" height=\"480\"></iframe>",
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
                                text: "Bhutan is unlike anywhere else on earth that a motorcycle can take you. The Kingdom of the Thunder Dragon sits sealed from mass tourism by policy rather than geography — every visitor pays a daily Sustainable Development Fee, and the roads remain uncrowded, the monasteries authentic, and the landscapes genuinely wild. Riding through Bhutan on a Royal Enfield is not an extreme expedition, but it is a deeply immersive one: every pass crossed, every dzong approached, every valley descended feels purposeful and unhurried.",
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
                                text: 'This 12-day Ladakhmoto tour covers the full sweep of western and central Bhutan — from the iconic Tiger\'s Nest and Punakha Dzong in the west, across Dochula and Pelela passes to the ancient valleys of Bumthang in the east. Total distance is approximately 1,800 kilometres, ridden over ten days at an pace that allows proper exploration of each region. Roads are predominantly tarmac and well-maintained by Himalayan standards, with the highest point at Chele La Pass (3,988 m) offering an optional challenge for riders who want it.',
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
                title: 'Arrival in Paro Bhutan',
                highestPeak: '7480',
                distance: '5',
                duration: '',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day1.webp'],
                structuredHighlights: [
                    highlightsMap?.['paro-international-airport']?.id,
                    highlightsMap?.['paro-dzong']?.id,
                    highlightsMap?.['bike-handover']?.id,
                ].filter(Boolean),
                activity: "acclimatization, rest and explore Paro",
                description:
                    "Your Bhutan adventure begins the moment the aircraft descends into the Paro valley — a dramatic approach through forested ridgelines and terraced farmland that sets the tone for everything that follows. Paro International Airport sits at 2,235 metres and is one of the most visually stunning airports in the world to fly into.Upon arrival, our Ladakhmoto crew will meet you at the terminal and transfer you to your hotel. After check-in and time to freshen up, the afternoon is yours to take a short walk through the town of Paro, browse the local market, and begin acclimatising to the altitude.In the evening, we hold a full tour briefing: maps, route details, bike allocation, and safety protocols. Your Royal Enfield is inspected and signed over. A hearty welcome dinner rounds off the evening, with the sound of the Paro Chhu river below.",
                overnight: 'Hotel in Paro',
                hotel: hotelsMap?.['zhideychen-boutique-hotel']?.id,
            },
            {
                title: 'Paro Local Sightseeing & Acclimatisation',
                highestPeak: '10236',
                distance: '30',
                duration: '3-4',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day2.webp'],
                structuredHighlights: [
                    highlightsMap?.['tiger-nest-monastery']?.id,
                    highlightsMap?.['rinpung-dzong']?.id,
                    highlightsMap?.['national-museum-of-bhutan']?.id,
                    highlightsMap?.['kyichu-lhakhang']?.id,
                ].filter(Boolean),
                activity: "Hike to the iconic Tiger's Nest Monastery, then explore Paro's cultural treasures, including Rinpung Dzong, Kyichu Lhakhang and the National Museum.",
                description:
                    'A day dedicated to settling into Bhutan before the riding begins in earnest. This is not wasted time — the sights around Paro are among the most iconic in the country, and a light ride through the valley prepares both rider and machine for the days ahead. The morning hike to Tiger\'s Nest Monastery is the centrepiece of the day. Perched at 3,120 metres on a sheer cliff face above the valley floor, Paro Taktsang is Bhutan\'s most revered religious site. The two-hour hike through pine forest rewards you with views that are simply unmatched. Bikes rest for the day as this section is done on foot. In the afternoon, ride down to Rinpung Dzong — a fortress-monastery that dominates the valley and houses monks and government offices alike. Continue to Kyichu Lhakhang, one of the oldest temples in Bhutan, built in the 7th century. End the day with a visit to the National Museum for cultural context before returning to the hotel.',
                overnight: 'Hotel in Paro',
                hotel: hotelsMap?.['zhideychen-boutique-hotel']?.id,
            },
            {
                title: 'Paro to Thimphu',
                highestPeak: '7657',
                distance: '55',
                duration: '1-2',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day3.webp'],
                structuredHighlights: [
                    highlightsMap?.['chele-la-pass ']?.id,
                    highlightsMap?.['thimphu-sightseeing']?.id,
                ].filter(Boolean),
                activity: "Ride from Paro to Thimphu through lush mountain valleys, with an optional detour to Chele La Pass, before exploring the capital's iconic Buddha Dordenma and Tashichho Dzong.",
                description:
                    'The first riding day is short but packed with experiences. Enjoy a scenic two-hour ride from Paro to Thimphu, following the Wang Chhu River through lush pine forests and beautiful mountain landscapes. For those seeking an extra adventure, an optional detour to Chele La Pass (3,988 m), Bhutan\'s highest motorable pass, offers breathtaking views of the Himalayas and the stunning Haa Valley. Upon reaching Thimphu, explore Bhutan\'s unique capital, visiting the magnificent Buddha Dordenma statue, Tashichho Dzong, and the lively Clock Tower Square before spending the evening exploring local cafes and craft shops.',
                overnight: 'Hotel in Thimphu ',
                hotel: hotelsMap?.['naksel-urban-hotel']?.id,
            },
            {
                title: 'Thimphu to Punakha via Dochula Pass',
                highestPeak: '10006',
                distance: '75',
                duration: '2-3',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day4.webp'],
                structuredHighlights: [
                    highlightsMap?.['dochula-pass']?.id,
                    highlightsMap?.['memorial-chortens']?.id,
                    highlightsMap?.['punakha-dzong']?.id,
                    highlightsMap?.['mo-chhu-pho-chhu-rivers']?.id,
                ].filter(Boolean),
                activity: "Ride through pine and rhododendron forests to Dochula Pass, admire its 108 memorial chortens and Himalayan views, then descend to explore the magnificent Punakha Dzong.",
                description:
                    "Enjoy one of the most spectacular riding days of the tour as you climb from Thimphu to Dochula Pass (3,050 m), winding through beautiful pine and rhododendron forests. At the summit, admire the iconic 108 memorial chortens and breathtaking views of the eastern Himalayas. The descent to Punakha is equally rewarding, with sweeping mountain roads, lush forests, and warmer valley landscapes. Upon arrival, visit the magnificent 17th-century Punakha Dzong, beautifully situated at the confluence of two rivers, and explore its stunning architecture and gardens.",
                overnight: 'Hotel/Farmhouse Homestay in Punakha',
                hotel: hotelsMap?.['spirit-village-lodge']?.id,
            },
            {
                title: 'Punakha to Phobjikha Valley',
                highestPeak: '9514',
                distance: '85',
                duration: '3-4',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day5.webp'],
                structuredHighlights: [
                    highlightsMap?.['lawala-pass']?.id,
                    highlightsMap?.['phobjikha-valley']?.id,
                    highlightsMap?.['gangtey-monaster']?.id,
                    highlightsMap?.['open-highland-riding']?.id,
                ].filter(Boolean),
                activity: "Cross Lawala Pass into the breathtaking Phobjikha Valley, explore the historic Gangtey Monastery and enjoy panoramic views along the peaceful crane trail through the wetlands.",
                description:
                    'Today\'s ride takes you from the warm valleys of Punakha into the highlands via Lawala Pass, before descending into the breathtaking Phobjikha Valley, one of Bhutan\'s most remote and scenic destinations. Surrounded by lush forests and towering mountains, this beautiful glacial valley is famous for the endangered black-necked cranes that migrate here from Tibet during winter. Spend the afternoon exploring the magnificent Gangtey Monastery, enjoying panoramic valley views, and taking a peaceful walk along the crane trail through the stunning wetlands.',
                overnight: 'Farmhouse Homestay or Guesthouse in Phobjikha',
                hotel: hotelsMap?.['rkpo-green-resort']?.id,
            },
            {
                title: 'Phobjikha to Trongsa',
                highestPeak: '7217',
                distance: '130',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day6.webp'],
                structuredHighlights: [
                    highlightsMap?.['pelela-pass']?.id,
                    highlightsMap?.['trongsa-dzong']?.id,
                    highlightsMap?.['royal-heritage-museum']?.id,
                    highlightsMap?.['mangde-chhu-gorge-views']?.id,
                ].filter(Boolean),
                activity: "Cross the scenic Pelela Pass through central Bhutan's mountain landscapes before exploring the magnificent Trongsa Dzong and Royal Heritage Museum, rich in Bhutanese royal history.",
                description:
                    'Today\'s ride takes you through the spectacular mountain roads of central Bhutan, climbing to Pelela Pass (3,390 m) before descending into the historic town of Trongsa. Enjoy breathtaking landscapes and winding roads as you approach the magnificent Trongsa Dzong, dramatically perched above a deep gorge and known as the ancestral home of Bhutan\'s royal family. Spend the afternoon exploring this historic fortress and the nearby Ta Dzong, now home to the Royal Heritage Museum, showcasing Bhutan\'s rich royal history and cultural treasures.',
                overnight: 'Hotel in Trongsa',
                hotel: hotelsMap?.['yangkhil-resort']?.id,
            },
            {
                title: 'Trongsa to Bumthang',
                highestPeak: '8464',
                distance: '70',
                duration: '2-3',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day7.webp'],
                structuredHighlights: [
                    highlightsMap?.['yotong-la-pass']?.id,
                    highlightsMap?.['bumthang-cultural-valley']?.id,
                    highlightsMap?.['jakar-dzong']?.id,
                    highlightsMap?.['jambay-lhakhang']?.id,
                ].filter(Boolean),
                activity: "Cross the scenic Yotong La Pass into Bumthang, Bhutan's spiritual heartland, and explore its ancient landmarks, including Jambay Lhakhang, Jakar Dzong and Kurjey Lhakhang.",
                description:
                    'Enjoy a scenic ride across Yotong La Pass (3,425 m), surrounded by prayer flags and breathtaking mountain views, before descending into Bumthang, Bhutan\'s spiritual and cultural heartland. Known for its beautiful valleys and ancient monasteries, Bumthang offers a glimpse into the country\'s rich heritage. Spend the afternoon exploring its iconic landmarks, including the 7th-century Jambay Lhakhang, the impressive Jakar Dzong, and Kurjey Lhakhang, where Guru Rinpoche is believed to have meditated.',
                overnight: 'Hotel in Bumthang (Jakar)',
                hotel: hotelsMap?.['samyae-resort']?.id,
            },
            {
                title: 'Bumthang Valley Exploration',
                highestPeak: '9186',
                distance: '60',
                duration: '2-3',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day8.webp'],
                structuredHighlights: [
                    highlightsMap?.['tang-valley']?.id,
                    highlightsMap?.['ura-village']?.id,
                    highlightsMap?.['swiss-farm']?.id,
                    highlightsMap?.['burning-lake']?.id,
                ].filter(Boolean),
                activity: "Explore Bumthang's scenic valleys of Tang and Ura, visiting the sacred Burning Lake, traditional mountain villages and the charming Swiss Farm.",
                description:
                    'Enjoy a relaxed ride through the beautiful valleys of Bumthang, exploring the scenic roads of Tang and Ura, surrounded by apple orchards, traditional farmhouses, and lush forests. Visit Mebar Tsho, the sacred Burning Lake, known for its fascinating spiritual history and stunning river gorge. Continue to Ura village, one of Bhutan\'s highest settlements, offering a glimpse into traditional mountain life. The day can also include a visit to the charming Swiss Farm, famous for its locally produced cheese and dairy products.',
                overnight: 'Hotel in Bumthang (Jakar)',
                hotel: hotelsMap?.['samyae-resort']?.id,
            },
            {
                title: 'Bumthang to Trongsa to Punakha',
                highestPeak: '4101',
                distance: '175',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day9.webp'],
                structuredHighlights: [
                    highlightsMap?.['trongsa']?.id,
                    highlightsMap?.['yotongla-pelela-passes']?.id,
                    highlightsMap?.['punakha-valley']?.id,
                ].filter(Boolean),
                activity: "Cross Yotong La and Pelela Passes through central Bhutan, stopping in Trongsa before descending into the warmer, lush landscapes of the Punakha Valley.",
                description:
                    'Today\'s ride takes you back through the heart of central Bhutan, crossing the scenic Yotong La and Pelela Passes as you make your way towards the warmer Punakha Valley. Enjoy spectacular mountain views along the winding roads, with a refreshing lunch stop in Trongsa before continuing west. As you descend, watch the landscape transform from rugged alpine mountains to lush green valleys, rice paddies, and banana plantations. Arrive in Punakha by late afternoon and unwind at a traditional farmhouse homestay or hotel, enjoying a delicious dinner prepared with fresh local ingredients.',
                overnight: 'Hotel/Homestay in Punakha',
                hotel: hotelsMap?.['spirit-village-lodge']?.id,
            },
            {
                title: 'Punakha to Thimphu via Dochula Pass',
                highestPeak: '10006',
                distance: '75',
                duration: '2-3',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day10.webp'],
                structuredHighlights: [
                    highlightsMap?.['dochula-pass']?.id,
                    highlightsMap?.['thimphu-sightseeing']?.id,
                    highlightsMap?.['textile-museum']?.id,
                    highlightsMap?.['motithang-takin-preserve']?.id,
                ].filter(Boolean),
                activity: "Ride back across Dochula Pass with spectacular Himalayan views, then explore Thimphu's Textile Museum and Takin Preserve before celebrating the adventure with a farewell dinner.",
                description:
                    'Enjoy another spectacular ride across Dochula Pass, with breathtaking panoramic views of the Himalayan peaks along the way, before descending back into Thimphu. Spend the afternoon exploring more of the capital, including the Textile Museum, showcasing Bhutan\'s traditional weaving heritage, and the Motithang Takin Preserve, home to the country\'s unique national animal. In the evening, unwind over a farewell dinner with the group as you share riding experiences and prepare for the final days of your Himalayan adventure.',
                overnight: 'Hotel in Thimphu',
                hotel: hotelsMap?.['naksel-urban-hotel']?.id,
            },
            {
                title: 'Thimphu to Paro',
                highestPeak: '7332',
                distance: '55',
                duration: '1-2',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['bhutan-adventure-day11.webp'],
                structuredHighlights: [
                    highlightsMap?.['drukgyel-dzong-ruins']?.id,
                    highlightsMap?.['chomolhari-views']?.id,
                    highlightsMap?.['farewell-dinner']?.id,
                ].filter(Boolean),
                activity: "Enjoy a scenic final ride to Paro, visit the historic Drukgyel Dzong with views of Mount Chomolhari, and celebrate your Bhutan adventure with a farewell dinner.",
                description:
                    'Enjoy a relaxed final ride from Thimphu to Paro, following the scenic river gorge through beautiful Himalayan landscapes. Upon arrival, visit the historic ruins of Drukgyel Dzong, offering stunning views of the snow-capped Chomolhari peak on a clear day. In the afternoon, hand over your motorcycles to the crew for a final inspection before gathering for a memorable farewell dinner featuring traditional Bhutanese cuisine. Celebrate the incredible journey, share stories from the road, and cherish the friendships and memories made along the way.',
                overnight: 'Hotel in Paro',
                hotel: hotelsMap?.['zhideychen-boutique-hotel']?.id,
            },
            {
                title: 'Farewell Tour: Departure from Paro (Bhutan)',
                highestPeak: null,
                distance: null,
                duration: null,
                difficulty: null,
                accommodation: [],
                meal: [],
                activity: null,
                description:
                    'After a final breakfast at the hotel, our team will transfer you to Paro International Airport for your onward flight. As you take off, enjoy one last glimpse of Bhutan\'s breathtaking mountains and valleys from above. Depart with unforgettable memories of spectacular rides, incredible landscapes, rich culture, and friendships made along the way. Though the journey comes to an end, the spirit of the Himalayas will stay with you forever!',
                overnight: null,
            },
        ],
        dates: [
            {
                start: "2027-01-03T11:30:00.000Z",
                end: "2027-01-14T11:30:00.000Z",
                status: "open"
            },

            {
                start: "2027-02-05T11:30:00.000Z",
                end: "2027-02-16T11:30:00.000Z",
                status: "open"
            },

            {
                start: "2027-03-01T11:30:00.000Z",
                end: "2027-03-12T11:30:00.000Z",
                status: "open"
            },

        ],
        cost: [
            {
                travelMode: 'solo-rider',
                "vehicleProvided": "himalayan-452-bs6",
                costPerPerson: 2800,
            },
            {
                travelMode: 'dual-ride',
                "vehicleProvided": "himalayan-452-bs6",
                costPerPerson: 2200,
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
        startEndCity: 'Paro - Paro',
        minCost: '1800',
        cutOutCost: '2500',
        categories: [
            categoriesMap?.['bike-tour'],
            categoriesMap?.['extreme'],
        ].filter(Boolean),
        meta: {
            description:
                'Hotel, Meal, Fuel & Mechanic included | Paro, Thimphu, Punakha, Phobjikha, Trongsa, Bumthang and Paro. 100% TRAVELLERS SATISFACTION GUARANTEED!',
            image: mediaMap['bhutan-adventure-twitter.webp'],
            title:
                'Bhutan Adventure | 12 Day, 864 km, 452cc BSVI @ $1800',
        },
        relatedPosts: [],
        title: 'Bhutan Adventure',
    }
}
