export interface CommunityOperator {
  name: string;
  category: string;
  officialUrl: string;
  description: string;
  irvineCoverage: string;
  phone?: string;
  sourceType: 'reit_operator' | 'private_landlord' | 'mls_broker' | 'boutique_pm';
}

export const UPSCALE_COMMUNITIES: CommunityOperator[] = [
  {
    name: 'Promenade at Irvine Spectrum',
    category: 'Brand-New Irvine Luxury Community',
    officialUrl: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
    description:
      '1100 Perlita, Irvine, CA 92618. Brand-new luxury apartment community at Irvine Spectrum. Studios to 2-bedrooms starting from $2,710. Poolside cabanas, an exclusive Cafe & Market, tech-forward smart home features, structured covered parking, 2 dogs welcome with pet spa and dog park.',
    irvineCoverage: '1100 Perlita, Irvine Spectrum (1.6 miles / 5 min from 100 Progress)',
    phone: '(949) 720-2000',
    sourceType: 'reit_operator',
  },
  {
    name: 'Pacifica Place at Irvine Spectrum',
    category: 'Brand-New Irvine Luxury Community',
    officialUrl: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
    description:
      '1000 Gateway, Irvine, CA 92618. Brand-new modern design residences with 3 Gig GFiber, smart home tech, resort pool, covered garage for 2 cars, 2 dogs welcome. Starting from $2,325.',
    irvineCoverage: '1000 Gateway, Irvine Spectrum (1.5 miles / 5 min from 100 Progress)',
    phone: '(949) 720-2000',
    sourceType: 'reit_operator',
  },
  {
    name: 'Colonnade at The Market Place',
    category: 'Brand-New Irvine Luxury Community',
    officialUrl: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
    description:
      '3000 Marketplace Dr, Irvine, CA 92602. Brand-new Mediterranean luxury adjacent to 130+ shops & dining, resort cabanas, smart home features, 2 dogs welcome. Starting from $2,895.',
    irvineCoverage: '3000 Marketplace Dr, Irvine (The Market Place / 12 min to 100 Progress)',
    phone: '(949) 720-2000',
    sourceType: 'reit_operator',
  },
  {
    name: 'Meridian at The Market Place',
    category: 'Brand-New Irvine Luxury Community',
    officialUrl: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
    description:
      '1100 Bryan Ave, Irvine, CA 92602. Brand-new contemporary living walkable to retail & trails, co-working lounge, smart home tech, 2 dogs welcome. Starting from $2,340.',
    irvineCoverage: '1100 Bryan Ave, Irvine (The Market Place / 12 min to 100 Progress)',
    phone: '(949) 720-2000',
    sourceType: 'reit_operator',
  },
  {
    name: 'Avella Apartment Homes',
    category: 'Brand-New Irvine Community',
    officialUrl: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
    description:
      '6500 Roosevelt, Irvine, CA 92618. Private entries, patios, in-garage EV charging, 2-car garage, 2 dogs allowed. Starting from $2,675.',
    irvineCoverage: '6500 Roosevelt, Irvine (8 min to 100 Progress)',
    phone: '(949) 720-2000',
    sourceType: 'reit_operator',
  },
  {
    name: 'Shea Properties — Aliso Viejo',
    category: 'Aliso Viejo Master Builder',
    officialUrl: 'https://www.sheaapartments.com/apartments/vantis/',
    description:
      'Flagship Aliso Viejo apartment operator managing Vantis (90 Vantis Dr) and City Lights at Town Center (5000 City Lights Dr) with structured covered garages and dog parks.',
    irvineCoverage: 'Aliso Viejo (92656), Baker Ranch / Lake Forest, Laguna Niguel',
    phone: '(949) 389-7000',
    sourceType: 'reit_operator',
  },
  {
    name: 'Sequoia Apartment Communities — Aliso Viejo',
    category: 'Aliso Viejo Multifamily',
    officialUrl: 'https://www.elevatetosequoia.com/',
    description:
      'Operates Alize Apartment Homes (2 Enterprise) and Alicante Apartment Homes (27662 Aliso Creek Rd) in Aliso Viejo 92656 with the PAWS 2-pet program and private garage options.',
    irvineCoverage: 'Aliso Viejo (Alize & Alicante, 92656) and South Orange County',
    phone: '(833) 716-1550',
    sourceType: 'reit_operator',
  },
  {
    name: 'Artà Apartments — Aliso Viejo',
    category: 'Aliso Viejo Community',
    officialUrl: 'https://artaapts.com/',
    description:
      'Resort-style 1-, 2-, and 3-bedroom apartments at 23592 Windsong, Aliso Viejo, CA 92656 with private garage options, covered parking, and on-site pet washing stations.',
    irvineCoverage: '23592 Windsong, Aliso Viejo, CA 92656',
    phone: 'Leasing Portal Online',
    sourceType: 'reit_operator',
  },
  {
    name: 'The Aventine at Aliso Viejo',
    category: 'Aliso Viejo Community',
    officialUrl: 'https://aventine-apartments.com/',
    description:
      '1- and 2-bedroom apartment homes at 22501 Chase, Aliso Viejo, CA 92656 featuring Trevi, Capri, and Versailles plans with detached or direct-access garages and EV charging.',
    irvineCoverage: '22501 Chase, Aliso Viejo, CA 92656',
    phone: 'Leasing Portal Online',
    sourceType: 'reit_operator',
  },
  {
    name: 'Ravello — Aliso Viejo',
    category: 'Aliso Viejo Community',
    officialUrl: 'https://liveatravello.com/',
    description:
      'Spacious 1-, 2-, and 3-bedroom apartment layouts at 23411 Summerfield, Aliso Viejo, CA 92656 with attached private garages, in-unit laundry, and pet grooming spa.',
    irvineCoverage: '23411 Summerfield, Aliso Viejo, CA 92656',
    phone: 'Leasing Portal Online',
    sourceType: 'reit_operator',
  },
  {
    name: 'Wood Canyon Villas — Aliso Viejo',
    category: 'Aliso Viejo Community',
    officialUrl: 'https://www.woodcanyonvillas.com/',
    description:
      'Managed by Western National Property Management at 28520 Wood Canyon Dr, Aliso Viejo, CA 92656 near Wood Canyon trails, offering 1- and 2-bedroom apartments and assigned garages.',
    irvineCoverage: '28520 Wood Canyon Dr, Aliso Viejo, CA 92656',
    phone: 'Leasing Portal Online',
    sourceType: 'reit_operator',
  },
  {
    name: 'Irvine Company Apartments',
    category: 'Master Developer / Operator',
    officialUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/aliso-viejo.html',
    description:
      'Operates Vista Bella (5000 Capobella) and Aliso Town Center (23511 Aliso Creek Rd) in Aliso Viejo 92656 alongside communities across Irvine Spectrum and Newport Coast.',
    irvineCoverage: 'Aliso Viejo (Vista Bella & Aliso Town Center), Irvine Spectrum, Newport Coast',
    phone: '(949) 720-2000',
    sourceType: 'reit_operator',
  },
  {
    name: 'Avalon / AvalonBay Communities',
    category: 'National Multifamily REIT',
    officialUrl: 'https://www.avaloncommunities.com/california/orange-county-apartments/',
    description:
      'Apartment communities with resort amenities, dedicated dog parks, and garage parking across neighboring South and Central Orange County.',
    irvineCoverage: 'Lake Forest / Baker Ranch, Irvine, Tustin Legacy, Mission Viejo',
    phone: '(866) 621-4198',
    sourceType: 'reit_operator',
  },
  {
    name: 'Camden Living',
    category: 'Pet-Friendly National REIT',
    officialUrl: 'https://www.camdenliving.com/apartments/orange-county-ca',
    description:
      'Pet-friendly apartment communities allowing up to 3 pets with private garages and sound-insulated construction in neighboring Mission Viejo, Irvine, and Costa Mesa.',
    irvineCoverage: 'Camden Crown Valley (Mission Viejo), Camden Main & Jamboree (Irvine), Costa Mesa',
    phone: '(866) 932-2633',
    sourceType: 'reit_operator',
  },
  {
    name: 'Greystar California',
    category: 'Multifamily Management',
    officialUrl: 'https://www.greystar.com/',
    description:
      'Multifamily residences across Aliso Viejo, South Orange County, Irvine, and Costa Mesa with concierge services, fitness studios, and resort pools.',
    irvineCoverage: 'Aliso Viejo, Rancho Santa Margarita, Irvine, Costa Mesa',
    phone: '(843) 579-9400',
    sourceType: 'reit_operator',
  },
  {
    name: 'UDR Communities',
    category: 'National Multifamily REIT',
    officialUrl: 'https://www.udr.com/orange-county-apartments/',
    description:
      'Apartment homes and townhomes throughout neighboring Mission Viejo, Newport Beach, and Huntington Beach.',
    irvineCoverage: 'Mission Viejo, Newport Beach, Huntington Beach',
    phone: '(720) 283-6120',
    sourceType: 'reit_operator',
  },
  {
    name: 'First Team Real Estate / Rentals',
    category: 'Orange County Brokerage',
    officialUrl: 'https://www.firstteam.com/',
    description:
      'Independent Orange County brokerage representing private owners of leased condos, townhomes, and residences across Aliso Viejo and South OC.',
    irvineCoverage: 'Aliso Viejo, Irvine, Laguna Niguel, Laguna Hills, Laguna Beach',
    phone: '(888) 236-1943',
    sourceType: 'mls_broker',
  },
];
