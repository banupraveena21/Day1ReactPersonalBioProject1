import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Bio from './components/bio'
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <div className="bg-gray-100 min-h-screen flex items-center justify-center">
      <Bio 
        name="Banu Praveena"
        age={33}
        bio="I’m a frontend developer who loves building responsive web applications and exploring new technologies." 
      />
    </div>
    </>
  )
}

export default App;
