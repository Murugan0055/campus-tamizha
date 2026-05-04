/**
 * Tamil Nadu District Coordinates – approximate (lat, lng) for each district.
 */
const DISTRICT_COORDS = {
  'Chennai': [13.0827, 80.2707],
  'Coimbatore': [11.0168, 76.9558],
  'Madurai': [9.9252, 78.1198],
  'Tiruchirappalli': [10.7905, 78.7047],
  'Trichy': [10.7905, 78.7047],
  'Salem': [11.6643, 78.1460],
  'Tirunelveli': [8.7139, 77.7567],
  'Erode': [11.3410, 77.7172],
  'Vellore': [12.9165, 79.1325],
  'Thoothukudi': [8.7642, 78.1348],
  'Tuticorin': [8.7642, 78.1348],
  'Thanjavur': [10.7870, 79.1378],
  'Dindigul': [10.3624, 77.9695],
  'Tiruppur': [11.1085, 77.3411],
  'Kancheepuram': [12.8342, 79.7036],
  'Kanchipuram': [12.8342, 79.7036],
  'Cuddalore': [11.7480, 79.7714],
  'Villupuram': [11.9401, 79.4861],
  'Nagapattinam': [10.7672, 79.8449],
  'Sivaganga': [10.0000, 78.4900],
  'Sivagangai': [10.0000, 78.4900],
  'Ramanathapuram': [9.3639, 78.8395],
  'Virudhunagar': [9.5851, 77.9624],
  'Theni': [10.0104, 77.4770],
  'Dharmapuri': [12.1357, 78.1602],
  'Krishnagiri': [12.5186, 78.2137],
  'Namakkal': [11.2189, 78.1674],
  'Perambalur': [11.2333, 78.8833],
  'Ariyalur': [11.1400, 79.0786],
  'Karur': [10.9601, 78.0766],
  'Pudukkottai': [10.3833, 78.8001],
  'Sivakasi': [9.4533, 77.7981],
  'Nagercoil': [8.1833, 77.4119],
  'Kanniyakumari': [8.0883, 77.5385],
  'Kanyakumari': [8.0883, 77.5385],
  'Tiruvallur': [13.1439, 79.9086],
  'Chengalpattu': [12.6819, 79.9888],
  'Ranipet': [12.9322, 79.3333],
  'Tiruvannamalai': [12.2253, 79.0747],
  'Kallakurichi': [11.7400, 78.9600],
  'Tirupattur': [12.4967, 78.5700],
  'Tenkasi': [8.9604, 77.3152],
  'Mayiladuthurai': [11.1000, 79.6500],
  'Nilgiris': [11.4102, 76.6950],
  'The Nilgiris': [11.4102, 76.6950],
  'Kalavakkam': [12.7500, 80.2100],
  'Kumbakonam': [10.9617, 79.3881],
  'Hosur': [12.7409, 77.8253],
};

export function getDistrictCoords(district) {
  if (!district) return [11.1271, 78.6569];
  return DISTRICT_COORDS[district] || [11.1271, 78.6569];
}

export const TN_CENTER = [11.1271, 78.6569];
export const TN_DEFAULT_ZOOM = 7;
export default DISTRICT_COORDS;
