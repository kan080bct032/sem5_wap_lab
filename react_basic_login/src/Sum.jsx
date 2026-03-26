import React,{useState} from "react"

const Sum = ({a,b}) => {

    const [result,setSum] = useState('')
     
    const sum = () =>
     {
        setSum(a+b);
     }


    return (
        <div>
            <button onClick={() => sum()} >
                click to get sum
            </button>
            <h3>The sum of a+b is {result}</h3>
        </div>
    )

}

export default Sum