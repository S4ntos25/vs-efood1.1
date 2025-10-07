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
    description: 'Hambúrguer clássico com alface, tomate, queijo e maionese da casa. Pão macio e carne suculenta.',
    price: 24.9,
    imageUrl: 'https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Burger Brioche & Bacon',
    description: 'Burger no pão brioche, cheddar derretido e bacon crocante. Finalizado com molho especial.',
    price: 29.9,
    imageUrl: 'https://images.unsplash.com/photo-1606755962773-a82da7c6c180?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Sanduíche Artesanal',
    description: 'Sanduíche artesanal com rúcula, tomate seco e molho de ervas. Leve e saboroso.',
    price: 21.5,
    imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679c6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Sanduíche com Molho Branco',
    description: 'Sanduíche com molho branco cremoso, frango desfiado e queijo. Toque de especiarias.',
    price: 22.9,
    imageUrl: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    name: 'Cookies',
    description: 'Cookies de baunilha com gotas de chocolate. Crocantes por fora e macios por dentro.',
    price: 12.0,
    imageUrl: 'https://images.unsplash.com/photo-1594759209375-42a721a715eb?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: 'Double Cheese Burger',
    description: 'Duplo hambúrguer com cheddar, cebola caramelizada e molho da casa.',
    price: 34.9,
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 7,
    name: 'BBQ Burger',
    description: 'Burger com molho barbecue, bacon e queijo prato no pão especial.',
    price: 32.5,
    imageUrl: 'https://images.unsplash.com/photo-1612872087720-badb00fe1b1c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 8,
    name: 'Veggie Burger',
    description: 'Hambúrguer vegetariano de grão-de-bico com salada fresca e molho tahine.',
    price: 27.9,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 9,
    name: 'Chicken Sandwich',
    description: 'Sanduíche de frango crocante com maionese temperada e alface.',
    price: 24.0,
    imageUrl: 'https://images.unsplash.com/photo-1597800070510-08fa89f7aa21?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 10,
    name: 'Club Sandwich',
    description: 'Sanduíche clássico com peito de peru, bacon, tomate e maionese.',
    price: 26.0,
    imageUrl: 'https://images.unsplash.com/photo-1617191517009-5fa853fb33a3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 11,
    name: 'Brownie',
    description: 'Brownie de chocolate meio amargo com cobertura de ganache.',
    price: 14.9,
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6cf7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 12,
    name: 'Milkshake de Morango',
    description: 'Milkshake cremoso de morango, finalizado com chantilly.',
    price: 18.9,
    imageUrl: 'https://images.unsplash.com/photo-1559050016-5b0b0d5f7bba?auto=format&fit=crop&w=800&q=80'
  }
]