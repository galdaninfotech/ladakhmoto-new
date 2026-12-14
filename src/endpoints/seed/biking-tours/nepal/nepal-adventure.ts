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

export const nepalAdventure: (
    args: PostArgs,
) => RequiredDataFromCollectionSlug<'bikingAdventures'> = ({ mediaMap, author, highlightsMap, hotelsMap, categoriesMap, locationsMap }) => {
    return {
        slug: 'nepal-adventure',
        _status: 'published',
        authors: [author],
        location: [
            locationsMap?.['nepal'],
        ].filter(Boolean),
        heroImage: mediaMap['nepal-adventure-slide.webp'],
        homeImage: mediaMap['nepal-adventure-home.webp'],
        duration: '11N/12D',
        distance: '1356',
        highestPeak: '19024',
        difficulty: 'hard',
        accommodation: ['hotel', 'resort'],
        meal: ['breakfast', 'dinner'],
        overviewImage: mediaMap['nepal-adventure-overview.webp'],
        overviewGallery: [
            { image: mediaMap['nepal-adventure-overview-gallery-image-1.webp'] },
            { image: mediaMap['nepal-adventure-overview-gallery-image-2.webp'] },
            { image: mediaMap['nepal-adventure-overview-gallery-image-3.webp'] },
            { image: mediaMap['nepal-adventure-overview-gallery-image-4.webp'] },
        ],
        overviewMap: "<iframe src=\"https://www.google.com/maps/d/embed?mid=14is_h3NGo3iNhhRKHjE8J6fOi1PG2pY&ehbc=2E312F\" width=\"640\" height=\"480\"></iframe>",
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
                                text: "Nepal is not just a destination — it is a riding experience unlike anything else in the Himalayas. This 12-day motorcycle expedition takes you from the ancient streets of Kathmandu through the lush jungles of Chitwan, across the lakeside serenity of Pokhara, and deep into the Mustang and Annapurna circuits — routes that combine tarmac switchbacks, river-hugging trails, and raw off-road tracks in one unforgettable loop.",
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
                                text: 'You will ride through rhododendron forests, cross suspension bridges over glacial rivers, and push your machine through the legendary off-road section between Tal and Manang. Every kilometer of this tour is crafted to deliver the full spectrum of Himalayan motorcycling — from gentle valley roads to demanding high-altitude challenges. Nepal rewards the rider who comes prepared and leaves with stories worth telling for a lifetime.',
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
                title: 'Arrival in Nepal Kathmandu',
                highestPeak: '4593',
                distance: '',
                duration: '',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day1.webp'],
                structuredHighlights: [
                    highlightsMap?.['thamel-market']?.id,
                    highlightsMap?.['bike-handover']?.id,
                ].filter(Boolean),
                activity: "acclimatization, rest and team briefing",
                description:
                    "our Nepal adventure begins the moment you land in Tribhuvan International Airport. Our team will be waiting to receive you and transfer you to your hotel in the heart of Kathmandu. Spend the afternoon settling in and getting your first taste of the city's electric energy — the narrow lanes of Thamel, the scent of incense from ancient temples, and the unmistakable buzz of a city that sits at the gateway to the Himalayas. In the evening, the entire group comes together for a welcome dinner and comprehensive tour briefing. Our road captain will walk you through the route, terrain expectations, group riding protocols, and emergency procedures. Your Royal Enfield motorcycle will be inspected and handed over, giving you time to get acquainted with your machine before Day 2. Rest well — the roads ahead are extraordinary.",
                overnight: 'Hotel in Kathmandu',
                hotel: hotelsMap?.['hotel-thrive']?.id,
            },
            {
                title: 'kathmandu to Chitwan Via Kulekhani',
                highestPeak: '5020',
                distance: '180',
                duration: '5-6',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day2.webp'],
                structuredHighlights: [
                    highlightsMap?.['kulekhani-reservoir']?.id,
                    highlightsMap?.['terai-plains']?.id,
                    highlightsMap?.['chitwan-national-park']?.id,
                ].filter(Boolean),
                activity: "Ride through the scenic Chandragiri Hills and Kulekhani Reservoir before descending into Nepal's Terai plains to reach Chitwan National Park.",
                description:
                    'After breakfast, saddle up for your first full day of riding. Leaving Kathmandu\'s urban sprawl behind, the road quickly climbs and twists through the Chandragiri hills before descending toward the emerald waters of the Kulekhani Reservoir. This route is one of Nepal\'s most scenic — the reservoir reflects the surrounding forested ridgelines and the road hugs its edges for a magnificent stretch.Beyond Kulekhani, the terrain shifts dramatically as you drop out of the hills and onto the flat Terai plains — Nepal\'s tropical lowland belt. The riding here is fast and open, a welcome contrast to the mountain switchbacks. By afternoon, you\'ll enter the buffer zone of Chitwan National Park, where the forest closes in around the road and you may catch your first glimpse of wildlife — deer, langurs, or even a distant rhino. Arrive in Chitwan and check into your resort. The evening is yours to unwind by the riverside or explore the village of Sauraha.',
                overnight: 'Hotel in Chitwan',
                hotel: hotelsMap?.['regenta-resort']?.id,
            },
            {
                title: 'Chitwan to Pokhara',
                highestPeak: '2697',
                distance: '160',
                duration: '4-5',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day3.webp'],
                structuredHighlights: [
                    highlightsMap?.['prithvi-highway']?.id,
                    highlightsMap?.['trishuli']?.id,
                    highlightsMap?.['marsyangdi-river-valleys']?.id,
                    highlightsMap?.['pokhara-lakeside']?.id,
                    highlightsMap?.['annapurna-range-views']?.id,
                ].filter(Boolean),
                activity: "Follow the scenic Prithvi Highway alongside the Trishuli River, enjoying spectacular Annapurna and Machhapuchhare views before arriving at lakeside Pokhara.",
                description:
                    'Today\'s ride along the Prithvi Highway is widely regarded as one of the most beautiful road journeys in Nepal. Leaving Chitwan, the road immediately begins climbing through river gorge country — the Trishuli River runs alongside for much of the route, its turquoise waters crashing through boulders far below the highway. The road is well-surfaced and the corners are satisfying, rewarding riders who enjoy a flowing, rhythmic pace through mountain scenery. As you approach Pokhara, the Annapurna massif begins to dominate the northern skyline — Machhapuchhare (Fishtail Mountain) rising impossibly sharp against the sky. The final descent into the Pokhara valley, with Phewa Lake shimmering below, is a moment that stops first-time visitors in their tracks. Check into your lakeside hotel. The evening in Pokhara is relaxed and vibrant — stroll the lakeside promenade, watch the Annapurna range glow at sunset, and fuel up for the mountain days ahead.',
                overnight: 'Hotel in Pokhara lakeside',
                hotel: hotelsMap?.['bar-peepal-resort']?.id,
            },
            {
                title: 'Pokhara to Kalopani',
                highestPeak: '8300',
                distance: '125',
                duration: '4-5',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day4.webp'],
                structuredHighlights: [
                    highlightsMap?.['kali-gandaki-gorge']?.id,
                    highlightsMap?.[' annapurna-dhaulagiri-views']?.id,
                    highlightsMap?.['kalopani-village']?.id,
                ].filter(Boolean),
                activity: "Ride through the spectacular Kali Gandaki Gorge, passing Beni and Tatopani, with breathtaking views of the Annapurna and Dhaulagiri massifs en route to Kalopani.",
                description:
                    "This is the day the mountains truly take over. Leaving Pokhara on the Beni-Jomsom Highway, the road enters the Kali Gandaki Gorge — carved between the Annapurna and Dhaulagiri massifs, it is the deepest gorge on Earth. The scale here is humbling. Walls of rock rise thousands of metres on both sides while the glacial Kali Gandaki River roars below. The road is sealed but narrow, demanding full focus and rewarding it with scenery that feels prehistoric. Riding deeper into the gorge, you'll pass through the ancient trading towns of Beni and Tatopani before continuing northward toward Kalopani. The altitude climbs steadily and the vegetation thins. By the time you reach Kalopani, you are standing between two of the world's highest mountains — Annapurna I (8,091 m) to the east, and Dhaulagiri (8,167 m) to the west. Few places on earth offer this perspective from the road.Arrive in Kalopani and settle into your guesthouse. The air is crisp, the silence is vast, and the mountains are right outside your window.",
                overnight: 'Guest House in Kalopani',
                hotel: hotelsMap?.['kalopani-guest-house']?.id,
            },
            {
                title: 'Kalopani to Muktinath and return to Tatopani',
                highestPeak: '12172',
                distance: '120',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['gh'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day5.webp'],
                structuredHighlights: [
                    highlightsMap?.['muktinath-temple']?.id,
                    highlightsMap?.['jomsom-airstrip']?.id,
                    highlightsMap?.['mustang-valley']?.id,
                    highlightsMap?.['tatopani-hot-springs']?.id,
                ].filter(Boolean),
                activity: "Ride through Marpha and Jomsom to the sacred Muktinath Temple (3,710 m), then descend to Tatopani to relax in its natural hot springs.",
                description:
                    'oday is the high point of the tour — in every sense. Departing Kalopani early, you ride north through Marpha and Jomsom, passing the famous high-altitude airstrip where Twin Otters land between the peaks. Beyond Jomsom, the landscape shifts into a raw, wind-swept plateau of the kind more associated with Tibet than Nepal. The road surface becomes increasingly demanding — loose gravel, river crossings, and sharp climbs test your riding skills. The push to Muktinath at 3,710 m is the crown of this tour. One of the most sacred pilgrimage sites in Hinduism and Buddhism, the Muktinath Temple complex sits beneath snow-streaked ridges with sweeping views across the trans-Himalayan plateau. Reaching here on a motorcycle is a genuine achievement. Spend time at the temple, take in the altitude, and absorb the extraordinary remoteness of this place. The return descent brings you back south through the gorge, this time continuing to Tatopani — famous across Nepal for its natural hot springs fed by geothermal vents on the banks of the Kali Gandaki. After the exertion of the day\'s riding, soaking in these warm thermal pools beneath canyon walls is a deeply earned reward.',
                overnight: 'Guesthouse in Tatopani',
                hotel: hotelsMap?.['bhotekoshi-heli-resort']?.id,
            },
            {
                title: 'Tatopani to Pokhara',
                highestPeak: '2697',
                distance: '103',
                duration: '3-4',
                difficulty: 'medium',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day6.webp'],
                structuredHighlights: [
                    highlightsMap?.['kali-gandaki-gorge']?.id,
                    highlightsMap?.['kusma-suspension-bridge']?.id,
                    highlightsMap?.['beni-river-confluence']?.id,
                ].filter(Boolean),
                activity: "Ride south through the spectacular Kali Gandaki Gorge, stopping at Kusma's famous suspension bridge before returning to Pokhara for a relaxing evening.",
                description:
                    'The return ride south through the Kali Gandaki Gorge offers a completely different visual experience — riding in the opposite direction changes every perspective, and the morning light now falls differently across the canyon walls. The road flows well and the distance is comfortable, allowing a relaxed riding pace with stops for photography or roadside dal bhat at a local teahouse. Near Kusma, detour to view one of Nepal\'s most dramatic suspension bridges spanning the gorge far below — a reminder of how the local communities have always navigated this extraordinary landscape. The road then follows the river back down to Beni and onto the Prithvi Highway toward Pokhara. Arrive in Pokhara by early afternoon with a free evening to explore at leisure — perhaps a boat ride on Phewa Lake, a visit to the World Peace Pagoda, or simply a well-deserved rest. Tomorrow, a new circuit begins.',
                overnight: 'Hotel in Pokhara (Lakeside)',
                hotel: hotelsMap?.['bar-peepal-resort']?.id,
            },
            {
                title: 'Pokhara to Tal',
                highestPeak: '5495',
                distance: '147',
                duration: '5-6',
                difficulty: 'medium',
                accommodation: ['gh'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day7.webp'],
                structuredHighlights: [
                    highlightsMap?.['marsyangdi-river-valley']?.id,
                    highlightsMap?.['annapurna-circuit']?.id,
                    highlightsMap?.['chamje-gorge']?.id,
                    highlightsMap?.['tal-village-meadow']?.id,
                ].filter(Boolean),
                activity: "Ride along the turquoise Marsyangdi River through dramatic mountain gorges, waterfalls and rugged trails to the picturesque village of Tal.",
                description:
                    'Leaving Pokhara on a new heading, today\'s ride takes you northeast into the lower reaches of the famous Annapurna Circuit. The route follows the Marsyangdi River upstream — a river of extraordinary turquoise colour that will be your companion for the next three days. The road begins paved but progressively transitions as you push deeper into the valley. Bridges, tunnels blasted through rock faces, and roadside waterfalls make this one of the most dramatic approach rides of the entire tour. The gorge narrows dramatically at Chamje — where sheer cliffs rise hundreds of metres from the river and the road is barely carved into the rock wall. This is a stretch that demands respect and rewards composure. Beyond Chamje, the valley opens slightly and the riding becomes more flowing as you approach the village of Tal. Tal sits on a flat glacial meadow beside the Marsyangdi River — a natural overnight camp on the Annapurna Circuit. The silence here after dark is complete. The stars at this altitude are breathtaking. Rest well; tomorrow the real off-road begins.',
                overnight: 'Guesthouse/Lodge in Tal',
                hotel: hotelsMap?.['hotel-middle-path']?.id,
            },
            {
                title: 'Tal to Manang (offroad)',
                highestPeak: '11545',
                distance: '60',
                duration: '4-6',
                difficulty: 'hard',
                accommodation: ['gh'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day8.webp'],
                structuredHighlights: [
                    highlightsMap?.['offroading']?.id,
                    highlightsMap?.['annapurna-circuit']?.id,
                    highlightsMap?.['chame-village']?.id,
                    highlightsMap?.['manang-valley']?.id,
                ].filter(Boolean),
                activity: "Tackle the challenging off-road trail from Tal to Manang, navigating rocky tracks, river crossings and dense forests before reaching the spectacular Himalayan valley surrounded by towering snow-capped peaks.",
                description:
                    'Today\'s 60 kilometres will take longer than most days twice its distance. This is the heart of the tour\'s off-road challenge — the unmade track between Tal and Manang is the Annapurna Circuit as it was ridden for decades before the lower sections were paved. It is raw, demanding, and completely spectacular. The track climbs steadily through dense pine forest and rhododendron groves. River crossings require careful line selection. Loose rock sections demand throttle control and balance. The support crew rides close and mechanical assistance is immediately available. This is not a section to rush — it is a section to savour, because the surroundings are extraordinary at every corner. Snow-dusted peaks emerge above the treeline, and the Marsyangdi becomes a distant thread below. Arriving in Manang at 3,519 m is a significant achievement. The valley here is wide, sheltered, and ringed by Himalayan giants — Annapurna III, Gangapurna, and the Tilicho massif dominate the horizon. It is one of the finest mountain amphitheatres in the world, and you will have arrived on two wheels.',
                overnight: 'Guesthouse / Lodge in Manang',
                hotel: hotelsMap?.['mountain-lodges']?.id,
            },
            {
                title: 'Manang to Besisahar (Off road)',
                highestPeak: '2493',
                distance: '100',
                duration: '6-8',
                difficulty: 'hard',
                accommodation: ['gh'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day9.webp'],
                structuredHighlights: [
                    highlightsMap?.['offroading']?.id,
                    highlightsMap?.['marsyangdi-river-crossings']?.id,
                    highlightsMap?.['besisahar-valley']?.id,
                ].filter(Boolean),
                activity: "Descend from Manang to Besisahar through 100 km of challenging off-road trails, navigating rocky tracks, river crossings and mountain switchbacks as the landscape transforms from alpine terrain to lush valleys.",
                description:
                    'This is the longest and most demanding off-road day of the tour. The descent from Manang back down through the full Marsyangdi valley to Besisahar covers 100 kilometres of largely unmade terrain — boulder fields, river-washed tracks, technical switchbacks, and multiple river crossings. It is the kind of riding that defines what motorcycle adventure truly means. The altitude loss is dramatic — from 3,519 m down to 760 m — meaning the landscape transforms completely over the course of the day. Alpine meadows give way to pine forest, then to subtropical vegetation, and eventually to the warm, lush lowland valley approaching Besisahar. Every hour feels like riding through a different country. The backup vehicle tracks the group throughout, and our mechanic is on standby for any technical requirements. Pace is set by terrain and conditions — not by the clock. Arrive in Besisahar in the late afternoon, tired, muddy, and thoroughly satisfied. Dinner tonight will be one of the most deserved of the entire tour.',
                overnight: 'Hotel / Guesthouse in Besisahar',
                hotel: hotelsMap?.['baranda-restro']?.id,
            },
            {
                title: 'Besisahar to Nuwakot',
                highestPeak: '3770',
                distance: '157',
                duration: '5-6',
                difficulty: 'hard',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day10.webp'],
                structuredHighlights: [
                    highlightsMap?.['nuwakot-fort']?.id,
                    highlightsMap?.['trishuli-river']?.id,
                ].filter(Boolean),
                activity: "Enjoy a scenic ride from Besisahar along the Prithvi Highway, following the Trishuli River through spectacular gorges with views of white-water rapids and lush hillsides.",
                description:
                    'After the intensity of the past two off-road days, today\'s ride offers a welcome return to paved roads — though "relaxed" is relative when the scenery is this good. Departing Besisahar, you reconnect with the Prithvi Highway and follow the Trishuli River eastward through a gorge of great beauty. The river is a popular white-water rafting route and you\'ll likely spot rafts navigating the rapids below as you ride the cliff-side road above.',
                overnight: 'Heritage Hotel / Guesthouse in Nuwakot',
                hotel: hotelsMap?.['famous-farm-nuwakot']?.id,
            },
            {
                title: 'Nuwakot to Kathmandu',
                highestPeak: '4593',
                distance: '60',
                duration: '2-3',
                difficulty: 'easy',
                accommodation: ['hotel'],
                meal: ['breakfast', 'dinner'],
                media: mediaMap['nepal-adventure-day11.webp'],
                structuredHighlights: [
                    highlightsMap?.['trishuli-valley']?.id,
                    highlightsMap?.['farewell-dinner']?.id,
                ].filter(Boolean),
                activity: "Enjoy a scenic final ride from Nuwakot to Kathmandu through terraced hills and traditional market towns, followed by bike handover, free time to explore and a memorable farewell dinner.",
                description:
                    'A short but meaningful final riding day. The road from Nuwakot drops back to the Trishuli River before climbing again into the Kathmandu valley on roads lined with terraced farms and small market towns. At 60 kilometres, this is an easy morning ride — but the mood in the group will be reflective. Nepal has a way of getting under your skin, and the weight of the adventure behind you makes the final kilometres feel significant. Arrive in Kathmandu by late morning. After a bike handover and a fresh change of clothes, the afternoon is free for any last-minute exploration — Pashupatinath Temple, the Boudhanath Stupa, or simply the lanes of Thamel. In the evening, the entire group assembles for a farewell dinner — a proper celebration of 11 nights and over 1,350 kilometres through one of the most extraordinary motorcycle routes in the world.',
                overnight: 'Hotel in Kathmandu',
                hotel: hotelsMap?.['hotel-thrive']?.id,
            },
            {
                title: 'Farewell Tour: Departure from Kathmandu',
                highestPeak: null,
                distance: null,
                duration: null,
                difficulty: null,
                accommodation: [],
                meal: [],
                activity: null,
                description:
                    'After breakfast, our team will transfer you to Tribhuvan International Airport for your onward journey home. You leave Nepal with dusty boots, full memory cards, and a sense of accomplishment that only a true Himalayan motorcycle expedition can deliver. Until the next ride — safe travels',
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
                costPerPerson: 3400,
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
        privateRoomUpgrade: '350',
        bikeUpgrade: null,
        isFeatured: true,
        order: 4,
        startEndCity: 'Kathmandu - Kathmandu',
        minCost: '2000',
        cutOutCost: '2500',
        categories: [
            categoriesMap?.['bike-tour'],
            categoriesMap?.['extreme'],
        ].filter(Boolean),
        meta: {
            description:
                'Hotel, Meal, Fuel & Mechanic included | Kathmandu, Chitwan, Pokhara, Kalopani, Tatopani and Mustang Valley. 100% TRAVELLERS SATISFACTION GUARANTEED!',
            image: mediaMap['nepal-adventure-twitter.webp'],
            title:
                'Nepal Adventure | 12 Day, 1356 km, 452cc BSVI @ $2000',
        },
        relatedPosts: [],
        title: 'Nepal Adventure',
    }
}
