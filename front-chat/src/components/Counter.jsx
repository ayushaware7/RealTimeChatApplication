import { useState } from 'react'
 

const Counter = () =>{
    const [value,setValue] = useState(0)
    return (
      <div>
        <div className='min-h-screen border flex items-center justify-center'>
            <button className='border px-3 rounded-2xl bg-red-700'
                    onClick={() => setValue(value-1)}>
                Chota karo! 
            </button>
            <div className='font-bold px-3'>{value}</div>
            <button className='border px-3 rounded-2xl bg-green-400'
                    onClick={() => setValue(value+1)}>
                Bada Karo
            </button>
        </div>
      </div>
    )
}


export default Counter