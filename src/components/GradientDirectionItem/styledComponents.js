// Style your elements here
import styled from 'styled-components'

export const DirectionButtonItem = styled.li`
  list-style-type: none;
  margin-right: 10px;
`

export const DirectionButton = styled.button`
  background-color: ${props => (props.isActive ? '#ffffff' : '#ededed82')};
  color: #1e293b;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  cursor: pointer;
  opacity: ${props => (props.isActive ? 1 : 0.5)};
  font-weight: 500;
`
