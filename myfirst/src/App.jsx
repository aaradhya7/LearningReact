import { useState } from 'react'
import viteLogo from '/vite.svg'
import Learn from './learn'


function App() { const [count, setCount] = useState(0)

  return (
    <> // fragment return
    <Learn/>
    <p>hello ji</p>
    </>
  )
}

export default App
