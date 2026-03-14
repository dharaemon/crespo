// Centralized image asset mapping
// Primary source: /assets/{number}.png
// Fallback: mochausercontent or unsplash URLs

export const imageAssets = {
  // Hero and featured images
  1: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/2.png.jpg', // Main hero - estate landscaping
  2: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_1843.png', // Before/after - before
  3: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_1950.png', // Before/after - after
  
  // Service images
  4: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/3.png.jpg', // Landscape design
  5: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80', // Irrigation
  6: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=80', // Lawn care
  7: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80', // Flower gardens
  8: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/25.png.jpg', // Tree care
  9: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/26.png.jpg', // Fall cleanup
  10: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80', // Property care
  
  // Tree care page
  11: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80', // Tree pruning
  12: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/image.png_3757.png', // Why tree care matters
  13: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/image.png_1363.png', // Tree care before
  14: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/image.png_8171.png', // Tree care after
  
  // Fall cleanup page
  15: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/27.png.jpg', // Fall hero
  16: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/image.png_3126.png', // Fall services side
  17: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/28.png.jpg', // Well-maintained autumn
  18: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/29.png.jpg', // Fall before
  19: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/30.png.jpg', // Fall after
  
  // Gallery images
  20: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/1.png-(1).jpg',
  21: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/2.png-(1).jpg',
  22: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/3.png-(1).jpg',
  23: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/4.png-(1).jpg',
  24: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/5.png-(1).jpg',
  25: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_1806.png',
  26: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_2742.png',
  27: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_8190.png',
  28: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_8647.png',
  29: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_8067.png',
  30: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_7790.png',
  31: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_5157.png',
  32: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_3827.png',
  33: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_0407.png',
  34: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_7187.png',
  35: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/6.png-(1).jpg',
  36: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/7.png.jpg',
  37: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/8.png.jpg',
  38: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/9.png.jpg',
  39: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/10.png-(1).jpg',
  40: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/11.png-(1).jpg',
  41: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/12.png-(1).jpg',
  42: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/13.png-(1).jpg',
  43: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/14.png-(1).jpg',
  44: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/15.png.jpg',
  45: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/16.png.jpg',
  46: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/17.png.jpg',
  47: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/18.png.JPG',
  48: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/19.png.jpg',
  49: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/20.png-(1).jpg',
  50: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/21.png.jpg',
  51: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/22.png.jpg',
  52: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/23.png.jpg',
  53: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/24.png.jpg',
  54: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/25.png.JPG',
  
  // Service page large images
  55: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1200&q=80',
  56: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
  57: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=80',
  58: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80',
  59: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1200&q=80',
  60: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80',
  
  // Gallery hero
  61: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2000&q=80',
  
  // Tree care hero
  62: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/nbl-Erinnerungsbaum.jpeg',
  
  // Services page hero
  63: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2000&q=80',
  
  // Locations page images (64-75)
  64: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80', // East Hampton card
  65: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80', // Southampton card
  66: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80', // Bridgehampton card
  67: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=800&q=80', // Sag Harbor card
  68: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80', // Montauk card
  69: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80', // Wainscott card
  70: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80', // Springs card
  71: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80', // Hampton Bays card
  72: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80', // Water Mill card
  73: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80', // Amagansett card
  74: 'https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?auto=format&fit=crop&w=800&q=80', // North Sea card
  75: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=80', // Locations hero
  
  // Location page heroes (76-86)
  76: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=2000&q=80', // East Hampton hero
  77: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=2000&q=80', // Southampton hero
  78: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=2000&q=80', // Bridgehampton hero
  79: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=2000&q=80', // Sag Harbor hero
  80: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80', // Montauk hero
  81: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=80', // Wainscott hero
  82: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=2000&q=80', // Springs hero
  83: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2000&q=80', // Hampton Bays hero
  84: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=80', // Water Mill hero
  85: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=2000&q=80', // Amagansett hero
  86: 'https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?auto=format&fit=crop&w=2000&q=80', // North Sea hero
  
  // Blog page (87-89)
  87: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=2000&q=80', // Blog hero
  88: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80', // Coastal plants card
  89: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=800&q=80', // Spring landscaping card
  
  // About page (90-94)
  90: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=2000&q=80', // About hero
  91: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80', // Team image
  92: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=800&q=80', // Process image 1
  93: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80', // Process image 2
  94: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80', // Values image
  
  // Contact page (95)
  95: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=2000&q=80', // Contact hero
  
  // CoastalPlants blog post (96-101)
  96: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=2000&q=80', // Coastal plants hero
  97: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80', // Hydrangeas
  98: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80', // Beach roses
  99: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80', // Ornamental grasses
  100: 'https://images.unsplash.com/photo-1597868165956-03a6827955b1?auto=format&fit=crop&w=800&q=80', // Native plantings
  101: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80', // Coastal landscape
  
  // SpringLandscaping blog post (102-107)
  102: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=2000&q=80', // Spring landscaping hero
  103: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80', // Spring flowers
  104: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=80', // Lawn care spring
  105: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80', // Tree pruning
  106: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80', // Irrigation prep
  107: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80', // Spring garden
  
  // Service page hero images (108-113)
  108: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/4.png.jpg', // Landscape design hero
  109: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=2000&q=80', // Irrigation hero
  110: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=2000&q=80', // Lawn care hero
  111: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=2000&q=80', // Flower gardens hero
  112: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2000&q=80', // Property care hero
  
  // Additional service page content images (113-120)
  113: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80', // Flower garden content
  114: 'https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=800&q=80', // Flower garden content 2
  115: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80', // Irrigation content
  116: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_6381.png', // Irrigation installation
  117: 'https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_8042.png', // Drip irrigation
  118: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/5.png.jpg', // Landscape design planning
  119: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80', // Estate landscape
  120: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80', // Coastal garden
  
  // Lawn care and property care content (121-124)
  121: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/6.png.jpg', // Lawn maintenance
  122: 'https://images.unsplash.com/photo-1560418205-28625c2c6f82?auto=format&fit=crop&w=800&q=80', // Lawn care equipment
  123: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80', // Property maintenance
  124: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80', // Estate grounds
  
  // LocationTemplate lawn care service image (125)
  125: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=80', // Lawn care service card
} as const;

export function getImageAsset(assetNumber: number): { primary: string; fallback: string } {
  const fallback = imageAssets[assetNumber as keyof typeof imageAssets] || '';
  // Logo (asset 0) uses PNG, Tree care hero (asset 62) uses TREECARE.JPG, all others use numbered JPG
  let filename: string;
  if (assetNumber === 0) {
    filename = '0.png';
  } else if (assetNumber === 62) {
    filename = 'TREECARE.JPG';
  } else {
    filename = `${assetNumber}.jpg`;
  }
  return {
    primary: `/assets/${filename}`,
    fallback
  };
}
