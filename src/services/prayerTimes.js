const BASE_URL = 'https://api.aladhan.com/v1';
const DEFAULT_LAT = 51.0447;
const DEFAULT_LNG = -114.0719;
const METHOD = 2; // ISNA

function formatDate(date) {
  const d = date.getDate().toString().padStart(2, '0');
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const y = date.getFullYear();
  return `${d}-${m}-${y}`;
}

export async function getPrayerTimes(date = new Date(), lat = DEFAULT_LAT, lng = DEFAULT_LNG) {
  const dateStr = formatDate(date);
  const cacheKey = `prayer_${dateStr}_${lat}_${lng}`;

  const cached = sessionStorage.getItem(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }

  const url = `${BASE_URL}/timings/${dateStr}?latitude=${lat}&longitude=${lng}&method=${METHOD}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Aladhan API error: ${res.status}`);

  const json = await res.json();
  const timings = json.data.timings;
  const hijri = json.data.date.hijri;

  const result = {
    Fajr: timings.Fajr,
    Sunrise: timings.Sunrise,
    Dhuhr: timings.Dhuhr,
    Asr: timings.Asr,
    Maghrib: timings.Maghrib,
    Isha: timings.Isha,
    date: dateStr,
    hijriDate: {
      day: hijri.day,
      month: hijri.month.en,
      year: hijri.year,
    },
  };

  sessionStorage.setItem(cacheKey, JSON.stringify(result));
  return result;
}

export async function getWeeklyPrayerTimes(lat = DEFAULT_LAT, lng = DEFAULT_LNG) {
  const results = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const data = await getPrayerTimes(d, lat, lng);
    results.push(data);
  }
  return results;
}

function timeToMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

function nowMinutes() {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

export function getCurrentPrayer(timings) {
  const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const now = nowMinutes();

  let current = 'Isha';
  for (let i = 0; i < prayers.length; i++) {
    const prayerMin = timeToMinutes(timings[prayers[i]]);
    if (now >= prayerMin) {
      current = prayers[i];
    }
  }
  return current;
}

export function getNextPrayer(timings) {
  const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const now = nowMinutes();

  for (let i = 0; i < prayers.length; i++) {
    const prayerMin = timeToMinutes(timings[prayers[i]]);
    if (prayerMin > now) {
      return {
        name: prayers[i],
        time: timings[prayers[i]],
        minutesUntil: prayerMin - now,
      };
    }
  }

  // After Isha — next is Fajr
  const fajrMin = timeToMinutes(timings.Fajr) + 24 * 60;
  return {
    name: 'Fajr',
    time: timings.Fajr,
    minutesUntil: fajrMin - now,
  };
}
