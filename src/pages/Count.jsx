import { useState, useEffect } from "react"
const Count = () => {
    const [count, setCount] = useState(0)
    const [toggle, setToggle] = useState(false)
    useEffect(() => {
    const handleClick = () => {
        setCount(count + 1)
        console.log(count)
    }
    handleClick()
  }, [toggle])

  const triggerUseEffect = ()=> {
    // if (toggle === false) {
    //     setToggle(true)
    // } else {
    //     setToggle(false)
    // }

    {toggle? setToggle(false): setToggle(true)}

    console.log(toggle)
  }

    return (
        <div>
        <p>{count}</p>
        <button onClick={triggerUseEffect} >Trigger useEffect</button>
        </div>
    )
}
export default Count
