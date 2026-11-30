import { CntContext } from '@/App'
import { useContext } from 'react'

const C = () => {
    const value=useContext(CntContext)
  return (
    <div>
      <h1>
        {value}
      </h1>
    </div>
  )
}

export default C
