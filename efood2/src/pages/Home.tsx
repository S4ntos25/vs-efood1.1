import React, { useState, useEffect } from 'react'
import { Container, Header } from '../components/layout'
import { localSnacks } from '../models/snacks'
import { Grid, Card, Img, Info, Title, Desc, Price, Actions, Button } from '../components/snacks'
import { Link } from 'react-router-dom'

export type CartItem = {
  id: number
  name: string
  price: number
  imageUrl: string
  quantity: number
}

const Home: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([])

  // Carregar carrinho do localStorage ao iniciar
  useEffect(() => {
    const saved = localStorage.getItem('cart')
    if (saved) {
      try {
        setCart(JSON.parse(saved))
      } catch {}
    }
  }, [])

  // Salvar carrinho no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (id: number) => {
    const snack = localSnacks.find((s) => s.id === id)
    if (!snack) return
    setCart((prev) => {
      const existing = prev.find((p) => p.id === id)
      if (existing) {
        return prev.map((p) => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p))
      }
      return [...prev, { id: snack.id, name: snack.name, price: snack.price, imageUrl: snack.imageUrl, quantity: 1 }]
    })
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <>
      <Header>Efood</Header>
      <Container>
        <Grid>
          {localSnacks.map((snack) => (
            <Card key={snack.id}>
              <Img src={snack.imageUrl} alt={snack.name} onError={(e) => ((e.currentTarget.src = '/images/burger_classic.svg'))} />
              <Info>
                <Title>{snack.name}</Title>
                <Desc>{snack.description}</Desc>
                <Actions>
                  <Price>R$ {snack.price.toFixed(2)}</Price>
                  <Button onClick={() => addToCart(snack.id)}>Adicionar</Button>
                </Actions>
              </Info>
            </Card>
          ))}
        </Grid>

        <div style={{ marginTop: 24 }}>
          <h2>Carrinho</h2>
          {cart.length === 0 ? (
            <p>Seu carrinho está vazio</p>
          ) : (
            <ul>
              {cart.map((item) => (
                <li key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <img src={item.imageUrl} alt={item.name} width={48} height={48} onError={(e) => ((e.currentTarget.src = '/images/burger_classic.svg'))} />
                  <span>
                    {item.name} x{item.quantity} - R$ {(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p>Total: R$ {total.toFixed(2)}</p>
          <Button as={Link} to="/restaurante/1" style={{ marginTop: 16 }}>Finalizar pedido</Button>
        </div>
      </Container>
    </>
  )
}

export default Home