// Write your code here
import {DirectionButtonItem, DirectionButton} from './styledComponents'

const GradientDirectionItem = props => {
  const {details, isActive, onClickDirection} = props
  const {value, displayText} = details

  const onClickButton = () => {
    onClickDirection(value)
  }

  return (
    <DirectionButtonItem>
      <DirectionButton
        type="button"
        isActive={isActive}
        onClick={onClickButton}
      >
        {displayText}
      </DirectionButton>
    </DirectionButtonItem>
  )
}

export default GradientDirectionItem
