import React,{useState} from "react"

const Sub = ({a,b}) => {

    const [result,setSum] = useState('')
     
    const sub = () =>
     {
        setSum(a-b);
     }


    return (
        <div>
            <button onClick={() => sub()} >
                click to get sub
            </button>
            <h3>The sub of a-b is {result}</h3>
        </div>
    )

}

export default Sub  