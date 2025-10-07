import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Header } from '../components/layout'
import { localSnacks } from '../models/snacks'
import { Button } from '../components/snacks'

export type OrderForm = {
  nome: string
  endereco: string
  numero: string
}

const Restaurante: React.FC = () => {
  const { id } = useParams()
  const [cart, setCart] = useState([
    { id: localSnacks[0].id, name: localSnacks[0].name, price: localSnacks[0].price, imageUrl: localSnacks[0].imageUrl, quantity: 1 }
  ])
  const [form, setForm] = useState<OrderForm>({ nome: '', endereco: '', numero: '' })

  // Carregar carrinho do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('cart')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setCart(parsed)
      } catch {}
    }
  }, [])

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Pedido enviado!\nNome: ${form.nome}\nEndereço: ${form.endereco}, Nº ${form.numero}\nItens: ${cart.map((i) => `${i.name} x${i.quantity}`).join(', ')}\nTotal: R$ ${total.toFixed(2)}`)
  }

  return (
    <>
      <Header>Restaurante {id}</Header>
      <Container>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          <div>
            <h2>Informações de entrega</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12, alignItems: 'center' }}>
              <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: '100%', maxWidth: 420, textAlign: 'center' }}>
                Nome
                <input type="text" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} required style={{ width: '100%' }} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: '100%', maxWidth: 420, textAlign: 'center' }}>
                Endereço
                <input type="text" value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} required style={{ width: '100%' }} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: '100%', maxWidth: 420, textAlign: 'center' }}>
                Número
                <input type="text" value={form.numero} onChange={(e) => setForm({ ...form, numero: e.target.value })} required style={{ width: '100%' }} />
              </label>
              <div style={{ display: 'flex', gap: 8, marginTop: 8, justifyContent: 'center' }}>
                <button type="submit" style={{ background: 'var(--primary)', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 12px' }}>Enviar pedido</button>
                <Button as={Link} to="/" style={{ background: '#888' }}>Voltar para os pedidos</Button>
              </div>
            </form>
          </div>

          <div>
            <h2>Seu carrinho</h2>
            {cart.length === 0 ? (
              <p>Sem itens</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, marginTop: 12 }}>
                {cart.map((item) => (
                  <li key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <img src={item.imageUrl} alt={item.name} width={64} height={64} onError={(e) => ((e.currentTarget.src = '/images/burger_classic.svg'))} />
                    <span>
                      {item.name} x{item.quantity} - R$ {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p>Total: R$ {total.toFixed(2)}</p>
            <Link to="/">Voltar</Link>
          </div>
        </div>
      </Container>
    </>
  )
}

export default Restaurante