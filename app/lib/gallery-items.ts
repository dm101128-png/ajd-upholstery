export const galleryCategories = ["Custom Seats", "Classic Cars", "Boats", "Big Trucks", "Dugout Pits"] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryPhoto {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
}

export interface GalleryVideo {
  src: string;
  poster: string;
  title: string;
}

export interface GalleryItem extends GalleryPhoto {
  category: GalleryCategory | null;
  // A project card uses its own cover and opens these detail photos in order.
  photos?: GalleryPhoto[];
  video?: GalleryVideo;
  videos?: GalleryVideo[];
}

export const galleryItems: GalleryItem[] = [
  {
    src: "/our-work/bronco/cover.jpg", alt: "Bronze Ford Bronco at sunset", title: "Bronco", category: "Big Trucks", width: 1280, height: 960,
    photos: [
      { src: "/our-work/bronco/seats.jpg", alt: "Custom tan and black Bronco bucket seats with embroidered headrests and matching rear bench", title: "Custom Bronco seats", width: 1280, height: 960 },
      { src: "/our-work/bronco/embroidery.jpg", alt: "Close-up of the embroidered Bronco logo on a tan seat back", title: "Bronco embroidery detail", width: 1280, height: 960 },
      { src: "/our-work/bronco/complete-seat-set.jpg", alt: "Matching tan and black Bronco front bucket seats and rear bench", title: "Complete Bronco seat set", width: 1280, height: 960 },
    ],
  },
  { src: "/our-work/green-squarebody/full-interior.jpg", alt: "Green classic truck with a fully customized brown leather interior", title: "Custom square-body interior", category: "Big Trucks", width: 1280, height: 960 },
  { src: "/our-work/green-squarebody/driver-cabin.jpg", alt: "Driver-side view of a green classic truck with brown leather seats, dashboard, console, and door panels", title: "Complete leather cabin", category: "Big Trucks", width: 1280, height: 960 },
  { src: "/our-work/green-squarebody/diamond-stitched-seats.jpg", alt: "Close view of custom brown leather bucket seats with diamond stitching", title: "Diamond-stitched bucket seats", category: "Big Trucks", width: 1280, height: 960 },
  { src: "/our-work/green-squarebody/door-panel-passenger.jpg", alt: "Custom brown leather passenger door panel with diamond stitching and integrated speaker grille", title: "Hand-finished door panel", category: "Big Trucks", width: 1280, height: 960 },
  { src: "/our-work/green-squarebody/door-panel-wide.jpg", alt: "Wide view of a custom brown leather door panel, seat, dashboard, and matching carpet", title: "Matching leather door trim", category: "Big Trucks", width: 1280, height: 960 },
  { src: "/our-work/green-squarebody/center-console.jpg", alt: "Custom brown leather center console and dashboard trim in a green classic truck", title: "Wrapped center console", category: "Big Trucks", width: 1280, height: 960 },
  { src: "/our-work/green-squarebody/passenger-cabin.jpg", alt: "Passenger-side view of a complete brown leather interior in a green classic truck", title: "Coordinated cabin details", category: "Big Trucks", width: 1280, height: 960 },
  { src: "/work-interior.png", alt: "Custom two-tone leather bucket seats and dash trim", title: "Custom truck interior", category: "Big Trucks", width: 1448, height: 1086 },
  { src: "/work-door-panel.png", alt: "Custom stitched leather door panel", title: "Custom truck door panel", category: "Big Trucks", width: 1448, height: 1086 },
  { src: "/shop-fabric-wall.png", alt: "Wall of leather and vinyl rolls in the AJD Upholstery shop", title: "Material selection", category: null, width: 1448, height: 1086 },
  { src: "/shop-bench-work.png", alt: "AJD Upholstery hand-stitching a seat in the shop", title: "In the shop", category: null, width: 1086, height: 1448 },
  { src: "/shop-supply-cabinet.png", alt: "Dyes, adhesives, and finishing supplies in the AJD Upholstery shop", title: "Shop supplies", category: null, width: 1086, height: 1448 },
];

