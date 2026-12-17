export type ProjectCategory = 'Cultural' | 'Commercial' | 'Residential' | 'Urbanism';

export interface ArchitecturalProject {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  location: string;
  coordinates: string;
  year: string;
  areaSqm: string;
  status: 'Built' | 'Completed' | 'In Construction';
  imageUrl: string;
  imageAlt: string;
  client: string;
  leadArchitect: string;
  structuralSystem: string;
  sustainability: string;
  summary: string;
  outcome: string;
  featured?: boolean;
}

export interface StudioService {
  number: string;
  title: string;
  scope: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export interface StudioOffice {
  city: string;
  country: string;
  address: string;
  phone: string;
  timezone: string;
}

export interface Endorsement {
  quote: string;
  name: string;
  role: string;
  organization: string;
  projectRef: string;
}

export const HERO_PROJECT_ID = 'meridian-pavilion';

export const PROJECTS: ArchitecturalProject[] = [
  {
    id: 'meridian-pavilion',
    code: 'GA-014',
    title: 'The Meridian Reflecting Pavilion',
    subtitle: 'Cantilevered travertine and board-formed concrete cultural sanctuary',
    category: 'Cultural',
    location: 'Lake Como, Italy',
    coordinates: '45.9869° N, 9.2571° E',
    year: '2026',
    areaSqm: '4,850 m²',
    status: 'Built',
    imageUrl: '/src/assets/images/hero_architecture_pavilion_1797489520245.jpg',
    imageAlt:
      'The Meridian Reflecting Pavilion featuring a monumental cantilevered concrete canopy over a travertine plinth and reflecting water basin',
    client: 'Fondazione Arte Contemporanea',
    leadArchitect: 'Arjun Mehta, RIBA',
    structuralSystem: 'Post-tensioned white concrete cantilever with Roman travertine piers',
    sustainability: 'LEED Platinum · Passive thermal mass & lake-source cooling',
    summary:
      'Anchored along a quiet shoreline basin, an 18-meter concrete soffit shelters triple-height gallery volumes glazed in low-iron structural glass. Filtered natural daylight enters from the perimeter water reflection rather than direct glare.',
    outcome:
      'Cut annual mechanical cooling demand by 48% through deep solar overhang geometry and natural cross-ventilation.',
    featured: true,
  },
  {
    id: 'terracotta-commons',
    code: 'GA-019',
    title: 'Terracotta Sky Commons',
    subtitle: 'Biophilic mixed-use tower wrapped in vertical ceramic sun-breakers',
    category: 'Commercial',
    location: 'Melbourne, Australia',
    coordinates: '37.8136° S, 144.9631° E',
    year: '2025',
    areaSqm: '38,400 m²',
    status: 'Completed',
    imageUrl: '/src/assets/images/project_skyline_tower_1797489519725.jpg',
    imageAlt:
      'Terracotta Sky Commons commercial high-rise featuring extruded terracotta vertical louvers and stepped landscaped sky terraces',
    client: 'Southern Cross Urban Developments',
    leadArchitect: 'Elena Lindqvist, AIA',
    structuralSystem: 'Hybrid diagrid steel-concrete core with stepped sky-garden cantilevers',
    sustainability: '6 Star Green Star · 42% embodied carbon reduction',
    summary:
      'Breaking the monolithic glass tower typology, interlocking volumes step inward every six stories to carve sheltered public sky gardens. Extruded terracotta fins calibrate solar heat gain across east and west facades.',
    outcome:
      'Achieved 96% workspace daylight autonomy and 34% lower cooling load compared to baseline Melbourne commercial towers.',
  },
  {
    id: 'courtyard-sanctuary',
    code: 'GA-022',
    title: 'Vela Courtyard Residence',
    subtitle: 'Board-formed concrete and warm cedar pavilion around a cooling court',
    category: 'Residential',
    location: 'Alibaug, India',
    coordinates: '18.6414° N, 72.8722° E',
    year: '2026',
    areaSqm: '1,180 m²',
    status: 'Built',
    imageUrl: '/src/assets/images/project_courtyard_villa_1797489520887.jpg',
    imageAlt:
      'Vela Courtyard Residence with white board-formed concrete walls, warm timber ceiling soffit, sliding glass doors, and tranquil lap pool',
    client: 'Private Commission',
    leadArchitect: 'Arjun Mehta, RIBA',
    structuralSystem: 'Monolithic pigmented concrete shear walls with Burma teak roof framing',
    sustainability: 'IGBC Platinum · Rainwater harvesting & passive monsoon shading',
    summary:
      'Designed around a wind-channeled water courtyard, pocketed glass doors dissolve the boundary between living gallery and garden. Deep timber soffits cast continuous shade during peak coastal afternoons.',
    outcome:
      'Maintains indoor comfort 6°C cooler than ambient coastal temperatures without daytime air conditioning.',
  },
  {
    id: 'travertine-atrium',
    code: 'GA-017',
    title: 'Kulturforum Rotunda & Atrium',
    subtitle: 'Sculptural limestone ramps beneath a daylight-calibrated diagrid skylight',
    category: 'Cultural',
    location: 'Zurich, Switzerland',
    coordinates: '47.3769° N, 8.5417° E',
    year: '2025',
    areaSqm: '16,900 m²',
    status: 'Completed',
    imageUrl: '/src/assets/images/project_cultural_museum_1797489520135.jpg',
    imageAlt:
      'Kulturforum Rotunda interior showing sweeping curved travertine walkways, structural skylight grid, and warm sunbeams on stone floor',
    client: 'City of Zurich Cultural Trust',
    leadArchitect: 'Lukas Weber, SIA',
    structuralSystem: 'Precast curved limestone composite shells with steel skylight truss',
    sustainability: 'Minergie-P Eco Certified · 100% geothermal heating',
    summary:
      'A continuous spiraling ramp connects four exhibition tiers without dividing walls, turning circulation into a civic gathering hall. Overhead structural coffers diffuse northern daylight evenly across delicate artworks.',
    outcome:
      'Welcomed 640,000 visitors in its opening 12 months while operating at net-positive seasonal energy balance.',
  },
  {
    id: 'harbor-timber-hall',
    code: 'GA-025',
    title: 'Nordhavn Timber Waterfront',
    subtitle: 'Mass-timber civic concert hall and resilient public shoreline promenade',
    category: 'Urbanism',
    location: 'Copenhagen, Denmark',
    coordinates: '55.7061° N, 12.5964° E',
    year: '2026',
    areaSqm: '22,300 m²',
    status: 'In Construction',
    imageUrl: '/src/assets/images/project_urban_masterplan_1797489521432.jpg',
    imageAlt:
      'Nordhavn Timber Waterfront cultural center glowing warmly at twilight along a landscaped pedestrian waterfront promenade',
    client: 'Nordhavn Harbor Authority',
    leadArchitect: 'Elena Lindqvist, AIA',
    structuralSystem: 'Cross-laminated spruce timber frame on marine-grade stone seawall',
    sustainability: 'DGNB Diamond & Carbon Negative Structural Frame',
    summary:
      'Reclaiming an industrial dockyard as a continuous pedestrian boardwalk, the timber hall opens directly onto tiered harbor steps. Acoustic timber baffles glow softly against the twilight basin to anchor civic evening life.',
    outcome:
      'Sequestered 4,100 metric tons of CO₂ within the structural glulam assembly and added 1.4 km of flood-resilient public shoreline.',
  },
];

export const STUDIO_METRICS = [
  {
    value: '42+',
    label: 'Completed Landmarks',
    detail: 'Civic, residential & commercial commissions since 2012',
  },
  {
    value: '1.8M m²',
    label: 'Gross Designed Area',
    detail: 'Delivered across 14 countries and 4 studio hubs',
  },
  {
    value: '19',
    label: 'Global Design Honors',
    detail: 'RIBA International, AIA & Architizer recognitions',
  },
  {
    value: '46%',
    label: 'Avg. Energy Reduction',
    detail: 'Verified passive solar & low-carbon envelope performance',
  },
];

export const SERVICES: StudioService[] = [
  {
    number: '01',
    title: 'Architectural Design & Concept',
    scope: 'Full RIBA Stages 0–6',
    duration: '12–28 Months',
    description:
      'From initial site topography studies and massing models to bespoke facade detailing and on-site construction supervision.',
    deliverables: [
      'Feasibility & Solar Envelope Analysis',
      'Physical Scale Models & 3D BIM Coordination',
      'Material Specification & Construction Detailing',
    ],
  },
  {
    number: '02',
    title: 'Urban Masterplanning',
    scope: 'District & Waterfront Frameworks',
    duration: '6–14 Months',
    description:
      'Mixed-use neighborhood frameworks that integrate transit corridors, flood-resilient waterfronts, and human-scale public plazas.',
    deliverables: [
      'Pedestrian Mobility & Microclimate Mapping',
      'Phased Zoning & Density Frameworks',
      'Public Realm & Landscape Strategy',
    ],
  },
  {
    number: '03',
    title: 'Structural & Facade Engineering',
    scope: 'Long-Span & High-Rise Envelopes',
    duration: '4–12 Months',
    description:
      'Integrated structural geometry pairing mass timber, post-tensioned concrete, and thermally broken glazing assemblies.',
    deliverables: [
      'Parametric Shading & Daylight Calibration',
      'Embodied Carbon Lifecycle Modeling',
      'Custom Curtain Wall & Louver Prototyping',
    ],
  },
  {
    number: '04',
    title: 'Interior Spatial Curation',
    scope: 'Museums, Workplaces & Private Residences',
    duration: '5–10 Months',
    description:
      'Tactile interior architecture crafted with honed natural stone, acoustic timber joinery, and museum-grade daylight control.',
    deliverables: [
      'Custom Millwork & Architectural Hardware',
      'Acoustic & Lighting Scene Integration',
      'Gallery & Hospitality Fit-Out Supervision',
    ],
  },
  {
    number: '05',
    title: 'Adaptive Reuse & Net-Zero Retrofit',
    scope: 'Heritage & Industrial Transformation',
    duration: '8–18 Months',
    description:
      'Extending the civic life of existing structural frames through thermal envelope upgrades and low-carbon spatial interventions.',
    deliverables: [
      'Structural Condition & Heritage Audit',
      'Passive Retrofit & Geothermal Integration',
      'Operational Carbon Commissioning',
    ],
  },
  {
    number: '06',
    title: 'Construction Supervision & Delivery',
    scope: 'Site Execution, QA & Handover',
    duration: '6–24 Months',
    description:
      'Dedicated resident architects and facade engineers overseeing contractor tolerances, mockups, budget control, and final commissioning.',
    deliverables: [
      'Contractor Tender & Bid Evaluation',
      'On-Site Mockup & Tolerance Inspection',
      'Final Commissioning & As-Built Dossier',
    ],
  },
];

export const ENDORSEMENTS: Endorsement[] = [
  {
    quote:
      'Global Architects resolved an extraordinarily complex waterfront foundation while cutting our building cooling energy nearly in half. Visitors remark on the quality of natural light every single day.',
    name: 'Matteo Bellini',
    role: 'Director of Capital Projects',
    organization: 'Fondazione Arte Contemporanea, Como',
    projectRef: 'The Meridian Reflecting Pavilion',
  },
  {
    quote:
      'Instead of proposing another sealed glass tower, their stepped terracotta commons raised our commercial leasing velocity by 38% and became the neighborhood’s benchmark public plaza.',
    name: 'Claire Hargreaves',
    role: 'VP of Urban Development',
    organization: 'Southern Cross Urban Developments, Melbourne',
    projectRef: 'Terracotta Sky Commons',
  },
];

export const STUDIO_OFFICES: StudioOffice[] = [
  {
    city: 'London',
    country: 'United Kingdom',
    address: '14 Clerkenwell Green, EC1R 0DP',
    phone: '+44 20 7946 0184',
    timezone: 'GMT / BST',
  },
  {
    city: 'Zurich',
    country: 'Switzerland',
    address: 'Limmatquai 92, 8001 Zürich',
    phone: '+41 44 580 2219',
    timezone: 'CET',
  },
  {
    city: 'Mumbai',
    country: 'India',
    address: 'Kala Ghoda, Fort, Mumbai 400001',
    phone: '+91 22 4890 3140',
    timezone: 'IST',
  },
  {
    city: 'Singapore',
    country: 'Singapore',
    address: '72 Tras Street, Tanjong Pagar 079011',
    phone: '+65 6812 4409',
    timezone: 'SGT',
  },
];
