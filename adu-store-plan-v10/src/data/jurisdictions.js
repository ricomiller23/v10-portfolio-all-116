export const JURISDICTIONS = [
  { name: 'San Jose', county: 'Santa Clara', ab1033OptIn: true, notes: 'Full AB 1033 condo conversion opt-in passed' },
  { name: 'Santa Monica', county: 'Los Angeles', ab1033OptIn: true, notes: 'AB 1033 opt-in active; high resale value per sqft' },
  { name: 'San Diego (Unincorporated)', county: 'San Diego', ab1033OptIn: true, notes: 'Unincorporated county zones allow separate condo sales' },
  { name: 'Los Angeles (City)', county: 'Los Angeles', ab1033OptIn: false, notes: 'AB 1033 under study; fast-track SB 543 60-day permitting active' },
  { name: 'Anaheim', county: 'Orange', ab1033OptIn: false, notes: 'Pre-approved plan catalog active under AB 434' },
  { name: 'Sacramento', county: 'Sacramento', ab1033OptIn: false, notes: 'High rental demand near state capital' },
  { name: 'Irvine', county: 'Orange', ab1033OptIn: false, notes: 'Strict HOA guidelines; modular factory builds preferred' },
  { name: 'Oakland', county: 'Alameda', ab1033OptIn: false, notes: 'AB 2533 unpermitted unit legalization surge' }
];

export function getJurisdictionDetails(cityName) {
  const found = JURISDICTIONS.find(j => j.name.toLowerCase() === (cityName || '').toLowerCase());
  return found || { name: cityName || 'California', county: 'California', ab1033OptIn: false, notes: 'California statewide ADU regulations apply (AB 976 active)' };
}