const addedGalleryProjects: GalleryItem[] = [
  {
    "src": "/our-work/classic-cars/rolls-royce/cover.jpg",
    "title": "Classic Rolls-Royce",
    "alt": "Front view of a white classic Rolls-Royce at sunset with embroidered cream seats visible through the windshield",
    "width": 1024,
    "height": 1280,
    "category": "Classic Cars",
    "photos": [
      {
        "src": "/our-work/classic-cars/rolls-royce/driver-cabin.jpg",
        "title": "Driver-side interior",
        "alt": "Open driver door of a classic Rolls-Royce with white seat upholstery, tan trim, and wood accents",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/embroidered-front-seats.jpg",
        "title": "Embroidered front seats",
        "alt": "White Rolls-Royce front seats with embroidered RR emblems and diamond-stitched upper panels",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/seat-stitching.jpg",
        "title": "Seat stitching detail",
        "alt": "Close view of white Rolls-Royce seat backs with diamond stitching and embroidered emblems",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/front-and-rear-seating.jpg",
        "title": "Coordinated front and rear seating",
        "alt": "White front seat upholstery and matching rear bench inside the Rolls-Royce",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/front-seat-profile.jpg",
        "title": "Front seat profile",
        "alt": "Side view of the white Rolls-Royce front seats beside the steering wheel",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/front-seat-wide.jpg",
        "title": "Front seat upholstery",
        "alt": "Wide view of white Rolls-Royce front seat cushions, pleated panels, and diamond-stitched seat backs",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/dashboard-and-console.jpg",
        "title": "Dashboard and center console",
        "alt": "Tan dashboard trim, wood accents, and a matching center console in the Rolls-Royce",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/steering-wheel-and-dash.jpg",
        "title": "Steering wheel and dash",
        "alt": "Rolls-Royce steering wheel and dashboard beside the white front passenger seat and door trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/driver-seat-and-console.jpg",
        "title": "Driver seat and console",
        "alt": "White driver seat cushion beside the Rolls-Royce steering wheel and tan-trimmed center console",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/headliner-and-roof-trim.jpg",
        "title": "Headliner and roof trim",
        "alt": "Light headliner and tan roof trim above the classic Rolls-Royce dashboard",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/footwell-and-lower-dash.jpg",
        "title": "Footwell and lower dash",
        "alt": "Brown carpet and tan lower dashboard trim in the Rolls-Royce driver footwell",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/rear-door-and-cabin.jpg",
        "title": "Rear door and cabin",
        "alt": "Open rear Rolls-Royce door with white and tan upholstery and wood trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/rear-cabin.jpg",
        "title": "Rear cabin details",
        "alt": "White front seat backs and matching rear door upholstery in the Rolls-Royce cabin",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/rear-bench.jpg",
        "title": "Diamond-stitched rear bench",
        "alt": "White Rolls-Royce rear bench with diamond-stitched upper panels and pleated cushions",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/rear-seat-and-trim.jpg",
        "title": "Rear seat and trim",
        "alt": "Rear passenger view of white Rolls-Royce seating and coordinated white and tan door trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/rear-door-profile.jpg",
        "title": "Rear door upholstery",
        "alt": "Profile of an open Rolls-Royce rear door with white upholstery, tan armrest, and wood accents",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/rear-cabin-wide.jpg",
        "title": "Rear cabin overview",
        "alt": "Wide view through the open rear door of the Rolls-Royce showing the white seats and door panel",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/front-exterior.jpg",
        "title": "Classic Rolls-Royce exterior",
        "alt": "Front view of a silver classic Rolls-Royce with its doors open outside the upholstery shop",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/classic-cars/rolls-royce/front-grille.jpg",
        "title": "Rolls-Royce grille",
        "alt": "Low front view of the classic Rolls-Royce grille, headlights, and open doors",
        "width": 1800,
        "height": 1350
      }
    ]
  },
  {
    "src": "/our-work/boats/gray-black-boat/cover.jpg",
    "title": "Gray & Black Boat Upholstery",
    "alt": "White boat with gray and black seating on the water at a marina",
    "width": 1024,
    "height": 1280,
    "category": "Boats",
    "photos": [
      {
        "src": "/our-work/boats/gray-black-boat/side-panel-upholstery.jpg",
        "title": "New side panel upholstery",
        "alt": "Gray and black upholstered side panels fitted inside a white boat during restoration",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/boats/gray-black-boat/cockpit-trim.jpg",
        "title": "Cockpit trim installation",
        "alt": "New gray and black boat cockpit trim fitted around the helm during upholstery work",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/boats/gray-black-boat/bow-trim.jpg",
        "title": "Bow trim installation",
        "alt": "Black and gray upholstered bow trim installed around the boat seating area with cushions removed",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/boats/gray-black-boat/stripped-cockpit.jpg",
        "title": "Cockpit preparation",
        "alt": "Boat cockpit with seating and upholstery removed in preparation for interior work",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/boats/gray-black-boat/bow-preparation.jpg",
        "title": "Bow preparation",
        "alt": "White boat bow seating area with cushions and side upholstery removed",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/boats/gray-black-boat/stern-work-in-progress.jpg",
        "title": "Stern work in progress",
        "alt": "Upholstery work in progress around the exposed stern seating area of a white boat",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/boats/gray-black-boat/removed-upholstery.jpg",
        "title": "Removed panels and cushions",
        "alt": "Boat upholstery panels and cushions removed and arranged on the workshop floor",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/boats/gray-black-boat/new-cushion-cover.jpg",
        "title": "New cushion cover",
        "alt": "New gray and black boat cushion cover on an upholstery workbench",
        "width": 1350,
        "height": 1800
      },
      {
        "src": "/our-work/boats/gray-black-boat/covers-at-sewing-station.jpg",
        "title": "Covers at the sewing station",
        "alt": "Gray and black boat upholstery covers on a workbench beside an industrial sewing machine",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/boats/gray-black-boat/coordinated-cover-set.jpg",
        "title": "Coordinated cover set",
        "alt": "Coordinated gray and black boat upholstery pieces arranged in the workshop",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/boats/gray-black-boat/panels-ready-for-fitting.jpg",
        "title": "Panels ready for fitting",
        "alt": "New boat upholstery covers and a long black side panel arranged on the workshop floor",
        "width": 1350,
        "height": 1800
      }
    ]
  }
];

