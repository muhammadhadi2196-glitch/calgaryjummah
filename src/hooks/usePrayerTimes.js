import { useState, useEffect, useCallback, useRef } from 'react';
import { getPrayerTimes, getCurrentPrayer, getNextPrayer } from '../services/prayerTimes';

const DEFAULT_LAT = 51.0447;
const DEFAULT_LNG = -114.0719;

export default function usePrayerTimes(lat = DEFAULT_LAT, lng = DEFAULT_LNG) {
  const [timings, setTimings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hijriDate, setHijriDate] = useState(null);
  const [currentPrayer, setCurrentPrayer] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);
  const timingsRef = useRef(null);

  const fetchTimes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPrayerTimes(new Date(), lat, lng);
      timingsRef.current = data;
      setTimings(data);
      setHijriDate(data.hijriDate);
      setCurrentPrayer(getCurrentPrayer(data));
      setNextPrayer(getNextPrayer(data));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [lat, lng]);

  useEffect(() => {
    fetchTimes();

    const minuteInterval = setInterval(() => {
      if (timingsRef.current) {
        setCurrentPrayer(getCurrentPrayer(timingsRef.current));
        setNextPrayer(getNextPrayer(timingsRef.current));
      }
    }, 60000);

    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const msUntilMidnight = midnight - now;
    const midnightTimeout = setTimeout(() => fetchTimes(), msUntilMidnight);

    return () => {
      clearInterval(minuteInterval);
      clearTimeout(midnightTimeout);
    };
  }, [fetchTimes]); // timings intentionally excluded — was causing infinite re-fetch loop

  return { timings, loading, error, hijriDate, currentPrayer, nextPrayer };
}
