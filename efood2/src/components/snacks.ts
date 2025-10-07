import styled from 'styled-components'

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 24px;
  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

export const Card = styled.div`
  background: #fff;
  border: 1px solid var(--primary);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`

export const Img = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
`

export const Info = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const Title = styled.h3`
  font-size: 16px;
  color: var(--text);
`

export const Desc = styled.p`
  font-size: 14px;
  color: var(--text);
  opacity: 0.8;
`

export const Price = styled.span`
  font-weight: bold;
  color: var(--primary);
`

export const Actions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
`

export const Button = styled.button`
  background: var(--primary);
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 8px 12px;
  cursor: pointer;
`