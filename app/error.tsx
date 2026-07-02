"use client"

const Error = ({error, unstable_retry}) => {
  return (
    <div>
        An error occurred.. {error.message}
        <button onClick={unstable_retry}>Retry</button>
    </div>
  )
}

export default Error