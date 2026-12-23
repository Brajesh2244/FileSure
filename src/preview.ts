// Static layout copy from the reviewed Phase 2 worksheet.
// Replace this module with the validated view model in the data phase.
export const preview = {
  company: 'Tarangini Packaging',
  suffix: 'Private Limited',
  incorporationFiled: '11 Jul 2016',
  period: 'FY 2016–17 to 2024–25',
  latest: 'FY 2024–25',
  opening: 'Tarangini reported a loss in its first year. By FY 2024–25, it recorded its highest revenue and profit in the available accounts.',
  metrics: [
    { label: 'Revenue', value: '₹11.25', unit: 'Cr', icon: 'wallet' },
    { label: 'Profit', value: '₹1.02', unit: 'Cr', icon: 'rupee' },
    { label: 'Profit margin', value: '9.10%', icon: 'percent' },
    { label: 'Years reported', value: '8', unit: 'of 9', icon: 'calendar' },
  ],
  journey: 'After two profitable years, Tarangini reported a loss in FY 2019–20. Its next available accounts show a return to profit in FY 2021–22.',
  quality: 'Accounts for FY 2020–21 are missing. The revenue unit in FY 2023–24 also needs checking before comparing growth.',
  sources: '19 records across 18 filing IDs',
} as const
