import FeedbackMessage from './FeedbackMessage'

function LoadingState({ message }) {
  return (
    <div className="panel">
      <FeedbackMessage>{message}</FeedbackMessage>
    </div>
  )
}

export default LoadingState
