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

export const rajasthanAdventure: (
    args: PostArgs,
) => RequiredDataFromCollectionSlug<'bikingAdventures'> = ({ mediaMap, author, highlightsMap, hotelsMap, categoriesMap, locationsMap }) => {
    return {
        slug: 'rajasthan-adventure',
        _status: 'published',
        authors: [author],
        location: [
            locationsMap?.['rajasthan'],
        ].filter(Boolean),
        heroImage: mediaMap['rajasthan-adventure-slide.webp'],
        homeImage: mediaMap['rajasthan-adventure-home.webp'],
        duration: '13N/14D',
        distance: '2406',
        highestPeak: '4101',
        difficulty: 'hard',
        accommodation: ['hotel', 'resort'],
        meal: ['breakfast', 'dinner'],
        overviewImage: mediaMap['rajasthan-adventure-overview.webp'],
        overviewGallery: [
            { image: mediaMap['rajasthan-adventure-overview-gallery-image-1.webp'] },
            { image: mediaMap['rajasthan-adventure-overview-gallery-image-2.webp'] },
            { image: mediaMap['rajasthan-adventure-overview-gallery-image-3.webp'] },
            { image: mediaMap['rajasthan-adventure-overview-gallery-image-4.webp'] },
        ],
        overviewMap: "<iframe src=\"https://www.google.com/maps/d/embed?mid=1EzILsy7FdLmMkY7VKB8DWg_buMBFjOU&ehbc=2E312F\" width=\"640\" height=\"480\"></iframe>",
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
                                text: "The Royal Rajasthan Motorcycle Tour is a 14-day journey through the most iconic landscapes, royal cities, and desert horizons of India's most storied state. Starting and finishing in Delhi, the route sweeps west across the Shekhawati plains to Bikaner, then deep into the Thar Desert to the golden citadel of Jaisalmer, before arcing south through the Blue City of Jodhpur and into the romantic lake district of Udaipur. The return leg climbs through the Aravalli hills, pauses at the sacred ghats of Pushkar, and sweeps into the Pink City of Jaipur, closing with a final day's ride to Agra and the greatest monument in India.",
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
                                text: 'This is a tour for riders who want more than scenery. Every overnight stop has been chosen for its heritage character and cultural depth. The roads range from sweeping desert highways to winding Aravalli mountain roads — a variety that keeps the riding consistently engaging without demanding extreme technical skill. Our experienced road captain and fully equipped support crew accompany you at every stage, ensuring the logistics are seamless and the riding experience is pure.',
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
                media: mediaMap['rajasthan-adventure-day1.webp'],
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
                title: 'Delhi to Mandawa by luxury bus or private taxi',
                highestPeak: '1037',
                distance: '250',
                duration: '5-6',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day2.webp'],
                structuredHighlights: [
                    highlightsMap?.['shekhawati-frescoes']?.id,
                    highlightsMap?.['havelis']?.id,
                    highlightsMap?.['mandawa-town-walk']?.id,
                    highlightsMap?.['bike-handover']?.id,
                ].filter(Boolean),
                activity: "Travel from Delhi to Mandawa, Rajasthan's famous open-air art gallery, and explore its colourful frescoed havelis and charming historic bazaar.",
                description:
                    "Your Rajasthan odyssey begins with a comfortable private bus journey from Delhi, crossing the agricultural plains of Haryana into the drier landscapes of Rajasthan. After approximately six hours, arrive in Mandawa, a historic trading town in the Shekhawati region, famous as Rajasthan's open-air art gallery for its beautifully painted havelis adorned with colourful frescoes depicting gods, battles, and European influences. Check into your heritage accommodation and spend the evening exploring the narrow lanes of the old bazaar, soaking in the charm and culture of Rajasthan as your adventure begins.",
                overnight: 'Heritage Hotel in Mandawa',
                hotel: hotelsMap?.['hotel-mandawa-vilas']?.id,
            },
            {
                title: 'Mandawa to Bikaner',
                highestPeak: '',
                distance: '192',
                duration: '3-4',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day3.webp'],
                structuredHighlights: [
                    highlightsMap?.['shekhawati-countryside']?.id,
                    highlightsMap?.['junagarh-fort']?.id,
                    highlightsMap?.['karni-mata-temple']?.id,
                ].filter(Boolean),
                activity: "Ride across the open landscapes of Shekhawati to Bikaner, explore the magnificent Junagarh Fort, and optionally visit the famous Karni Mata Temple.",
                description:
                    'Kick off your first day of riding on a Royal Enfield as you leave Mandawa and head towards Bikaner through the vast, open landscapes of Shekhawati. Covering approximately 192 km on mostly smooth roads, this is the perfect opportunity to settle into the rhythm of the ride. Upon arrival in Bikaner, explore the magnificent Junagarh Fort, one of Rajasthan\'s few great forts never captured in battle. You can also take an optional ride to the famous Karni Mata Temple at Deshnoke, home to thousands of sacred rats. End the day by sampling Bikaner\'s legendary local delicacies, including kachori, bhujia, and traditional sweets.',
                overnight: 'Heritage Hotel in Bikaner',
                hotel: hotelsMap?.['cavalry-villa-bikaner']?.id,
            },
            {
                title: 'Bikaner to Jaisalmer     ',
                highestPeak: '',
                distance: '320',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day4.webp'],
                structuredHighlights: [
                    highlightsMap?.['thar-desert']?.id,
                    highlightsMap?.['sam-sand-dunes']?.id,
                    highlightsMap?.['golden-city']?.id,
                ].filter(Boolean),
                activity: "Ride deep into the Thar Desert through vast sandy landscapes to Jaisalmer, the Golden City, and explore its magnificent 800-year-old living fort.",
                description:
                    'Today\'s ride takes you deep into the heart of the Thar Desert on a 320 km journey from Bikaner to Jaisalmer. Ride through vast desert landscapes, rolling sand dunes, and endless camel-dotted plains, with refreshing breaks at local roadside dhabas. As you approach Jaisalmer, watch the magnificent golden sandstone walls of Jaisalmer Fort emerge from the desert horizon. Known as the Golden City, Jaisalmer welcomes you with its timeless charm. Check into your accommodation and spend the evening exploring the narrow lanes of the 800-year-old living fort, still home to thousands of residents.',
                overnight: 'Heritage Hotel in Jaisalmer',
                hotel: hotelsMap?.['fort-villa']?.id,
            },
            {
                title: 'Jaisalmer to Jodhpur',
                highestPeak: '',
                distance: '281',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day5.webp'],
                structuredHighlights: [
                    highlightsMap?.['desert-transition']?.id,
                    highlightsMap?.['mehrangarh-fort']?.id,
                    highlightsMap?.['blue-city-panoramas']?.id,
                ].filter(Boolean),
                activity: "Ride from the Thar Desert to Jodhpur, the Blue City, and explore the magnificent Mehrangarh Fort and vibrant old-city bazaars.",
                description:
                    "Today's 281 km ride takes you from Jaisalmer to Jodhpur, as the sandy landscapes of the Thar Desert gradually give way to the rocky terrain of the Marwar region. Ride through scenic countryside, traditional villages, and vibrant rural landscapes before arriving in the magnificent Blue City. Dominating the skyline is the impressive Mehrangarh Fort, perched atop a 125-metre rocky cliff and overlooking the city's famous blue-painted houses. In the evening, explore the lively old-city bazaars beneath the fort, soaking in Rajasthan's colourful culture, local flavours, and timeless charm.",
                overnight: 'Heritage Hotel in Jodhpur',
                hotel: hotelsMap?.['the-mandore']?.id,
            },
            {
                title: 'Jodhpur to Ghanerao',
                highestPeak: '',
                distance: '161',
                duration: '3-4',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day6.webp'],
                structuredHighlights: [
                    highlightsMap?.['aravalli-range']?.id,
                    highlightsMap?.['kumbhalgarh-wildlife-sanctuary']?.id,
                    highlightsMap?.['ghanerao-village']?.id,
                ].filter(Boolean),
                activity: "Ride through the scenic Aravalli Hills, passing forested landscapes and traditional villages before arriving in historic Ghanerao for a stay in a heritage Rajput castle.",
                description:
                    'Today\'s 161 km ride takes you from Jodhpur into the scenic Aravalli Hills, one of the world\'s oldest mountain ranges. Enjoy winding roads through forested hills, traditional villages, and charming countryside, with opportunities to spot peacocks and nilgai along the way. Arrive in Ghanerao, a beautiful historic village tucked away in the hills, offering an authentic glimpse of rural Rajasthan. Check into a magnificent Rajput castle converted into a heritage guesthouse and spend the evening enjoying the peaceful surroundings and exploring the village at leisure.',
                overnight: 'Heritage Resort in Ghanerao',
                hotel: hotelsMap?.['raj-leela-heritage-resort']?.id,
            },
            {
                title: 'Ghanerao to Udaipur',
                highestPeak: '',
                distance: '135',
                duration: '3-4',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day7.webp'],
                structuredHighlights: [
                    highlightsMap?.['kumbhalgarh-fort']?.id,
                    highlightsMap?.['aravalli-range']?.id,
                ].filter(Boolean),
                activity: "Ride through the scenic Aravalli Hills, visit the magnificent Kumbhalgarh Fort, and continue to Udaipur, the City of Lakes, for an evening by Lake Pichola.",
                description:
                    'Today\'s ride takes you through the stunning Aravalli Hills towards Udaipur, with winding mountain roads, lush forests, and breathtaking valley views along the way. A visit to the magnificent Kumbhalgarh Fort, a UNESCO-listed fortress famous for having the second-longest wall in the world after the Great Wall of China, is highly recommended. Continue towards Udaipur, the beautiful City of Lakes, known for its magnificent white-marble palaces and interconnected lakes. Upon arrival, check into your hotel and spend the evening soaking in the charm of the city, with a relaxing stroll along the picturesque Lake Pichola.',
                overnight: 'Heritage Hotel in Udaipur',
                hotel: hotelsMap?.['the-sierra']?.id,
            },
            {
                title: 'Udaipur Local Exploration     ',
                highestPeak: '',
                distance: '90',
                duration: '2-3',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day8.webp'],
                structuredHighlights: [
                    highlightsMap?.['city-palace']?.id,
                    highlightsMap?.['lake-pichola']?.id,
                    highlightsMap?.['sajjangarh-monsoon-palace']?.id,
                    highlightsMap?.['jagdish-temple']?.id,
                ].filter(Boolean),
                activity: "Explore Udaipur's royal heritage with visits to the Monsoon Palace, City Palace and Jagdish Temple, browse the colourful old-city bazaars, or enjoy a boat ride on Lake Pichola.",
                description:
                    'Enjoy a relaxed day exploring the beautiful City of Lakes, Udaipur. Take a scenic bike ride to the Sajjangarh Monsoon Palace for panoramic views of the city, followed by a visit to the magnificent City Palace, showcasing centuries of royal architecture. Spend the afternoon exploring the old city\'s charming lanes, browsing the Hathi Pol bazaar, visiting the historic Jagdish Temple, or enjoying a boat ride on Lake Pichola to admire the iconic Lake Palace. With no long rides planned, take your time soaking in Udaipur\'s royal heritage, lakeside beauty, and vibrant culture.',
                overnight: 'Heritage Hotel in Udaipur',
                hotel: hotelsMap?.['the-sierra']?.id,
            },
            {
                title: 'Udaipur to Pushkar',
                highestPeak: '',
                distance: '280',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day9.webp'],
                structuredHighlights: [
                    highlightsMap?.['aravalli-northern-corridors']?.id,
                    highlightsMap?.['ajmer-ghats']?.id,
                    highlightsMap?.['pushkar-lake']?.id,
                ].filter(Boolean),
                activity: "Ride through the Aravalli Hills and rural Rajasthan to sacred Pushkar, exploring its colourful streets and witnessing the evening aarti ceremony beside the holy lake.",
                description:
                    'Today\'s 280 km ride takes you north from Udaipur through the scenic Aravalli Hills and across the plains of central Rajasthan, passing charming towns and rural landscapes along the way. Via Ajmer, cross a low mountain pass before descending into the sacred town of Pushkar, nestled around a beautiful holy lake. Known for its ancient temples, colourful streets, and spiritual atmosphere, Pushkar offers a unique cultural experience. In the evening, visit the lake\'s ghats and witness the beautiful aarti ceremony, as glowing lamps illuminate the water at sunset.',
                overnight: 'Heritage Hotel in Pushkar',
                hotel: hotelsMap?.['brahma-horizon-hotel']?.id,
            },
            {
                title: 'Pushkar to Jaipur',
                highestPeak: '',
                distance: '200',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day10.webp'],
                structuredHighlights: [
                    highlightsMap?.['rajasthan-heartland-riding']?.id,
                    highlightsMap?.['pink-city']?.id,
                    highlightsMap?.['hawa-mahal']?.id,
                ].filter(Boolean),
                activity: "Ride to Jaipur, the Pink City, and explore its vibrant old town, admiring the iconic Hawa Mahal and its magnificent illuminated façade.",
                description:
                    'Today\'s 200 km ride takes you from Pushkar to Jaipur, Rajasthan\'s famous Pink City. Enjoy a comfortable journey through the heart of Rajasthan, crossing scenic hills and open highways before arriving in the vibrant state capital. Known for its distinctive pink sandstone architecture, Jaipur offers a wonderful blend of royal heritage and bustling city life. After checking into your hotel, explore the old city in the evening and admire the beautifully illuminated Hawa Mahal, the iconic Palace of Winds, famous for its 953 windows.',
                overnight: 'Heritage Hotel in Jaipur',
                hotel: hotelsMap?.['lalluji-luxe']?.id,
            },
            {
                title: 'Jaipur Local Exploration',
                highestPeak: '',
                distance: '35',
                duration: '1',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day11.webp'],
                structuredHighlights: [
                    highlightsMap?.['amber-fort']?.id,
                    highlightsMap?.['city-palace']?.id,
                    highlightsMap?.['jantar-mantar']?.id,
                    highlightsMap?.['jaipur-bazaars']?.id,
                ].filter(Boolean),
                activity: "Explore Jaipur's royal landmarks, including Amber Fort, City Palace and Jantar Mantar, browse the colourful bazaars and celebrate your Rajasthan adventure with a farewell dinner.",
                description:
                    'Spend the day exploring Jaipur, a UNESCO World Heritage city rich in royal history and architecture. Take a short ride to the magnificent Amber Fort, known for its grand sandstone architecture, mirrored halls, and stunning views of the Aravalli Hills. Back in the old city, visit the historic City Palace and Jantar Mantar, an extraordinary 18th-century astronomical observatory. Spend the afternoon exploring Jaipur\'s vibrant bazaars, including Johari Bazaar for jewellery and Bapu Bazaar for textiles and handicrafts. In the evening, gather for a special farewell dinner to celebrate the incredible riding journey and memories made along the way.',
                overnight: 'Heritage Hotel in Jaipur',
                hotel: hotelsMap?.['lalluji-luxe']?.id,
            },
            {
                title: 'Jaipur to Agra',
                highestPeak: '',
                distance: '258',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day12.webp'],
                structuredHighlights: [
                    highlightsMap?.['fatehpur-sikri']?.id,
                    highlightsMap?.['taj-mahal']?.id,
                    highlightsMap?.['agra-fort']?.id,
                ].filter(Boolean),
                activity: "Ride the Golden Triangle route to Agra, stopping at the magnificent Fatehpur Sikri before visiting the iconic Taj Mahal and celebrating the completion of your Rajasthan motorcycle adventure.",
                description:
                    'Enjoy the final riding day of your Rajasthan adventure as you travel from Jaipur to Agra along the historic Golden Triangle route. En route, stop at the magnificent Fatehpur Sikri, Emperor Akbar\'s 16th-century former capital, renowned for its grand sandstone palaces, mosques, and courtyards. Continue through the Yamuna plains to Agra, home to one of the world\'s most iconic monuments, the Taj Mahal. Witness its breathtaking white marble architecture, built by Shah Jahan in memory of his beloved wife, ideally during the golden hour. After 12 incredible days on the road, hand over your motorcycles and celebrate the completion of an unforgettable journey filled with adventure, culture, and memories.',
                overnight: 'Hotel in Agra',
                hotel: hotelsMap?.['holiday-inn-agra']?.id,
            },
            {
                title: 'Agra to Delhi',
                highestPeak: '',
                distance: '230',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['rajasthan-adventure-day13.webp'],
                structuredHighlights: [
                    highlightsMap?.['farewell-dinner']?.id,
                ].filter(Boolean),
                activity: "Travel back to Delhi via the Yamuna Expressway, concluding your Rajasthan motorcycle adventure with a special farewell dinner and unforgettable memories.",
                description:
                    'Enjoy a relaxed final breakfast in Agra before beginning your comfortable five-hour journey back to Delhi via the Yamuna Expressway. Arrive by early afternoon, with drop-offs arranged at Delhi Airport or a central city hotel according to your onward travel plans. As you return to the capital, look back on 12 unforgettable days of riding through Rajasthan\'s golden deserts, historic forts, colourful cities, beautiful lakes, and cultural treasures. Take home incredible memories, new friendships, and stories from an adventure of a lifetime. Until the next ride!',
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
                start: "2027-02-16T11:30:00.000Z",
                end: "2027-02-28T11:30:00.000Z",
                status: "open"
            },

            {
                start: "2027-03-03T11:30:00.000Z",
                end: "2027-03-15T11:30:00.000Z",
                status: "open"
            },

            {
                start: "2027-04-21T11:30:00.000Z",
                end: "2027-04-02T11:30:00.000Z",
                status: "open"
            },
        ],
        cost: [
            {
                travelMode: 'solo-rider',
                "vehicleProvided": "himalayan-452-bs6",
                costPerPerson: 3500,
            },
            {
                travelMode: 'dual-ride',
                "vehicleProvided": "himalayan-452-bs6",
                costPerPerson: 2800,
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
        cutOutCost: '2200',
        categories: [
            categoriesMap?.['bike-tour'],
            categoriesMap?.['extreme'],
        ].filter(Boolean),
        meta: {
            description:
                'Hotel, Meal, Fuel & Mechanic included | Delhi, Mandawa, Bikaner, Jaisalmer, Jodhpur, Pushkar, Jaipur & Agra . 100% TRAVELLERS SATISFACTION GUARANTEED!',
            image: mediaMap['rajasthan-adventure-twitter.webp'],
            title:
                'Rajasthan Adventure | 14 Day, 864 km, 452cc BSVI @ $2000',
        },
        relatedPosts: [],
        title: 'Rajasthan Adventure',
    }
}
