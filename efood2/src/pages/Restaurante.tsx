import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Header } from '../components/layout'
import { localSnacks } from '../models/snacks'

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

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Pedido enviado!\nNome: ${form.nome}\nEndereço: ${form.endereco}, Nº ${form.numero}\nTotal: R$ ${total.toFixed(2)}`)
  }

  return (
    <>
      <Header>Restaurante {id}</Header>
      <Container>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          <div>
            <h2>Informações de entrega</h2>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
              <label>
                Nome
                <input type="text" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} required />
              </label>
              <label>
                Endereço
                <input type="text" value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} required />
              </label>
              <label>
                Número
                <input type="text" value={form.numero} onChange={(e) => setForm({ ...form, numero: e.target.value })} required />
              </label>
              <button type="submit" style={{ background: 'var(--primary)', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 12px' }}>Enviar pedido</button>
            </form>
          </div>

          <div>
            <h2>Seu carrinho</h2>
            {cart.length === 0 ? (
              <p>Sem itens</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {cart.map((item) => (
                  <li key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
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