import React from 'react'
import { useParams } from 'react-router-dom'

const Restaurante: React.FC = () => {
  const { id } = useParams()
  return <div>Restaurante {id}</div>
}

export default Restaurante