export const img = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`
export const PH = { flying: '1491553895911-0055eca6402d', knit: '1562183241-b937e95585b6' }

export const ZONES = [
  { id: 'base', label: 'Upper' },
  { id: 'toe', label: 'Toe cap' },
  { id: 'heel', label: 'Heel' },
  { id: 'stripe', label: 'Stripes' },
  { id: 'sole', label: 'Midsole' },
  { id: 'laces', label: 'Laces' },
]
export const PALETTE = ['#f3f2ee', '#0d0d0d', '#ff5a1f', '#c8f05a', '#2f5bff', '#e8d5b5', '#8a8f98', '#d7263d', '#1f6f50', '#f5c7d1', '#6b4cff', '#ffd23f']

export const shoes = [
  { id: 'runner-volt', name: 'Runner 01', colorway: 'Volt Night', cat: 'Running', price: 180, isNew: true, colors: { base: '#1a1a1a', toe: '#0d0d0d', heel: '#c8f05a', stripe: '#c8f05a', sole: '#f3f2ee', laces: '#c8f05a' }, sold: [38, 45] },
  { id: 'runner-ember', name: 'Runner 01', colorway: 'Ember', cat: 'Running', price: 180, isNew: true, colors: { base: '#f3f2ee', toe: '#ff5a1f', heel: '#ff5a1f', stripe: '#0d0d0d', sole: '#f3f2ee', laces: '#0d0d0d' }, sold: [42] },
  { id: 'runner-cobalt', name: 'Runner 01', colorway: 'Cobalt', cat: 'Running', price: 175, colors: { base: '#2f5bff', toe: '#1b2f8a', heel: '#f3f2ee', stripe: '#f3f2ee', sole: '#f3f2ee', laces: '#f3f2ee' }, sold: [] },
  { id: 'court-sand', name: 'Court 02', colorway: 'Sand', cat: 'Lifestyle', price: 150, colors: { base: '#e8d5b5', toe: '#d9c29b', heel: '#6b4a2b', stripe: '#6b4a2b', sole: '#f3f2ee', laces: '#e8d5b5' }, sold: [40, 41] },
  { id: 'court-cloud', name: 'Court 02', colorway: 'Cloud', cat: 'Lifestyle', price: 140, colors: { base: '#f3f2ee', toe: '#e9e7e1', heel: '#d9d6cd', stripe: '#8a8f98', sole: '#f3f2ee', laces: '#f3f2ee' }, sold: [] },
  { id: 'trail-moss', name: 'Trail 03', colorway: 'Moss', cat: 'Trail', price: 210, isNew: true, colors: { base: '#1f6f50', toe: '#14382a', heel: '#ffd23f', stripe: '#ffd23f', sole: '#2a2a2a', laces: '#ffd23f' }, sold: [44, 46] },
  { id: 'trail-dusk', name: 'Trail 03', colorway: 'Dusk', cat: 'Trail', price: 210, colors: { base: '#6b4cff', toe: '#2d1f7a', heel: '#ff5a1f', stripe: '#f5c7d1', sole: '#0d0d0d', laces: '#f5c7d1' }, sold: [39] },
  { id: 'court-cherry', name: 'Court 02', colorway: 'Cherry', cat: 'Lifestyle', price: 150, colors: { base: '#f3f2ee', toe: '#d7263d', heel: '#d7263d', stripe: '#d7263d', sole: '#e8d5b5', laces: '#f3f2ee' }, sold: [43] },
]

export const SIZES = [38, 39, 40, 41, 42, 43, 44, 45, 46]
export const CATS = ['Running', 'Lifestyle', 'Trail']

const at = (d, h = 18) => {
  const x = new Date()
  x.setDate(x.getDate() + d)
  x.setHours(h, 0, 0, 0)
  return x
}
export const drops = [
  { id: 'd1', shoe: 'runner-volt', title: 'Runner 01 “Volt Night”', date: at(2), qty: 500 },
  { id: 'd2', shoe: 'trail-dusk', title: 'Trail 03 “Dusk”', date: at(9), qty: 300 },
  { id: 'd3', shoe: 'court-cherry', title: 'Court 02 “Cherry”', date: at(23), qty: 800 },
]

export const tech = [
  ['01', 'Pulse foam', '42% more return than EVA.'],
  ['02', 'Knit upper', 'One piece. Zero seams.'],
  ['03', 'Grip rubber', 'Tested on wet stone.'],
  ['04', 'Carbon plate', 'Full length, for snap.'],
]
