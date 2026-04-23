function FeedbackMessage({ type = 'default', children }) {
  if (!children) {
    return null
  }

  const className =
    type === 'error'
      ? 'feedback feedback--error'
      : type === 'success'
        ? 'feedback feedback--success'
        : 'feedback'

  return <p className={className}>{children}</p>
}

export default FeedbackMessage
