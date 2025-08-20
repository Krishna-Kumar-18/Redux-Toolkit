import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './features/counter/counterSlice';

const App = () => {

  const count = useSelector((state) => state.counter.value)

  const dispatch = useDispatch();

  const [amount, setAmount] = useState();

  const handleIncrement = () => {
    dispatch(increment())
  }

  const handleDecrement = () => {
    dispatch(decrement())
  }

  const handleAmount = () => {
    dispatch(incrementByAmount(amount))
  }

  const handleReset = () => {
    dispatch(reset())
  }


  return (
    <>
      <div className='h-screen flex justify-center items-center'>
        <div className='flex flex-col items-center space-y-18'>
          <input type="Number" placeholder='Enter the number' value={amount} onChange={(e) => setAmount(e.target.value)} className='border-1 p-4 rounded-xl '/>
          <button onClick={handleAmount} className='text-2xl border-1 p-4 rounded-2xl transform transition hover:scale-105 active:scale-110 cursor-pointer'>IncrementByAmount</button>
          <button onClick={handleIncrement} className='text-2xl border-1 p-4 rounded-2xl transform transition hover:scale-105 active:scale-110 cursor-pointer'>Increment</button>
          <h1 className='text-4xl'>Count : {count}</h1>
          <button onClick={handleDecrement} className='text-2xl border-1 p-4 rounded-2xl transform transition hover:scale-105 active:scale-110 cursor-pointer'>Decrement</button>
          <button onClick={handleReset} className='text-2xl border-1 p-4 rounded-2xl transform transition hover:scale-105 active:scale-110 cursor-pointer'>Reset</button>
        </div>
      </div>
    </>
  )
}

export default App