// Style your elements here
import styled from 'styled-components'

export const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: ${props => props.bgGradient};
`

export const ResponsiveContainer = styled.div`
  width: 90%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Heading = styled.h1`
  color: #ffffff;
  font-family: 'Roboto';
  text-align: center;
`

export const Description = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 20px;
`

export const DirectionList = styled.ul`
  display: flex;
  padding-left: 0;
`

export const InputsContainer = styled.div`
  display: flex;
  width: 300px;
  justify-content: space-between;
`

export const ColorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const ColorValue = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
`

export const ColorInput = styled.input`
  width: 80px;
  height: 40px;
  border: none;
  outline: none;
  background-color: transparent;
`

export const GenerateButton = styled.button`
  background-color: #00c9b7;
  color: #1e293b;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  margin-top: 20px;
  cursor: pointer;
  font-weight: bold;
`
