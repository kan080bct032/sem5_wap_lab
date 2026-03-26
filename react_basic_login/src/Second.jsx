import Sum from './Sum'
import Sub from './Sub'
import Type from './Type'

const Second = () => {
    return (
        <div>
            <h1>Second</h1>
            <Sum
                a={1}
                b={2}
            />

            <Sub
                a={5}
                b={3}
            />
    
        </div>
    )

}

export default Second