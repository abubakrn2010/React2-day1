import React from "react"

const A = React.memo(() => {
    console.log('A Re-Render')
  return (
    <div>
      Salom
    </div>
  )
})

export default A
