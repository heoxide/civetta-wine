/**
 * Wine product catalogue.
 * `image` is a CSS gradient string used as the card's visual stand-in
 * until real photography is available — swap for an import or URL string.
 */
const wines = [
  {
    id: 1,
    name: 'Ansonica Bianco',
    vintage: '2023',
    type: 'White · Natural',
    badge: 'New Release',
    description:
      'Stone fruit and dried herbs on the nose. Long, saline finish with a whisper of volcanic smoke.',
    price: 28,
    image:
      'linear-gradient(150deg, #F2E0B6 0%, #D4A55A 55%, #A07030 100%)',
  },
  {
    id: 2,
    name: 'Ciliegiolo Rosso',
    vintage: '2022',
    type: 'Red · Organic',
    badge: null,
    description:
      'Wild cherry and crushed violet. Earthy tannins, medium body, bright acidity that lingers.',
    price: 34,
    image:
      'linear-gradient(150deg, #7D2340 0%, #4A1040 55%, #2E0A28 100%)',
  },
  {
    id: 3,
    name: 'Vin Santo Riserva',
    vintage: '2019',
    type: 'Dessert · Aged Oak',
    badge: 'Limited',
    description:
      'Amber in colour. Honey, walnut, and dried fig with a silky, contemplative finish.',
    price: 52,
    image:
      'linear-gradient(150deg, #C97248 0%, #8B4020 55%, #5C2410 100%)',
  },
  {
    id: 4,
    name: 'Rosato di Civetta',
    vintage: '2023',
    type: 'Rosé · Skin-contact',
    badge: null,
    description:
      'Pale copper with pomegranate and crushed strawberry. Textured, dry, and deeply mineral.',
    price: 24,
    image:
      'linear-gradient(150deg, #F4C5A8 0%, #E8956D 55%, #C97248 100%)',
  },
]

export default wines
