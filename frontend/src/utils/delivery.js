const NOVOROSSIYSK_LAT = 44.7231;
const NOVOROSSIYSK_LNG = 37.7709;

export function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

export function getDeliveryDays(distanceKm) {
  if (distanceKm <= 500) return 2;
  if (distanceKm <= 1000) return 3;
  if (distanceKm <= 1500) return 5;
  if (distanceKm <= 3000) return 7;
  return 10;
}

export function getDeliveryInfo(lat, lng) {
  const distance = calculateDistance(NOVOROSSIYSK_LAT, NOVOROSSIYSK_LNG, lat, lng);
  const days = getDeliveryDays(distance);
  return {
    distanceKm: Math.round(distance),
    days,
  };
}
