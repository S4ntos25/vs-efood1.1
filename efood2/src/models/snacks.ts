export type SnackItem = {
  id: number
  name: string
  description: string
  price: number
  imageUrl: string
}

export const localSnacks: SnackItem[] = [
  {
    id: 1,
    name: 'Burger Classic',
    description: 'Burger clássico com alface, tomate e queijo',
    price: 24.9,
    imageUrl: '/images/burger_classic.svg'
  },
  {
    id: 2,
    name: 'Burger Dark',
    description: 'Burger no pão brioche com cheddar e bacon',
    price: 29.9,
    imageUrl: '/images/burger_dark.svg'
  },
  {
    id: 3,
    name: 'Sandwich 1',
    description: 'Sanduíche artesanal com rúcula e molho especial',
    price: 21.5,
    imageUrl: '/images/sandwich1.svg'
  },
  {
    id: 4,
    name: 'Sandwich 2 (White Sauce)',
    description: 'Sanduíche com molho branco e especiarias',
    price: 22.9,
    imageUrl: '/images/sandwich2.svg'
  },
  {
    id: 5,
    name: 'Cookies',
    description: 'Cookies de baunilha com confeitos coloridos',
    price: 12.0,
    imageUrl: '/images/cookies.svg'
  }
]