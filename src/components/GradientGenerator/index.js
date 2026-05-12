import {Component} from 'react'

import GradientDirectionItem from '../GradientDirectionItem'

import {
  AppContainer,
  ResponsiveContainer,
  Heading,
  Description,
  DirectionList,
  ColorContainer,
  ColorInput,
  ColorValue,
  GenerateButton,
  InputsContainer,
} from './styledComponents'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'left', displayText: 'Left'},
]

class GradientGenerator extends Component {
  state = {
    direction: gradientDirectionsList[0].value,
    color1: '#8ae323',
    color2: '#014f7b',
    activeGradient: 'linear-gradient(to top, #8ae323, #014f7b)',
  }

  onChangeColor1 = event => {
    this.setState({color1: event.target.value})
  }

  onChangeColor2 = event => {
    this.setState({color2: event.target.value})
  }

  onClickDirection = value => {
    this.setState({direction: value})
  }

  onGenerateGradient = () => {
    const {direction, color1, color2} = this.state

    this.setState({
      activeGradient: `linear-gradient(to ${direction}, ${color1}, ${color2})`,
    })
  }

  render() {
    const {direction, color1, color2, activeGradient} = this.state

    return (
      <AppContainer data-testid="gradientGenerator" bgGradient={activeGradient}>
        <ResponsiveContainer>
          <Heading>Generate a CSS Color Gradient</Heading>

          <Description>Choose Direction</Description>

          <DirectionList>
            {gradientDirectionsList.map(eachItem => (
              <GradientDirectionItem
                key={eachItem.directionId}
                details={eachItem}
                isActive={direction === eachItem.value}
                onClickDirection={this.onClickDirection}
              />
            ))}
          </DirectionList>

          <Description>Pick the Colors</Description>

          <InputsContainer>
            <ColorContainer>
              <ColorValue>{color1}</ColorValue>

              <ColorInput
                type="color"
                value={color1}
                onChange={this.onChangeColor1}
              />
            </ColorContainer>

            <ColorContainer>
              <ColorValue>{color2}</ColorValue>

              <ColorInput
                type="color"
                value={color2}
                onChange={this.onChangeColor2}
              />
            </ColorContainer>
          </InputsContainer>

          <GenerateButton type="button" onClick={this.onGenerateGradient}>
            Generate
          </GenerateButton>
        </ResponsiveContainer>
      </AppContainer>
    )
  }
}

export default GradientGenerator
