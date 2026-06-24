import { useState } from 'react'

const Counter = () => {
    const [number, setNumber] = useState(40)
   // let number = 0
    const resta = () => {
        setNumber((prevSate) => prevSate -1)
    }
    const suma = () => {
        setNumber(number + 1)
    }

    console.log(number)
    
    return(
        <>
        <button onClick ={resta}>-</button>
        {number} 
        <button onClick ={suma}>+</button>
        </>
    )

}


export default Counter