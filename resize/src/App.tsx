import { useState } from 'react'
import useWindowSize from './windowResize.tsx'
function App() {
  const {height,width}= useWindowSize()

  return (
    <div>
     <p>width:{width}</p>
     <p>height:{height}</p>
    </div>
  )
}

export default App