const addedTruckProjects: GalleryItem[] = [
  {
    "src": "/our-work/big-trucks/custom-black-interior/front-and-rear-upholstery.jpg",
    "title": "Custom Black Truck Interior",
    "alt": "Black truck seats with chevron-pattern stitching and a matching upholstered center console",
    "width": 1800,
    "height": 1350,
    "category": "Big Trucks",
    "photos": [
      {
        "src": "/our-work/big-trucks/custom-black-interior/front-and-rear-upholstery.jpg",
        "title": "Coordinated front and rear upholstery",
        "alt": "Black truck seats with chevron-pattern stitching and a matching upholstered center console",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/passenger-cabin.jpg",
        "title": "Passenger cabin overview",
        "alt": "Open passenger door revealing black custom truck seating, dashboard, and center console",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/driver-cabin.jpg",
        "title": "Driver cabin overview",
        "alt": "Open driver door of a truck with black custom upholstery and coordinated door trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/rear-bench-overview.jpg",
        "title": "Rear bench upholstery",
        "alt": "Black truck rear bench with chevron stitching, matching headrests, and contrast seams",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/rear-cushion-profile.jpg",
        "title": "Rear cushion profile",
        "alt": "Side view of the black truck rear bench with patterned seat cushions",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/rear-seat-stitching.jpg",
        "title": "Rear seat stitching",
        "alt": "Close view of chevron-pattern stitching across black truck rear seats",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/rear-cabin-wide.jpg",
        "title": "Rear cabin overview",
        "alt": "Rear truck cabin with black seat backs, patterned bench upholstery, and matching headrests",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/front-seat-profile.jpg",
        "title": "Front seat profile",
        "alt": "Black truck front seats with chevron upholstery panels beside the center console",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/passenger-seat-detail.jpg",
        "title": "Passenger seat detail",
        "alt": "Black front passenger seat with chevron stitching and contrasting perimeter seams",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/front-cabin-wide.jpg",
        "title": "Front cabin details",
        "alt": "Wide view of the black upholstered truck seats, center console, and dashboard",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/rear-door-in-sunlight.jpg",
        "title": "Rear door trim in sunlight",
        "alt": "Black rear truck door panel and upholstered armrest viewed in sunlight",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/rear-door-panel.jpg",
        "title": "Rear door panel",
        "alt": "Black rear truck door panel with an upholstered armrest and lower storage pocket",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/door-insert-and-armrest.jpg",
        "title": "Door insert and armrest",
        "alt": "Black truck door insert with a stitched armrest and textured trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/door-handle-trim.jpg",
        "title": "Door handle trim",
        "alt": "Close view of the truck door handle, dark upholstered insert, and patterned switch trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/driver-door-controls.jpg",
        "title": "Driver door upholstery",
        "alt": "Driver door panel with a dark fabric insert, stitched armrest, and window controls",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/open-rear-door.jpg",
        "title": "Open rear door",
        "alt": "Full view of a black truck rear door panel with its armrest and red reflector",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/passenger-door-panel.jpg",
        "title": "Passenger door panel",
        "alt": "Black passenger door with a dark upholstered insert, stitched armrest, and storage pocket",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/console-and-seat.jpg",
        "title": "Console and seat coordination",
        "alt": "Truck center console and dashboard controls alongside a chevron-stitched black seat",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/center-console.jpg",
        "title": "Upholstered center console",
        "alt": "Black upholstered center console with contrast stitching between the truck front seats",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/dashboard-stitching.jpg",
        "title": "Dashboard stitching detail",
        "alt": "Contrast stitching along the black truck dashboard above the driver air vent",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/steering-wheel-and-dash.jpg",
        "title": "Steering wheel and dash",
        "alt": "Stitched black steering wheel and dashboard trim inside the truck",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/driver-dashboard.jpg",
        "title": "Driver dashboard trim",
        "alt": "Driver-side dashboard and steering wheel with coordinated black surfaces and stitching",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/passenger-dashboard.jpg",
        "title": "Passenger dashboard trim",
        "alt": "Passenger-side view across the truck dashboard, center stack, and console",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/dashboard-overview.jpg",
        "title": "Dashboard overview",
        "alt": "Wide view of the black truck dashboard and center controls",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/rear-headliner.jpg",
        "title": "Rear headliner and seating",
        "alt": "Dark truck headliner above the black rear bench and rear window",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/front-headliner.jpg",
        "title": "Front headliner finish",
        "alt": "Dark textured headliner above the truck front seats",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/roof-trim.jpg",
        "title": "Roof trim and cabin",
        "alt": "View upward through the truck cabin showing the dark headliner and overhead trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/rear-roof-detail.jpg",
        "title": "Rear roof detail",
        "alt": "Dark headliner and roof trim above the truck rear window and headrests",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/rear-console-switch.jpg",
        "title": "Rear console detail",
        "alt": "Close view of a small illuminated switch set into the black rear console panel",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/rear-console-panel.jpg",
        "title": "Rear console panel",
        "alt": "Black rear center console panel between the truck front seat backs",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/custom-black-interior/console-switch-detail.jpg",
        "title": "Console switch close-up",
        "alt": "Close-up of an illuminated switch in the textured black truck console panel",
        "width": 1800,
        "height": 1350
      }
    ]
  },
  {
    "src": "/our-work/big-trucks/ram-custom-interior/cover.jpg",
    "title": "RAM Custom Interior",
    "alt": "Silver RAM pickup parked outdoors at sunset",
    "width": 1024,
    "height": 1280,
    "category": "Big Trucks",
    "photos": [
      {
        "src": "/our-work/big-trucks/ram-custom-interior/driver-cabin.jpg",
        "title": "Custom RAM driver cabin",
        "alt": "RAM truck interior with orange and black upholstery, custom steering wheel trim, and coordinated dashboard",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/passenger-cabin.jpg",
        "title": "Passenger cabin overview",
        "alt": "Orange and black RAM passenger seat beside matching door, dashboard, and carpet details",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/passenger-seat-and-dash.jpg",
        "title": "Passenger seat and dashboard",
        "alt": "RAM passenger cabin with a quilted orange seat insert and orange dashboard panel",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/driver-seat-profile.jpg",
        "title": "Driver seat profile",
        "alt": "Side view of the orange and black RAM driver seat with coordinated lower trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/driver-seat-and-wheel.jpg",
        "title": "Driver seat and steering wheel",
        "alt": "Quilted orange RAM driver seat beside the wrapped steering wheel and matching dash trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/front-cabin-wide.jpg",
        "title": "Front cabin overview",
        "alt": "Wide view of the custom RAM interior with orange seat inserts and black seat bolsters",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/driver-seat-base.jpg",
        "title": "Driver seat base and footwell",
        "alt": "Orange upholstered driver seat base and brown carpet in the RAM footwell",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/passenger-footwell.jpg",
        "title": "Passenger footwell details",
        "alt": "RAM-branded floor mat beside an orange-trimmed passenger seat base",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/passenger-door-panel.jpg",
        "title": "Passenger door panel",
        "alt": "RAM passenger door panel with quilted orange upholstery, matching armrest, and lower trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/passenger-door-detail.jpg",
        "title": "Passenger door upholstery detail",
        "alt": "Close view of quilted orange upholstery and coordinated trim on the RAM passenger door",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/driver-door-panel.jpg",
        "title": "Driver door panel",
        "alt": "Open RAM driver door with quilted orange upholstery and contrasting black trim",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/open-driver-door.jpg",
        "title": "Driver door and cabin",
        "alt": "Exterior view through the open RAM driver door showing coordinated orange and black upholstery",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/ram-dashboard.jpg",
        "title": "Custom RAM dashboard",
        "alt": "Orange dashboard trim with raised RAM lettering beside the truck center console",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/center-stack.jpg",
        "title": "Center stack in sunlight",
        "alt": "RAM center stack with orange trim and a touchscreen viewed in direct sunlight",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/dashboard-in-sunlight.jpg",
        "title": "Dashboard finish in sunlight",
        "alt": "Orange RAM dashboard panel and center stack illuminated by sunlight",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/headliner-and-seats.jpg",
        "title": "Headliner and seat coordination",
        "alt": "Orange RAM headliner above matching orange and black front seat upholstery",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/headliner-and-driver-seat.jpg",
        "title": "Headliner and driver seat",
        "alt": "Low view of the orange RAM headliner, steering wheel, and coordinated driver seat",
        "width": 1800,
        "height": 1350
      },
      {
        "src": "/our-work/big-trucks/ram-custom-interior/truck-exterior.jpg",
        "title": "RAM pickup exterior",
        "alt": "Silver RAM pickup parked outside the upholstery shop",
        "width": 1800,
        "height": 1350
      }
    ]
  }
];

