import { useEffect, useState } from "react"

const SimpleCounter = () =>{
    const [counter, setCounter] = useState(0)

    useEffect(()=>{
        let interval = setInterval(()=>{
            setCounter(counter + 1)
        },1000);

        return ()=> clearInterval(interval)
    },[counter])

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-12 col-md-6 p-3 d-flex justify-content-center bg-dark text-white number-clock">
                    <div><i class="fa-regular fa-clock"></i></div>
                    <div>{Math.floor((counter / 100000) % 10)}</div>
                    <div>{Math.floor((counter / 10000) % 10)}</div>
                    <div>{Math.floor((counter / 1000) % 10)}</div>
                    <div>{Math.floor((counter / 100) % 10)}</div>
                    <div>{Math.floor((counter / 10) % 10)}</div>
                    <div>{Math.floor((counter / 1) % 10)}</div>
                </div>
            </div>
        </div>
    )
}

export default SimpleCounter
