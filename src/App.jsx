import { useState } from 'react'
import './App.css'

function App() {
  const [number, setNumber] = useState('')

  const sumOfDigits = (num) => {
    if (!num || isNaN(num)) return 0
    return num.toString().split('').reduce((sum, digit) => sum + parseInt(digit), 0)
  }

  const handleChange = (e) => {
    setNumber(e.target.value)
  }

  return (
    <div className="app">
      <h1>Sum of Digits Calculator</h1>
      <input
        type="number"
        value={number}
        onChange={handleChange}
        placeholder="Enter a number"
      />
      <p>Sum of digits: {sumOfDigits(number)}</p>
    </div>
  )
}

export default App
