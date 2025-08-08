import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [count, setCount] = useState(0);

  function incremnet() {
    setCount(count + 1);
  }
  function incremnet_5() {
    setCount(count + 5);
  }
  function decremnet() {
    if (count !== 0) {
      setCount(count - 1);
    }
    return
  }
  function decremnet_5() {
    if (count >= 5) {
      setCount(count - 5);
    }
    else {
      setCount(0)
    }
  }

  function reset_btn() {
    setCount(0)
  }
  return (
    <>
      <h1>Counter</h1>
      <h1>{count}</h1>
      <button className="fancy-btn" onClick={incremnet}>Incremnet</button>
      <button className="fancy-btn" onClick={decremnet}>Decremnet</button>
      <button className="fancy-btn" onClick={incremnet_5}>Incremnet By 5</button>
      <button className="fancy-btn" onClick={decremnet_5}>Decremnet By 5</button>
      <button className="fancy-btn" onClick={reset_btn}>Reset</button>
    </>
  )
}

export default App
