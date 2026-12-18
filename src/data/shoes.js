export const img = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`
export const PH = {
  profile: '1586556694812-fdae68467216',
  knit: '1562183241-b937e95585b6',
  trail: '1580058572462-98e2c0e0e2f0',
  trail2: '1696964904681-7ae16f82ceef',
  run: '1759674861540-afed9f86f94a',
  run2: '1758506971683-c080e6f16ce9',
  forest: '1711466067057-d1bd10183924',
  detail: '1680146155176-a0bd3f1ad95c',
  shelf: '1584609226397-de5612afdfea',
}
export const srcSet = (id) => [480, 800, 1200, 1600].map((w) => `${img(id, w)} ${w}w`).join(', ')
export const byId = (id) => shoes.find((s) => s.id === id)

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
  { id: 'court-sand', name: 'Court 02', colorway: 'Sand', cat: 'Court', price: 150, isNew: true, img: '1603808033192-082d6919d3e1', gallery: ['1603808033176-9d134e6f2c74', '1680146155176-a0bd3f1ad95c'], tint: '#e98a3c', colors: { base: '#f3f2ee', toe: '#d9b48f', heel: '#d9b48f', stripe: '#ff7a2f', sole: '#f3f2ee', laces: '#f3f2ee' }, sold: [40, 41] },
  { id: 'runner-prism', name: 'Runner 01', colorway: 'Prism', cat: 'Running', price: 180, isNew: true, img: '1560769629-975ec94e6a86', gallery: [], tint: '#9fd8c8', colors: { base: '#ece6da', toe: '#9fd8c8', heel: '#d7263d', stripe: '#6b4cff', sole: '#f3f2ee', laces: '#d7263d' }, sold: [38, 45] },
  { id: 'court-gum', name: 'Court 02', colorway: 'Chalk Gum', cat: 'Court', price: 140, img: '1727061180303-d91cdeca6f9c', gallery: [], tint: '#b8763e', colors: { base: '#ece8df', toe: '#ece8df', heel: '#f3f2ee', stripe: '#e2ddd2', sole: '#b8763e', laces: '#ece8df' }, sold: [] },
  { id: 'runner-cloud', name: 'Runner 01', colorway: 'Cloud', cat: 'Running', price: 175, img: '1756707235708-01aa79b8bf51', gallery: [], tint: '#8a8f98', colors: { base: '#d9dbdf', toe: '#8a8f98', heel: '#2a2a2a', stripe: '#ff5a1f', sole: '#f3f2ee', laces: '#f3f2ee' }, sold: [42] },
  { id: 'knit-mint', name: 'Knit 04', colorway: 'Mint', cat: 'Lifestyle', price: 120, isNew: true, img: '1601731597613-74130df0e01d', gallery: [], tint: '#7cc9bd', colors: { base: '#9fe0d6', toe: '#9fe0d6', heel: '#7cc9bd', stripe: '#e9f7f4', sole: '#f3f2ee', laces: '#e9f7f4' }, sold: [44, 46] },
  { id: 'court-blush', name: 'Court 02', colorway: 'Blush', cat: 'Court', price: 150, img: '1622760808027-095ea611f657', gallery: [], tint: '#f2c9b8', colors: { base: '#f3f2ee', toe: '#f3f2ee', heel: '#f2c9b8', stripe: '#f2c9b8', sole: '#f3f2ee', laces: '#f3f2ee' }, sold: [39] },
  { id: 'suede-olive', name: 'Suede 05', colorway: 'Olive', cat: 'Lifestyle', price: 165, img: '1584609226397-de5612afdfea', gallery: [], tint: '#6e6a3f', colors: { base: '#6e6a3f', toe: '#6e6a3f', heel: '#5b5833', stripe: '#5b5833', sole: '#f3f2ee', laces: '#f3f2ee' }, sold: [43] },
  { id: 'weave-tan', name: 'Weave 06', colorway: 'Tobacco', cat: 'Lifestyle', price: 190, img: '1651646183508-ba6906fb8726', gallery: [], tint: '#b9783f', colors: { base: '#b9783f', toe: '#b9783f', heel: '#a0632f', stripe: '#a0632f', sole: '#f3f2ee', laces: '#b9783f' }, sold: [] },
]

export const SIZES = [38, 39, 40, 41, 42, 43, 44, 45, 46]
export const CATS = ['Running', 'Court', 'Lifestyle']

const at = (d, h = 18) => {
  const x = new Date()
  x.setDate(x.getDate() + d)
  x.setHours(h, 0, 0, 0)
  return x
}
export const drops = [
  { id: 'd1', shoe: 'runner-prism', title: 'Runner 01 “Prism”', date: at(2), qty: 500 },
  { id: 'd2', shoe: 'knit-mint', title: 'Knit 04 “Mint”', date: at(9), qty: 300 },
  { id: 'd3', shoe: 'weave-tan', title: 'Weave 06 “Tobacco”', date: at(23), qty: 800 },
]

export const tech = [
  ['01', 'Pulse foam', '42% more return than EVA.'],
  ['02', 'Knit upper', 'One piece. Zero seams.'],
  ['03', 'Grip rubber', 'Tested on wet stone.'],
  ['04', 'Carbon plate', 'Full length, for snap.'],
]
