// Import all product images from the images folder
import G1000Boxer from '../images/G1000Boxer.png';
import CakarBaja from '../images/Cakar Baja.png';
import Combine from '../images/Combine.png';
import RiceTPR from '../images/RiceTPR.jpeg';
import Tasco from '../images/Tasco.jpg';
import PompaAir from '../images/Pompa Air.jpg';
import PenggilingPadi from '../images/Penggiling Padi.jpg';
import Roda4 from '../images/Roda4.png';
import ElectricSprayer from '../images/Electric Sprayer.jpg';
import PowerThresher from '../images/Power Thresher.png';
import KunciInggris from '../images/Kunci inggris.jpg';
import KunciRing from '../images/Kunci ring.jpg';
import KotakBaut from '../images/Kotak baut.jpg';
import Socket24pcs from '../images/Socket24pcs.jpg';
import DiscPlough from '../images/disc_plough.png';
import MesinDieselKubota from '../images/mesin_diesel_kubota.png';
import PencacahRumput from '../images/pencacah_rumput.png';
import PompaSubmersible from '../images/pompa_submersible.png';
import RotaryTiller from '../images/rotary_tiller.png';
import SprayerManual from '../images/sprayer_manual.png';

// Import bolt/fastener images
import BautHexKecil from '../images/baut_hex_kecil.png';
import BautSelfTapping from '../images/baut_self_tapping.png';
import BautUBolt from '../images/baut_u_bolt.png';
import BautEyeWing from '../images/baut_eye_wing.png';
import BautAnchor from '../images/baut_anchor.png';

// Map product IDs to their local images
const productImageMap = {
  1: G1000Boxer,
  2: CakarBaja,
  3: Combine,
  4: RiceTPR,
  5: Tasco,
  6: PompaAir,
  7: PenggilingPadi,
  8: Roda4,
  9: PowerThresher,
  10: ElectricSprayer,
  11: PencacahRumput,
  12: SprayerManual,
  13: MesinDieselKubota,
  14: PompaSubmersible,
  15: DiscPlough,
  16: RotaryTiller,
  17: MesinDieselKubota,
  18: PencacahRumput,
  19: PompaSubmersible,
  20: SprayerManual,
  21: ElectricSprayer,
  22: PowerThresher,
  23: KunciInggris,
  24: KunciRing,
  25: KotakBaut,
  26: Socket24pcs,
  27: PompaAir,
  28: PenggilingPadi,
  29: Roda4,
  30: Combine,
  31: RotaryTiller,
  32: ElectricSprayer,
  33: PencacahRumput,
  34: PompaSubmersible,
  35: G1000Boxer,
  36: PenggilingPadi,
  37: CakarBaja,
  38: Tasco,
  39: PompaSubmersible,
  40: PenggilingPadi,
  41: RiceTPR,
  42: MesinDieselKubota,
  43: Socket24pcs,
  44: PowerThresher,
  45: SprayerManual,
  46: DiscPlough,
  47: CakarBaja,
  48: Combine,
  49: MesinDieselKubota,
  50: PowerThresher,
  // Baut & Mur products
  51: BautHexKecil,
  52: BautHexKecil,
  53: BautSelfTapping,
  54: BautHexKecil,
  55: BautUBolt,
  56: BautEyeWing,
  57: BautAnchor,
  58: KotakBaut,
  59: KotakBaut,
  60: BautHexKecil,
};

// Extra images that can be used for new products
export const extraImages = {
  DiscPlough,
  RotaryTiller,
  KunciInggris,
  KunciRing,
  KotakBaut,
  Socket24pcs,
  BautHexKecil,
  BautSelfTapping,
  BautUBolt,
  BautEyeWing,
  BautAnchor,
};

// Get the local image for a product by ID or fallback filename
export const getProductImage = (product) => {
  // First try by product ID
  if (productImageMap[product.id]) {
    return productImageMap[product.id];
  }
  
  // Then try matching by fallbackImage filename
  const allImages = {
    'G1000Boxer.png': G1000Boxer,
    'Cakar Baja.png': CakarBaja,
    'Combine.png': Combine,
    'RiceTPR.jpeg': RiceTPR,
    'Tasco.jpg': Tasco,
    'Pompa Air.jpg': PompaAir,
    'Pompa.png': PompaAir,
    'Penggiling Padi.jpg': PenggilingPadi,
    'Miller.png': PenggilingPadi,
    'Roda4.png': Roda4,
    'MF390.png': Roda4,
    'Electric Sprayer.jpg': ElectricSprayer,
    'Power Thresher.png': PowerThresher,
    'SK90.png': PowerThresher,
    'Dryer.png': ElectricSprayer,
    'Kompos.png': PencacahRumput,
    'Sprayer.png': SprayerManual,
    'Kubota.png': MesinDieselKubota,
    'Genset.png': PompaSubmersible,
    'Kunci inggris.jpg': KunciInggris,
    'Kunci ring.jpg': KunciRing,
    'Kotak baut.jpg': KotakBaut,
    'Socket24pcs.jpg': Socket24pcs,
    'disc_plough.png': DiscPlough,
    'mesin_diesel_kubota.png': MesinDieselKubota,
    'pencacah_rumput.png': PencacahRumput,
    'pompa_submersible.png': PompaSubmersible,
    'rotary_tiller.png': RotaryTiller,
    'sprayer_manual.png': SprayerManual,
    // Bolt images
    'baut_hex_kecil.png': BautHexKecil,
    'baut_self_tapping.png': BautSelfTapping,
    'baut_u_bolt.png': BautUBolt,
    'baut_eye_wing.png': BautEyeWing,
    'baut_anchor.png': BautAnchor,
  };

  if (product.fallbackImage && allImages[product.fallbackImage]) {
    return allImages[product.fallbackImage];
  }

  // Return a default placeholder
  return null;
};

export default productImageMap;
