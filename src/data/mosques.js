export const mosques = [
  {
    id: "ajic",
    name: "Akram Jomaa Islamic Centre (AJIC)",
    shortName: "Akram Jomaa",
    area: "NE Calgary",
    address: "2624 39 Ave NE, Calgary, AB T1Y 5V7",
    lat: 51.0812, lng: -113.9756,
    phone: "",
    website: "https://akramjomaa.com/",
    googleMapsUrl: "https://maps.google.com/?q=2624+39+Ave+NE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=2624+39+Ave+NE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "1:30 PM", iqamahTime: "1:45 PM" },
      { session: 2, khutbahTime: "2:45 PM", iqamahTime: "3:00 PM" }
    ],
    numberOfSessions: 2,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Largest Islamic centre in Western Canada. Two Jummah sessions held year-round.",
    historicNote: "",
    sourceUrls: ["https://akramjomaa.com/", "https://calgaryprayertimes.com/akram-jomaa-islamic-center-calgary/"],
    dailyPrayerTimesUrl: "https://akramjomaa.com/"
  },
  {
    id: "iisc-ne",
    name: "Islamic Information Society of Calgary — NE Main (Dar AlHijrah)",
    shortName: "IISC NE",
    area: "NE Calgary",
    address: "4128 6 St NE, Calgary, AB T2E 8C8",
    lat: 51.0698, lng: -114.0512,
    phone: "",
    website: "https://www.iisc.ca/",
    googleMapsUrl: "https://maps.google.com/?q=4128+6+St+NE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=4128+6+St+NE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "12:30 PM", iqamahTime: "1:40 PM" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Main IISC branch. IISC operates 3+ locations across Calgary serving diverse Muslim communities.",
    historicNote: "",
    sourceUrls: ["https://www.iisc.ca/iqamah", "https://iqamah.ca/"],
    dailyPrayerTimesUrl: "https://www.iisc.ca/iqamah"
  },
  {
    id: "iisc-downtown",
    name: "IISC — Downtown Calgary Mosque",
    shortName: "IISC Downtown",
    area: "Downtown",
    address: "Unit 200, 1009 7 Ave SW, Calgary, AB T2P 1A8",
    lat: 51.0453, lng: -114.0850,
    phone: "",
    website: "https://www.iisc.ca/",
    googleMapsUrl: "https://maps.google.com/?q=1009+7+Ave+SW+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=1009+7+Ave+SW,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "12:30 PM", iqamahTime: "1:30 PM" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: false, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Serves downtown Calgary workers and residents. Convenient location in the core.",
    historicNote: "",
    sourceUrls: ["https://www.iisc.ca/iqamah"],
    dailyPrayerTimesUrl: "https://www.iisc.ca/iqamah"
  },
  {
    id: "iisc-sw",
    name: "IISC — SW Friday Prayer (QCom / Hamptons College)",
    shortName: "IISC SW",
    area: "SW Calgary",
    address: "5440 1 St SW, Calgary, AB",
    lat: 50.9980, lng: -114.0712,
    phone: "",
    website: "https://www.iisc.ca/newfridayprayerlocation",
    googleMapsUrl: "https://maps.google.com/?q=5440+1+St+SW+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=5440+1+St+SW,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "12:30 PM", iqamahTime: "1:45 PM" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "single-source",
    description: "Friday-only IISC location in SW Calgary. Operated by IISC network.",
    historicNote: "",
    sourceUrls: ["https://www.iisc.ca/newfridayprayerlocation"],
    dailyPrayerTimesUrl: "https://www.iisc.ca/iqamah"
  },
  {
    id: "fairview-se",
    name: "Fairview Mosque SE (IISC)",
    shortName: "Fairview SE",
    area: "SE Calgary",
    address: "230 78 Ave SE, Calgary, AB T2H 1C4",
    lat: 50.9889, lng: -114.0634,
    phone: "",
    website: "https://www.iisc.ca/",
    googleMapsUrl: "https://maps.google.com/?q=230+78+Ave+SE+Calgary+AB+T2H+1C4",
    appleMapsUrl: "https://maps.apple.com/?address=230+78+Ave+SE,Calgary,AB,T2H+1C4",
    jummaSessions: [
      { session: 1, khutbahTime: "1:25 PM", iqamahTime: "1:40 PM" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "single-source",
    description: "IISC-operated location in SE Calgary. Primarily serves school children and parents in the area.",
    historicNote: "",
    sourceUrls: ["https://iqamah.ca/"],
    dailyPrayerTimesUrl: "https://www.iisc.ca/iqamah"
  },
  {
    id: "icsc-legacy",
    name: "Islamic Centre of South Calgary (ICSC) — Legacy Musallah",
    shortName: "ICSC Legacy",
    area: "SE Calgary",
    address: "Legacy SE, Calgary, AB — verify address on icsouthcalgary.com",
    lat: 50.8980, lng: -114.0200,
    phone: "",
    website: "https://icsouthcalgary.com/",
    googleMapsUrl: "https://maps.google.com/?q=Legacy+SE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=Legacy,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "CONTACT_MOSQUE", iqamahTime: "CONTACT_MOSQUE" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: 800, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "unverified",
    description: "Started 2004 as South Musallah Society. New Legacy Musallah now open. Permanent 800-capacity masjid targeted for 2027.",
    historicNote: "",
    sourceUrls: ["https://icsouthcalgary.com/"],
    dailyPrayerTimesUrl: "https://masjidbox.com/prayer-times/islamic-centre-of-south-calgary"
  },
  {
    id: "alsalam-mac",
    name: "Al-Salam Centre (MAC Calgary)",
    shortName: "Al-Salam MAC",
    area: "NW Calgary",
    address: "6415 Ranchview Dr NW, Calgary, AB",
    lat: 51.1089, lng: -114.1734,
    phone: "",
    website: "https://centres.macnet.ca/alsalamcentre/",
    googleMapsUrl: "https://maps.google.com/?q=6415+Ranchview+Dr+NW+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=6415+Ranchview+Dr+NW,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "12:50 PM", iqamahTime: "1:00 PM" },
      { session: 2, khutbahTime: "1:50 PM", iqamahTime: "2:00 PM" }
    ],
    numberOfSessions: 2,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "single-source",
    description: "Operated by Muslim Association of Canada (MAC). Two Jummah sessions every Friday.",
    historicNote: "",
    sourceUrls: ["https://centres.macnet.ca/alsalamcentre/prayer-times/"],
    dailyPrayerTimesUrl: "https://centres.macnet.ca/alsalamcentre/prayer-times/"
  },
  {
    id: "alhedaya-genesis",
    name: "Al-Hedaya Islamic Centre — Genesis Centre Jummah",
    shortName: "Al-Hedaya / Genesis",
    area: "NE Calgary",
    address: "Genesis Centre, 7555 Falconridge Blvd NE, Calgary, AB T3J 0C9",
    lat: 51.1189, lng: -113.9403,
    phone: "",
    website: "https://alhedayacentre.ca/",
    googleMapsUrl: "https://maps.google.com/?q=7555+Falconridge+Blvd+NE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=7555+Falconridge+Blvd+NE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "1:40 PM", iqamahTime: "1:45 PM" },
      { session: 2, khutbahTime: "2:25 PM", iqamahTime: "2:30 PM" },
      { session: 3, khutbahTime: "3:10 PM", iqamahTime: "3:15 PM" }
    ],
    numberOfSessions: 3,
    languages: ["Arabic", "English", "Somali", "Amharic"],
    capacity: 3000, parking: true, sistersPrayer: true, wheelchairAccessible: true,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Jummah held ONLY at Genesis Centre — not the daily-prayer Savanna location. Three sessions every Friday. Times shift seasonally with DST.",
    historicNote: "Important: Daily prayers are at 108 Savanna Ave NE. Friday prayers are exclusively at Genesis Centre.",
    sourceUrls: ["https://alhedayacentre.ca/yearly-timetable/"],
    dailyPrayerTimesUrl: "https://alhedayacentre.ca/yearly-timetable/"
  },
  {
    id: "cicsw",
    name: "Calgary Islamic Centre SW (CICSW)",
    shortName: "CICSW",
    area: "SW Calgary",
    address: "5615 14 Ave SW, Calgary, AB T3H 2E8",
    lat: 51.0412, lng: -114.1645,
    phone: "",
    website: "https://cicsw.ca/",
    googleMapsUrl: "https://maps.google.com/?q=5615+14+Ave+SW+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=5615+14+Ave+SW,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "2:00 PM", iqamahTime: "2:15 PM" },
      { session: 2, khutbahTime: "3:30 PM", iqamahTime: "3:45 PM" }
    ],
    numberOfSessions: 2,
    languages: ["Arabic", "English", "Urdu"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Located at Sarcee Trail and 17 Ave SW. Two Jummah sessions. Winter times typically earlier.",
    historicNote: "",
    sourceUrls: ["https://cicsw.ca/prayer-times/"],
    dailyPrayerTimesUrl: "https://cicsw.ca/prayer-times/"
  },
  {
    id: "amcia-greendome",
    name: "Al-Madinah Calgary Islamic Assembly (AMCIA) — Green Dome Mosque",
    shortName: "AMCIA Green Dome",
    area: "NE Calgary",
    address: "4616 80 Ave NE, Calgary, AB T3J 4B7",
    lat: 51.1234, lng: -113.9512,
    phone: "403-590-8200",
    website: "https://amcia.org/",
    googleMapsUrl: "https://maps.google.com/?q=4616+80+Ave+NE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=4616+80+Ave+NE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "1:55 PM", iqamahTime: "2:00 PM" },
      { session: 2, khutbahTime: "2:40 PM", iqamahTime: "2:45 PM" },
      { session: 3, khutbahTime: "3:25 PM", iqamahTime: "3:30 PM" }
    ],
    numberOfSessions: 3,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Three Jamats every Friday. AMCIA also operates approximately 12 satellite Jummah locations across the Calgary metro area.",
    historicNote: "",
    sourceUrls: ["https://amcia.org/", "https://amcia.org/friday-prayers/"],
    dailyPrayerTimesUrl: "https://amcia.org/"
  },
  {
    id: "ianwc-maryam",
    name: "IANWC — Maryam Masjid",
    shortName: "Maryam Masjid",
    area: "NE Calgary",
    address: "183 Beddington Dr NE, Calgary, AB",
    lat: 51.0956, lng: -114.0234,
    phone: "",
    website: "https://www.ianwc.ca/jumaa-prayer/",
    googleMapsUrl: "https://maps.google.com/?q=183+Beddington+Dr+NE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=183+Beddington+Dr+NE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "1:15 PM", iqamahTime: "1:30 PM" },
      { session: 2, khutbahTime: "2:00 PM", iqamahTime: "2:15 PM" },
      { session: 3, khutbahTime: "2:45 PM", iqamahTime: "3:00 PM" }
    ],
    numberOfSessions: 3,
    languages: ["Arabic", "English"],
    capacity: null, parking: false, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Three khutbah sessions every Friday. Note: limited parking available.",
    historicNote: "",
    sourceUrls: ["https://www.ianwc.ca/jumaa-prayer/"],
    dailyPrayerTimesUrl: "https://www.ianwc.ca/"
  },
  {
    id: "ianwc-nw",
    name: "IANWC — NW Islamic Centre & Youth Centre",
    shortName: "IANWC NW",
    area: "NW Calgary",
    address: "Unit 23, 7750 Ranchview Dr NW, Calgary, AB T3G 1Y9",
    lat: 51.1098, lng: -114.1756,
    phone: "",
    website: "https://www.ianwc.ca/jumaa-prayer/",
    googleMapsUrl: "https://maps.google.com/?q=7750+Ranchview+Dr+NW+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=7750+Ranchview+Dr+NW,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "CONTACT_MOSQUE", iqamahTime: "CONTACT_MOSQUE" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "single-source",
    description: "NW IANWC location. Verify current Jummah schedule directly at ianwc.ca.",
    historicNote: "",
    sourceUrls: ["https://www.ianwc.ca/jumaa-prayer/"],
    dailyPrayerTimesUrl: "https://www.ianwc.ca/"
  },
  {
    id: "alfalah-acic",
    name: "Alfalah Calgary Islamic Centre (ACIC)",
    shortName: "Alfalah ACIC",
    area: "NE Calgary",
    address: "1411 33 St NE, Calgary, AB T2A 5P1",
    lat: 51.0623, lng: -114.0034,
    phone: "",
    website: "https://alfalahcalgary.ca/",
    googleMapsUrl: "https://maps.google.com/?q=1411+33+St+NE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=1411+33+St+NE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "12:55 PM", iqamahTime: "1:00 PM" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Established 2012. Single Jummah session serving the NE Calgary community.",
    historicNote: "",
    sourceUrls: ["https://alfalahcalgary.ca/"],
    dailyPrayerTimesUrl: "https://alfalahcalgary.ca/"
  },
  {
    id: "alansaar-63ave",
    name: "Al-Ansaar Islamic Centre — 63 Ave NE",
    shortName: "Al-Ansaar 63 Ave",
    area: "NE Calgary",
    address: "#120, 3670 63 Ave NE, Calgary, AB",
    lat: 51.1134, lng: -113.9823,
    phone: "",
    website: "https://alansaar.ca/",
    googleMapsUrl: "https://maps.google.com/?q=3670+63+Ave+NE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=3670+63+Ave+NE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "2:05 PM", iqamahTime: "2:35 PM" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English", "Somali"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "One of two Al-Ansaar branches in NE Calgary.",
    historicNote: "",
    sourceUrls: ["https://alansaar.ca/prayer-times/"],
    dailyPrayerTimesUrl: "https://alansaar.ca/prayer-times/"
  },
  {
    id: "alansaar-cornerstone",
    name: "Al-Ansaar Islamic Centre — Cornerstone",
    shortName: "Al-Ansaar Cornerstone",
    area: "NE Calgary",
    address: "#130, 3870 Cornerstone Blvd NE, Calgary, AB",
    lat: 51.1278, lng: -113.9634,
    phone: "",
    website: "https://alansaar.ca/",
    googleMapsUrl: "https://maps.google.com/?q=3870+Cornerstone+Blvd+NE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=3870+Cornerstone+Blvd+NE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "1:45 PM", iqamahTime: "2:15 PM" },
      { session: 2, khutbahTime: "2:30 PM", iqamahTime: "3:00 PM" },
      { session: 3, khutbahTime: "3:15 PM", iqamahTime: "3:45 PM" }
    ],
    numberOfSessions: 3,
    languages: ["Arabic", "English", "Somali"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Three Jummah sessions every Friday. Serves the growing Cornerstone community in NE Calgary.",
    historicNote: "",
    sourceUrls: ["https://alansaar.ca/prayer-times/"],
    dailyPrayerTimesUrl: "https://alansaar.ca/prayer-times/"
  },
  {
    id: "hbic-bilal",
    name: "Hazrat Bilal Islamic Centre (HBIC) — Masjid Bilal",
    shortName: "Hazrat Bilal",
    area: "NE Calgary",
    address: "Unit 216, 20 Saddlestone Dr NE, Calgary, AB T3J 0B4",
    lat: 51.1345, lng: -113.9289,
    phone: "",
    website: "https://hbic.ca/",
    googleMapsUrl: "https://maps.google.com/?q=20+Saddlestone+Dr+NE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=20+Saddlestone+Dr+NE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "1:45 PM", iqamahTime: "2:30 PM" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English", "Urdu"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Established 2014. Purchased their own building in December 2024.",
    historicNote: "",
    sourceUrls: ["https://hbic.ca/"],
    dailyPrayerTimesUrl: "https://hbic.ca/"
  },
  {
    id: "bmicc",
    name: "Baitul Mukarram Islamic Centre Calgary (BMICC)",
    shortName: "BMICC",
    area: "NE Calgary",
    address: "Unit 207, 3770 Westwinds Dr NE, Calgary, AB",
    lat: 51.0912, lng: -113.9923,
    phone: "403-568-8800",
    website: "https://www.bmicc.online/",
    googleMapsUrl: "https://maps.google.com/?q=3770+Westwinds+Dr+NE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=3770+Westwinds+Dr+NE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "CONTACT_MOSQUE", iqamahTime: "CONTACT_MOSQUE" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "Urdu", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "unverified",
    description: "Near McKnight/Westwinds LRT. 5 daily prayers and Jumu'ah. Call 403-568-8800 for current times.",
    historicNote: "",
    sourceUrls: ["https://www.bmicc.online/"],
    dailyPrayerTimesUrl: "https://www.bmicc.online/"
  },
  {
    id: "almakkah",
    name: "Al-Makkah Calgary Islamic Centre",
    shortName: "Al-Makkah",
    area: "NW Calgary",
    address: "15205 Park Lane, Calgary, AB T3P 1A6",
    lat: 51.1534, lng: -114.1234,
    phone: "",
    website: "https://www.facebook.com/almakkahcalgaryislamicsociety/",
    googleMapsUrl: "https://maps.google.com/?q=15205+Park+Lane+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=15205+Park+Lane,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "CONTACT_MOSQUE", iqamahTime: "CONTACT_MOSQUE" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "single-source",
    description: "NW Calgary mosque with school and community centre. Verify current Jummah times.",
    historicNote: "",
    sourceUrls: ["https://amcia.org/friday-prayers/"],
    dailyPrayerTimesUrl: "https://en.masjidway.com/masjid/4473/prayer"
  },
  {
    id: "amcia-woodcreek",
    name: "Woodcreek Community Centre Jummah (AMCIA Satellite)",
    shortName: "Woodcreek Jummah",
    area: "SW Calgary",
    address: "1991 Woodview Dr SW, Calgary, AB T2W 5E5",
    lat: 50.9812, lng: -114.1123,
    phone: "403-590-8200",
    website: "https://amcia.org/friday-prayers/",
    googleMapsUrl: "https://maps.google.com/?q=1991+Woodview+Dr+SW+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=1991+Woodview+Dr+SW,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "CONTACT_MOSQUE", iqamahTime: "CONTACT_MOSQUE" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: null, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "unverified",
    description: "AMCIA satellite Jummah held at Woodcreek Community Centre in SW Calgary. Contact AMCIA at 403-590-8200 for times.",
    historicNote: "",
    sourceUrls: ["https://amcia.org/friday-prayers/"],
    dailyPrayerTimesUrl: null
  },
  {
    id: "amcia-cardel",
    name: "Cardel Rec South Jummah (AMCIA Satellite)",
    shortName: "Cardel Rec Jummah",
    area: "SE Calgary",
    address: "333 Shawville Blvd SE, Calgary, AB T2Y 4H3",
    lat: 50.9234, lng: -114.0823,
    phone: "403-590-8200",
    website: "https://amcia.org/friday-prayers/",
    googleMapsUrl: "https://maps.google.com/?q=333+Shawville+Blvd+SE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=333+Shawville+Blvd+SE,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "CONTACT_MOSQUE", iqamahTime: "CONTACT_MOSQUE" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: null, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "unverified",
    description: "AMCIA Jummah in rented space at Cardel Rec South. Contact AMCIA at 403-590-8200 to confirm times.",
    historicNote: "",
    sourceUrls: ["https://amcia.org/friday-prayers/"],
    dailyPrayerTimesUrl: null
  },
  {
    id: "amcia-mahogany",
    name: "Mahogany Beach Club Jummah (AMCIA Satellite)",
    shortName: "Mahogany Jummah",
    area: "SE Calgary",
    address: "Mahogany, SE Calgary, AB — verify with AMCIA",
    lat: 50.9123, lng: -113.9823,
    phone: "403-590-8200",
    website: "https://amcia.org/friday-prayers/",
    googleMapsUrl: "https://maps.google.com/?q=Mahogany+SE+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=Mahogany,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "CONTACT_MOSQUE", iqamahTime: "CONTACT_MOSQUE" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: null, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "unverified",
    description: "AMCIA satellite Jummah at Mahogany Beach Club in SE Calgary. Contact AMCIA at 403-590-8200.",
    historicNote: "",
    sourceUrls: ["https://amcia.org/friday-prayers/"],
    dailyPrayerTimesUrl: null
  },
  {
    id: "ucalgary-msa",
    name: "University of Calgary — MSA Jummah",
    shortName: "UCalgary MSA",
    area: "NW Calgary",
    address: "MacEwan Hall Multi-Faith Spaces (3rd floor), 2500 University Dr NW, Calgary, AB T2N 1N4",
    lat: 51.0783, lng: -114.1289,
    phone: "",
    website: "https://events.ucalgary.ca/faith-spirituality/",
    googleMapsUrl: "https://maps.google.com/?q=2500+University+Dr+NW+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=2500+University+Dr+NW,Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "CONTACT_MOSQUE", iqamahTime: "CONTACT_MOSQUE" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: false, sistersPrayer: true, wheelchairAccessible: true,
    lastUpdated: "2026-04-27", verified: false, confidence: "single-source",
    description: "Run by UCalgary Faith & Spirituality Centre and MSA during academic term only. Schedule shifts weekly — check website before attending.",
    historicNote: "",
    sourceUrls: ["https://events.ucalgary.ca/faith-spirituality/"],
    dailyPrayerTimesUrl: "https://masjidbox.com/prayer-times/msa-university-of-calgary"
  },
  {
    id: "airdrie-jamia",
    name: "Airdrie Mosque — Jamia Riyadhul Jannah",
    shortName: "Airdrie Mosque",
    area: "Airdrie (near Calgary)",
    address: "121 2 Ave NE, Airdrie, AB T4B 2N2",
    lat: 51.2934, lng: -114.0134,
    phone: "",
    website: "https://calgaryprayertimes.ca/airdrie-mosque-jamia-riyadhul-jannah/",
    googleMapsUrl: "https://maps.google.com/?q=121+2+Ave+NE+Airdrie+AB",
    appleMapsUrl: "https://maps.apple.com/?address=121+2+Ave+NE,Airdrie,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "12:55 PM", iqamahTime: "1:00 PM" }
    ],
    numberOfSessions: 1,
    languages: ["Arabic", "English"],
    capacity: null, parking: true, sistersPrayer: true, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: true, confidence: "verified",
    description: "Located just north of Calgary in Airdrie. Convenient for Muslims living in north Calgary or Airdrie.",
    historicNote: "",
    sourceUrls: ["https://prayersconnect.com/mosques/12458151-airdrie-mosque-jamia-riyadhul-jannah-airdrie-alberta-canada"],
    dailyPrayerTimesUrl: "https://en.masjidway.com/masjid/4122/prayer"
  },
  {
    id: "ghowsia",
    name: "Ghowsia Islamic Centre",
    shortName: "Ghowsia",
    area: "NW Calgary",
    address: "NW Calgary — contact AMCIA for address",
    lat: 51.0800, lng: -114.1500,
    phone: "403-590-8200",
    website: null,
    googleMapsUrl: "https://maps.google.com/?q=NW+Calgary+AB",
    appleMapsUrl: "https://maps.apple.com/?address=NW+Calgary,AB",
    jummaSessions: [
      { session: 1, khutbahTime: "SUSPENDED", iqamahTime: "SUSPENDED" }
    ],
    numberOfSessions: 0,
    languages: [],
    capacity: null, parking: null, sistersPrayer: null, wheelchairAccessible: null,
    lastUpdated: "2026-04-27", verified: false, confidence: "unverified",
    description: "Jummah currently suspended per AMCIA listing. Contact AMCIA at 403-590-8200 for updates.",
    historicNote: "",
    sourceUrls: ["https://amcia.org/friday-prayers/"],
    dailyPrayerTimesUrl: null
  }
];

export const areas = [
  "All Calgary",
  "NE Calgary",
  "NW Calgary",
  "SE Calgary",
  "SW Calgary",
  "Downtown",
  "Airdrie (near Calgary)",
];

export function getNextJummasSorted(mosqueList) {
  const toMins = (t) => {
    const [time, period] = t.split(' ');
    const [h, m] = time.split(':').map(Number);
    return (h % 12 + (period === 'PM' ? 12 : 0)) * 60 + parseInt(m);
  };
  return mosqueList
    .filter((m) =>
      m.jummaSessions[0]?.khutbahTime !== 'CONTACT_MOSQUE' &&
      m.jummaSessions[0]?.khutbahTime !== 'SUSPENDED'
    )
    .flatMap((m) =>
      m.jummaSessions.map((s) => ({ ...s, mosque: m }))
    )
    .sort((a, b) => toMins(a.khutbahTime) - toMins(b.khutbahTime));
}

export default mosques;