// Keep original photo records intact; group related photos into project buttons.
export const galleryProjects: GalleryItem[] = [
{
  "src": "/our-work/boats/red-white-black-boat/full-interior.jpg",
  "title": "Red, White & Black Boat Upholstery",
  video: { src: "/our-work/boats/red-white-black-boat/walkthrough.mp4", poster: "/our-work/boats/red-white-black-boat/full-interior.jpg", title: "Boat interior walkthrough" },
  "alt": "White, black, and red boat upholstery with diamond-stitched rear console and red carpet",
  "width": 963,
  "height": 1280,
  "category": "Boats",
  "photos": [
    {
      "src": "/our-work/boats/red-white-black-boat/captain-seat.jpg",
      "title": "Diamond-stitched captain’s seat",
      "alt": "White and black boat captain’s seat with red diamond stitching",
      "width": 963,
      "height": 1280
    },
    {
      "src": "/our-work/boats/red-white-black-boat/cockpit-seat.jpg",
      "title": "Cockpit seating",
      "alt": "Custom white and black boat seat beside red carpet and matching rear seating",
      "width": 963,
      "height": 1280
    },
    {
      "src": "/our-work/boats/red-white-black-boat/bow-detail.jpg",
      "title": "Bow seating detail",
      "alt": "White and black bow cushions with red trim and stainless cup holders",
      "width": 963,
      "height": 1280
    },
    {
      "src": "/our-work/boats/red-white-black-boat/bow-seating.jpg",
      "title": "Complete bow seating",
      "alt": "Matching white and black bow seating around the red-carpeted walkway",
      "width": 963,
      "height": 1280
    },
    {
      "src": "/our-work/boats/red-white-black-boat/boat-cover.jpg",
      "title": "Fitted boat cover",
      "alt": "Red fitted boat cover above the black and red patterned swim platform",
      "width": 960,
      "height": 1280
    },
    {
      "src": "/our-work/boats/red-white-black-boat/full-interior.jpg",
      "title": "Complete boat interior",
      "alt": "White, black, and red boat upholstery with diamond-stitched rear console and red carpet",
      "width": 963,
      "height": 1280
    }
  ]
},
{
  "src": "/our-work/custom-seats/mercedes-seats/seat-4.jpg",
  "title": "Mercedes Seats",
  "alt": "Mercedes seat upholstery with black bolsters, black and white patterned inserts, and contrast stitching",
  "width": 900,
  "height": 1600,
  "category": "Custom Seats",
  "photos": [
    {
      "src": "/our-work/custom-seats/mercedes-seats/seat-1.jpg",
      "title": "Passenger seat",
      "alt": "Mercedes seat upholstery with black bolsters, black and white patterned inserts, and contrast stitching",
      "width": 900,
      "height": 1600
    },
    {
      "src": "/our-work/custom-seats/mercedes-seats/seat-2.jpg",
      "title": "Patterned seat insert",
      "alt": "Mercedes seat upholstery with black bolsters, black and white patterned inserts, and contrast stitching",
      "width": 900,
      "height": 1600
    },
    {
      "src": "/our-work/custom-seats/mercedes-seats/seat-3.jpg",
      "title": "Front seat upholstery",
      "alt": "Mercedes seat upholstery with black bolsters, black and white patterned inserts, and contrast stitching",
      "width": 900,
      "height": 1600
    },
    {
      "src": "/our-work/custom-seats/mercedes-seats/seat-4.jpg",
      "title": "Matching front seats",
      "alt": "Mercedes seat upholstery with black bolsters, black and white patterned inserts, and contrast stitching",
      "width": 900,
      "height": 1600
    },
    {
      "src": "/our-work/custom-seats/mercedes-seats/seat-5.jpg",
      "title": "Seat and stitching detail",
      "alt": "Mercedes seat upholstery with black bolsters, black and white patterned inserts, and contrast stitching",
      "width": 900,
      "height": 1600
    }
  ]
},
  {
    src: "/our-work/custom-seats/blue-white-bench/front-view.jpg",
    alt: "Custom blue and white bench seat with vertical pleats and double-stitched trim",
    title: "Blue & White Bench Seat",
    category: "Custom Seats",
    width: 1600,
    height: 900,
    photos: [
      { src: "/our-work/custom-seats/blue-white-bench/stitching-detail.jpg", alt: "Close-up of blue pleated upholstery and double stitching on the white bench-seat edge", title: "Stitching detail", width: 1600, height: 900 },
      { src: "/our-work/custom-seats/blue-white-bench/front-view.jpg", alt: "Front view of the complete blue and white custom bench seat", title: "Complete bench seat", width: 1600, height: 900 },
      { src: "/our-work/custom-seats/blue-white-bench/upper-view.jpg", alt: "Elevated view of the blue pleated seat cushion and backrest with white borders", title: "Pleated seat and backrest", width: 1600, height: 900 },
      { src: "/our-work/custom-seats/blue-white-bench/angled-view.jpg", alt: "Angled view of the blue and white bench seat showing its shaped cushion and stitched trim", title: "Custom seat profile", width: 1600, height: 900 },
      { src: "/our-work/custom-seats/blue-white-bench/side-view.jpg", alt: "Side view of the blue and white bench seat with pleated upholstery and rounded white trim", title: "Side and trim detail", width: 900, height: 1600 },
    ],
  },
  ...addedGalleryProjects,
  galleryItems[0],
  {
  "src": "/our-work/big-trucks/c10/cover.jpg",
  "title": "C10",
  "alt": "Red Chevrolet C10 pickup at a gas station at night",
  "category": "Big Trucks",
  "width": 1024,
  "height": 1280,
  "photos": [
    {
      "src": "/our-work/big-trucks/c10/interior-1.jpg",
      "title": "Passenger door and cabin",
      "alt": "Brown leather passenger door panel with diamond stitching in the green C10",
      "width": 1280,
      "height": 960
    },
    {
      "src": "/our-work/big-trucks/c10/interior-2.jpg",
      "title": "Driver cabin",
      "alt": "C10 driver cabin with brown leather seat, door panel, and steering wheel",
      "width": 1280,
      "height": 960
    },
    {
      "src": "/our-work/big-trucks/c10/interior-3.jpg",
      "title": "Passenger-side interior",
      "alt": "C10 passenger seat and matching brown leather door trim",
      "width": 1280,
      "height": 960
    },
    {
      "src": "/our-work/big-trucks/c10/interior-4.jpg",
      "title": "Custom center console",
      "alt": "Brown leather center console and dashboard in the C10",
      "width": 1280,
      "height": 960
    },
    {
      "src": "/our-work/big-trucks/c10/interior-5.jpg",
      "title": "Driver-side upholstery",
      "alt": "C10 driver seat and matching diamond-stitched door panel",
      "width": 1280,
      "height": 960
    },
    {
      "src": "/our-work/big-trucks/c10/interior-6.jpg",
      "title": "Diamond-stitched seat",
      "alt": "Close-up of the C10 brown leather bucket seat with diamond stitching",
      "width": 1280,
      "height": 960
    },
    {
      "src": "/our-work/big-trucks/c10/interior-7.jpg",
      "title": "Passenger cabin detail",
      "alt": "C10 passenger cabin with leather seat, dashboard, and console",
      "width": 1280,
      "height": 960
    },
    {
      "src": "/our-work/big-trucks/c10/interior-8.jpg",
      "title": "Passenger cabin view",
      "alt": "Another view of the C10 passenger seat and matching interior",
      "width": 1280,
      "height": 960
    }
  ]
},

  {
  "src": "/our-work/boats/xt-boat/cover.jpg",
  "title": "XT Boat",
  "alt": "Blue and white XT boat with orange and blue upholstery beside a lakeside dock",
  "category": "Boats",
  "width": 1024,
  "height": 1280,
  "photos": [
    {
      "src": "/our-work/boats/xt-boat/workshop-overview.jpg",
      "title": "XT boat and custom upholstery in the workshop",
      "alt": "XT boat on its trailer with blue, orange, and white upholstered seats arranged in the workshop",
      "width": 1536,
      "height": 2048
    },
    {
      "src": "/our-work/boats/xt-boat/cockpit-seating.jpg",
      "title": "Custom cockpit seating",
      "alt": "XT boat cockpit with white, orange, and blue diamond-stitched seats and blue carpet",
      "width": 2880,
      "height": 3840
    },
    {
      "src": "/our-work/boats/xt-boat/rear-seating.jpg",
      "title": "Rear seating and upholstery",
      "alt": "XT boat rear seating with matching white, orange, and blue upholstery in the workshop",
      "width": 2880,
      "height": 3840
    }
  ]
},
  ...addedTruckProjects,
  {
    "src": "/our-work/classic-cars/vw-bochito/cover.jpg",
    "title": "VW Bochito",
    "alt": "Pair of VW Bochito seats with black diamond-stitched centers and white side bolsters",
    "width": 900,
    "height": 1600,
    "category": "Classic Cars",
    "photos": [
      {
        "src": "/our-work/classic-cars/vw-bochito/cover.jpg",
        "title": "Black and white seat pair",
        "alt": "Pair of VW Bochito seats with black diamond-stitched centers and white side bolsters",
        "width": 900,
        "height": 1600
      },
      {
        "src": "/our-work/classic-cars/vw-bochito/front-seat.jpg",
        "title": "Front seat upholstery",
        "alt": "Front view of a VW Bochito seat with black diamond stitching and white trim",
        "width": 900,
        "height": 1600
      },
      {
        "src": "/our-work/classic-cars/vw-bochito/seat-profile.jpg",
        "title": "Seat profile",
        "alt": "Angled view of the VW Bochito black and white seat upholstery",
        "width": 900,
        "height": 1600
      },
      {
        "src": "/our-work/classic-cars/vw-bochito/diamond-stitching.jpg",
        "title": "Diamond stitching detail",
        "alt": "VW Bochito seat cushions and backs with contrasting diamond stitching",
        "width": 900,
        "height": 1600
      },
      {
        "src": "/our-work/classic-cars/vw-bochito/finished-seat-pair.jpg",
        "title": "Finished seat pair",
        "alt": "Side view of the matching black and white VW Bochito seats",
        "width": 900,
        "height": 1600
      }
    ],
    "videos": [
      {
        "src": "/our-work/classic-cars/vw-bochito/video-01.mp4",
        "poster": "/our-work/classic-cars/vw-bochito/cover.jpg",
        "title": "VW Bochito upholstery video"
      }
    ]
  },
  {
    "src": "/our-work/boats/jet-ski/cover.jpg",
    "title": "Jet Ski",
    "alt": "White jet ski seats with black and red accent panels and decorative stitching",
    "width": 1600,
    "height": 900,
    "category": "Boats",
    "photos": [
      {
        "src": "/our-work/boats/jet-ski/cover.jpg",
        "title": "Jet ski seat upholstery",
        "alt": "White jet ski seats with black and red accent panels and decorative stitching",
        "width": 1600,
        "height": 900
      },
      {
        "src": "/our-work/boats/jet-ski/complete-seat-pair.jpg",
        "title": "Complete jet ski seat pair",
        "alt": "Overhead view of the two custom jet ski seat covers on the workbench",
        "width": 1600,
        "height": 900
      },
      {
        "src": "/our-work/boats/jet-ski/workshop-seats.jpg",
        "title": "Seats in the workshop",
        "alt": "Custom white jet ski upholstery with contrasting panels in the AJD workshop",
        "width": 900,
        "height": 1600
      },
      {
        "src": "/our-work/boats/jet-ski/seat-profile.jpg",
        "title": "Seat profile",
        "alt": "Angled view of a white and black jet ski seat with stitched details",
        "width": 900,
        "height": 1600
      },
      {
        "src": "/our-work/boats/jet-ski/stitching-work.jpg",
        "title": "Upholstery work",
        "alt": "Jet ski seats on the workbench while an upholsterer works on the covers",
        "width": 900,
        "height": 1600
      },
      {
        "src": "/our-work/boats/jet-ski/finishing-detail.jpg",
        "title": "Finishing details",
        "alt": "White jet ski seating and decorative panel stitching during workshop finishing",
        "width": 900,
        "height": 1600
      }
    ],
    "videos": [
      {
        "src": "/our-work/boats/jet-ski/video-01.mp4",
        "poster": "/our-work/boats/jet-ski/cover.jpg",
        "title": "Jet Ski upholstery — video 1"
      },
      {
        "src": "/our-work/boats/jet-ski/video-02.mp4",
        "poster": "/our-work/boats/jet-ski/cover.jpg",
        "title": "Jet Ski upholstery — video 2"
      }
    ]
  },
  {
    "src": "/our-work/custom-seats/trailer-seats/cover.jpg",
    "title": "Trailer Seats",
    "alt": "Pair of red trailer seats with diamond-stitched backs, cushions, and matching armrests",
    "width": 1600,
    "height": 900,
    "category": "Custom Seats",
    "photos": [
      {
        "src": "/our-work/custom-seats/trailer-seats/cover.jpg",
        "title": "Red trailer seat pair",
        "alt": "Pair of red trailer seats with diamond-stitched backs, cushions, and matching armrests",
        "width": 1600,
        "height": 900
      },
      {
        "src": "/our-work/custom-seats/trailer-seats/matched-seat-pair.jpg",
        "title": "Matching red upholstery",
        "alt": "Front view of the matching red trailer seat upholstery in the workshop",
        "width": 1600,
        "height": 900
      },
      {
        "src": "/our-work/custom-seats/trailer-seats/seat-detail.jpg",
        "title": "Seat and armrest detail",
        "alt": "Red trailer seat with diamond stitching and upholstered armrests",
        "width": 900,
        "height": 1600
      }
    ]
  },
  {
    "src": "/our-work/custom-seats/jeep-grand-cherokee/cover.jpg",
    "title": "Jeep Grand Cherokee",
    "alt": "Matching brown Jeep Grand Cherokee seat covers with horizontal stitched panels",
    "width": 900,
    "height": 1600,
    "category": "Custom Seats",
    "photos": [
      {
        "src": "/our-work/custom-seats/jeep-grand-cherokee/cover.jpg",
        "title": "Matching Jeep seat upholstery",
        "alt": "Matching brown Jeep Grand Cherokee seat covers with horizontal stitched panels",
        "width": 900,
        "height": 1600
      },
      {
        "src": "/our-work/custom-seats/jeep-grand-cherokee/front-seat-detail.jpg",
        "title": "Front seat detail",
        "alt": "Brown Jeep Grand Cherokee seat upholstery with horizontal panels and matching headrest",
        "width": 900,
        "height": 1600
      },
      {
        "src": "/our-work/custom-seats/jeep-grand-cherokee/matching-panels.jpg",
        "title": "Coordinated upholstery panels",
        "alt": "Brown Jeep Grand Cherokee seat upholstery panels arranged on the workshop bench",
        "width": 900,
        "height": 1600
      }
    ],
    "videos": [
      {
        "src": "/our-work/custom-seats/jeep-grand-cherokee/video-01.mp4",
        "poster": "/our-work/custom-seats/jeep-grand-cherokee/cover.jpg",
        "title": "Jeep Grand Cherokee upholstery — video 1"
      },
      {
        "src": "/our-work/custom-seats/jeep-grand-cherokee/video-02.mp4",
        "poster": "/our-work/custom-seats/jeep-grand-cherokee/cover.jpg",
        "title": "Jeep Grand Cherokee upholstery — video 2"
      }
    ]
  },
  {
    src: "/our-work/classic-cars/corvette-red-interior/cover.jpg",
    title: "Corvette Red Interior",
    alt: "Red Corvette door upholstery with black inserts, chrome trim, and matching red carpet",
    width: 4096,
    height: 2304,
    category: "Classic Cars",
    videos: [
      {
        src: "/our-work/classic-cars/corvette-red-interior/video-01.mp4",
        poster: "/our-work/classic-cars/corvette-red-interior/cover.jpg",
        title: "Corvette walkaround video",
      },
    ],
    photos: [
      {
        src: "/our-work/classic-cars/corvette-red-interior/cover.jpg",
        title: "Red door panel",
        alt: "Red Corvette door upholstery with black inserts, chrome trim, and matching red carpet",
        width: 4096,
        height: 2304,
      },
      {
        src: "/our-work/classic-cars/corvette-red-interior/dashboard.jpg",
        title: "Passenger dashboard",
        alt: "Red Corvette passenger dashboard with a stitched storage pocket and round air vent",
        width: 4096,
        height: 2304,
      },
      {
        src: "/our-work/classic-cars/corvette-red-interior/seat-detail.jpg",
        title: "Seat stitching detail",
        alt: "Close view of red Corvette seat upholstery with horizontal stitched panels and matching piping",
        width: 2304,
        height: 4096,
      },
      {
        src: "/our-work/classic-cars/corvette-red-interior/seats-and-console.jpg",
        title: "Seats and center console",
        alt: "Red Corvette seats and upholstered center console with a matching red shifter boot",
        width: 4096,
        height: 2304,
      },
    ],
  },
  {
    "src": "/our-work/classic-cars/classic-chevrolet-interior/cover.jpg",
    "title": "Classic Chevrolet Interior",
    "alt": "Gray Chevrolet front seats, red dashboard, and a matching custom center console",
    "width": 2000,
    "height": 1500,
    "category": "Classic Cars",
    "photos": [
      {
        "src": "/our-work/classic-cars/classic-chevrolet-interior/cover.jpg",
        "title": "Complete Chevrolet interior",
        "alt": "Gray Chevrolet front seats, red dashboard, and a matching custom center console",
        "width": 2000,
        "height": 1500
      },
      {
        "src": "/our-work/classic-cars/classic-chevrolet-interior/embroidered-seat-backs.jpg",
        "title": "Embroidered seat backs",
        "alt": "Gray Chevrolet seat backs with red piping and embroidered Chevrolet emblems",
        "width": 2000,
        "height": 1500
      },
      {
        "src": "/our-work/classic-cars/classic-chevrolet-interior/headliner-and-rear-seat.jpg",
        "title": "Headliner and rear seating",
        "alt": "Gray stitched headliner above a matching rear bench in the classic Chevrolet",
        "width": 2000,
        "height": 1500
      },
      {
        "src": "/our-work/classic-cars/classic-chevrolet-interior/rear-cabin.jpg",
        "title": "Rear cabin upholstery",
        "alt": "Gray front seat backs, rear seating, and red accent trim viewed through the Chevrolet side window",
        "width": 2000,
        "height": 1500
      },
      {
        "src": "/our-work/classic-cars/classic-chevrolet-interior/open-door.jpg",
        "title": "Coordinated door upholstery",
        "alt": "Red classic Chevrolet with its gray upholstered door panel visible in the workshop",
        "width": 2000,
        "height": 1500
      },
      {
        "src": "/our-work/classic-cars/classic-chevrolet-interior/door-panel-detail.jpg",
        "title": "Door panel detail",
        "alt": "Gray Chevrolet door panel with a red accent strip and chrome handles",
        "width": 2000,
        "height": 1500
      }
    ]
  },
  {
    "src": "/our-work/custom-seats/yamaha-motorcycle-seat/cover.jpg",
    "title": "Yamaha Motorcycle Seat",
    "alt": "Black and blue Yamaha motorcycle seat with honeycomb stitching and white Yamaha lettering",
    "width": 2000,
    "height": 1125,
    "category": "Custom Seats",
    "photos": [
      {
        "src": "/our-work/custom-seats/yamaha-motorcycle-seat/cover.jpg",
        "title": "Custom Yamaha motorcycle seat",
        "alt": "Black and blue Yamaha motorcycle seat with honeycomb stitching and white Yamaha lettering",
        "width": 2000,
        "height": 1125
      },
      {
        "src": "/our-work/custom-seats/yamaha-motorcycle-seat/yamaha-embroidery.jpg",
        "title": "Yamaha lettering and stitching",
        "alt": "Close view of white Yamaha lettering beside honeycomb stitching on the motorcycle seat",
        "width": 2000,
        "height": 1125
      },
      {
        "src": "/our-work/custom-seats/yamaha-motorcycle-seat/seat-profile.jpg",
        "title": "Seat profile",
        "alt": "Side profile of the black Yamaha motorcycle seat with blue accent panels",
        "width": 2000,
        "height": 1125
      },
      {
        "src": "/our-work/custom-seats/yamaha-motorcycle-seat/opposite-side.jpg",
        "title": "Opposite side detail",
        "alt": "Opposite side of the Yamaha motorcycle seat showing blue trim and white contrast stitching",
        "width": 2000,
        "height": 1125
      },
      {
        "src": "/our-work/custom-seats/yamaha-motorcycle-seat/top-view.jpg",
        "title": "Top view of the seat",
        "alt": "Overhead view of the Yamaha motorcycle seat and its stitched honeycomb panels",
        "width": 1125,
        "height": 2000
      },
      {
        "src": "/our-work/custom-seats/yamaha-motorcycle-seat/workbench-view.jpg",
        "title": "Finished seat on the workbench",
        "alt": "Wide view of the completed black and blue Yamaha motorcycle seat on the workshop bench",
        "width": 2000,
        "height": 1125
      }
    ]
  },
  {
    "src": "/our-work/big-trucks/gmc-custom-interior/cover.jpg",
    "title": "GMC Custom Interior",
    "alt": "Black GMC front seats with red embroidery and contrast stitching installed in a burgundy truck",
    "width": 1125,
    "height": 2000,
    "category": "Big Trucks",
    "photos": [
      {
        "src": "/our-work/big-trucks/gmc-custom-interior/cover.jpg",
        "title": "Installed GMC seat upholstery",
        "alt": "Black GMC front seats with red embroidery and contrast stitching installed in a burgundy truck",
        "width": 1125,
        "height": 2000
      },
      {
        "src": "/our-work/big-trucks/gmc-custom-interior/embroidered-front-seat.jpg",
        "title": "GMC embroidery and stitched panels",
        "alt": "Black GMC seat with an embroidered red GMC emblem and geometric stitched panels",
        "width": 1125,
        "height": 2000
      },
      {
        "src": "/our-work/big-trucks/gmc-custom-interior/truck-and-cabin.jpg",
        "title": "Truck and cabin overview",
        "alt": "Burgundy GMC truck with the door open to show its custom black seat upholstery",
        "width": 2000,
        "height": 1125
      },
      {
        "src": "/our-work/big-trucks/gmc-custom-interior/front-seating.jpg",
        "title": "Coordinated front seating",
        "alt": "Custom black GMC front seats and matching interior trim viewed through the open door",
        "width": 1125,
        "height": 2000
      },
      {
        "src": "/our-work/big-trucks/gmc-custom-interior/installed-door-panel.jpg",
        "title": "Installed door panel",
        "alt": "Black truck door panel with diamond stitching, chrome switches, and a wood accent insert",
        "width": 1125,
        "height": 2000
      },
      {
        "src": "/our-work/big-trucks/gmc-custom-interior/door-panel-workshop.jpg",
        "title": "Door panel in the workshop",
        "alt": "Black custom truck door panel with stitched inserts resting against a workshop wall",
        "width": 1125,
        "height": 2000
      },
      {
        "src": "/our-work/big-trucks/gmc-custom-interior/seat-bolster.jpg",
        "title": "Seat bolster stitching",
        "alt": "Close view of a smooth black seat bolster beside diamond-stitched upholstery",
        "width": 1125,
        "height": 2000
      },
      {
        "src": "/our-work/big-trucks/gmc-custom-interior/seat-edge.jpg",
        "title": "Finished seat edge",
        "alt": "Black upholstered seat edge with parallel rows of contrast stitching",
        "width": 1125,
        "height": 2000
      },
      {
        "src": "/our-work/big-trucks/gmc-custom-interior/bolster-detail.jpg",
        "title": "Bolster and diamond panel detail",
        "alt": "Detail of a black seat bolster and adjoining diamond-stitched center panel",
        "width": 1125,
        "height": 2000
      }
    ]
  },
  {
    "src": "/our-work/custom-seats/black-diamond-stitched-seats/cover.jpg",
    "title": "Black Diamond-Stitched Seats",
    "alt": "Pair of black bucket seats with diamond-stitched centers and matching headrests",
    "width": 1500,
    "height": 2000,
    "category": "Custom Seats",
    "photos": [
      {
        "src": "/our-work/custom-seats/black-diamond-stitched-seats/cover.jpg",
        "title": "Matching black seat pair",
        "alt": "Pair of black bucket seats with diamond-stitched centers and matching headrests",
        "width": 1500,
        "height": 2000
      },
      {
        "src": "/our-work/custom-seats/black-diamond-stitched-seats/angled-seat-pair.jpg",
        "title": "Angled view of the seat pair",
        "alt": "Black bucket seats with diamond stitching viewed at an angle in the workshop",
        "width": 1500,
        "height": 2000
      },
      {
        "src": "/our-work/custom-seats/black-diamond-stitched-seats/front-seat-pair.jpg",
        "title": "Front view of the seats",
        "alt": "Front view of two black upholstered seats with diamond-stitched backs and cushions",
        "width": 1500,
        "height": 2000
      },
      {
        "src": "/our-work/custom-seats/black-diamond-stitched-seats/cushion-detail.jpg",
        "title": "Cushion and bolster detail",
        "alt": "Black seat cushion with contrast diamond stitching and a smooth upholstered bolster",
        "width": 1500,
        "height": 2000
      },
      {
        "src": "/our-work/custom-seats/black-diamond-stitched-seats/backrest-detail.jpg",
        "title": "Backrest stitching",
        "alt": "Close view of diamond stitching on a black seat back and cushion",
        "width": 1500,
        "height": 2000
      },
      {
        "src": "/our-work/custom-seats/black-diamond-stitched-seats/workshop-seat-pair.jpg",
        "title": "Finished pair in the workshop",
        "alt": "Matching black upholstered seats displayed together on the workshop floor",
        "width": 1500,
        "height": 2000
      },
      {
        "src": "/our-work/custom-seats/black-diamond-stitched-seats/headrest-detail.jpg",
        "title": "Headrest stitching detail",
        "alt": "Black upholstered headrest with double stitching beside the seat belt",
        "width": 1500,
        "height": 2000
      }
    ]
  },
  {
    "src": "/our-work/big-trucks/ram-red-black-interior/cover.jpg",
    "title": "RAM Red & Black Interior",
    "alt": "Black RAM seats with red bolsters, embroidered emblems, and matching center-console trim",
    "width": 2000,
    "height": 1500,
    "category": "Big Trucks",
    "photos": [
      {
        "src": "/our-work/big-trucks/ram-red-black-interior/cover.jpg",
        "title": "Installed RAM front seats",
        "alt": "Black RAM seats with red bolsters, embroidered emblems, and matching center-console trim",
        "width": 2000,
        "height": 1500
      },
      {
        "src": "/our-work/big-trucks/ram-red-black-interior/front-seat.jpg",
        "title": "Custom RAM seat",
        "alt": "Black RAM bucket seat with red accent panels, embroidered emblem, and geometric stitching",
        "width": 1440,
        "height": 1794
      },
      {
        "src": "/our-work/big-trucks/ram-red-black-interior/seat-profile.jpg",
        "title": "RAM seat profile",
        "alt": "Angled view of the black and red RAM seat showing the stitched cushion and backrest",
        "width": 1440,
        "height": 1800
      }
    ]
  },
  {
    "src": "/our-work/custom-seats/chevrolet-bench-seats/cover.jpg",
    "title": "Chevrolet Bench Seats",
    "alt": "Black Chevrolet bench seat with embroidered bowtie emblems and contrast geometric stitching",
    "width": 1024,
    "height": 768,
    "category": "Custom Seats",
    "photos": [
      {
        "src": "/our-work/custom-seats/chevrolet-bench-seats/cover.jpg",
        "title": "Chevrolet bench upholstery",
        "alt": "Black Chevrolet bench seat with embroidered bowtie emblems and contrast geometric stitching",
        "width": 1024,
        "height": 768
      },
      {
        "src": "/our-work/custom-seats/chevrolet-bench-seats/center-panel.jpg",
        "title": "Diamond-stitched center panel",
        "alt": "Black Chevrolet seat back with a diamond-stitched center panel and embroidered bowtie emblem",
        "width": 1024,
        "height": 768
      }
    ]
  },
  {
    "src": "/our-work/custom-seats/red-black-custom-seat/cover.jpg",
    "title": "Red & Black Custom Seat",
    "alt": "Red bucket seat with black bolsters, honeycomb stitching, and an embroidered circular emblem",
    "width": 1500,
    "height": 2000,
    "category": "Custom Seats",
    "photos": [
      {
        "src": "/our-work/custom-seats/red-black-custom-seat/cover.jpg",
        "title": "Red and black seat upholstery",
        "alt": "Red bucket seat with black bolsters, honeycomb stitching, and an embroidered circular emblem",
        "width": 1500,
        "height": 2000
      },
      {
        "src": "/our-work/custom-seats/red-black-custom-seat/workshop-view.jpg",
        "title": "Custom seat in the workshop",
        "alt": "Red and black upholstered bucket seat displayed in the workshop",
        "width": 480,
        "height": 640
      }
    ]
  },
  {
    "src": "/our-work/big-trucks/blue-truck-door-panels/cover.jpg",
    "title": "Blue Truck Door Panels",
    "alt": "Tan and brown upholstered door panel fitted to a blue truck door",
    "width": 2000,
    "height": 2000,
    "category": "Big Trucks",
    "photos": [
      {
        "src": "/our-work/big-trucks/blue-truck-door-panels/cover.jpg",
        "title": "Two-tone truck door panel",
        "alt": "Tan and brown upholstered door panel fitted to a blue truck door",
        "width": 2000,
        "height": 2000
      },
      {
        "src": "/our-work/big-trucks/blue-truck-door-panels/open-door.jpg",
        "title": "Door panel and cabin view",
        "alt": "Blue truck with its door open to show the tan and brown custom door upholstery",
        "width": 2000,
        "height": 2000
      }
    ]
  },
  {
    "src": "/our-work/custom-seats/red-black-rear-interior/cover.jpg",
    "title": "Red & Black Rear Interior",
    "alt": "Rear bench with red stitched center panels, black bolsters, and matching upholstered console",
    "width": 2000,
    "height": 1500,
    "category": "Custom Seats",
    "photos": [
      {
        "src": "/our-work/custom-seats/red-black-rear-interior/cover.jpg",
        "title": "Red and black rear seating",
        "alt": "Rear bench with red stitched center panels, black bolsters, and matching upholstered console",
        "width": 2000,
        "height": 1500
      },
      {
        "src": "/our-work/custom-seats/red-black-rear-interior/rear-bench.jpg",
        "title": "Rear bench and door trim",
        "alt": "Black and red rear seating with geometric stitching and coordinated red door armrests",
        "width": 2000,
        "height": 1500
      },
      {
        "src": "/our-work/custom-seats/red-black-rear-interior/seat-stitching.jpg",
        "title": "Rear seat stitching detail",
        "alt": "Close view of red rear-seat panels with geometric stitching beside black upholstery",
        "width": 2000,
        "height": 1500
      },
      {
        "src": "/our-work/custom-seats/red-black-rear-interior/door-armrest.jpg",
        "title": "Matching red door armrest",
        "alt": "Red upholstered door armrest with contrast stitching, black trim, and a wood accent insert",
        "width": 2000,
        "height": 1500
      }
    ]
  },
];

export function categorySlug(category: GalleryCategory) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function categoryHref(category: GalleryCategory) {
  return `/our-work/${categorySlug(category)}`;
}

export function projectSlug(project: GalleryItem) {
  return project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function projectHref(project: GalleryItem) {
  return `${categoryHref(project.category!)}/${projectSlug(project)}`;
}
