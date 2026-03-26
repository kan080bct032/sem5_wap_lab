
const Login = ({type, onChange}) => {

    return (
        <div>
            <input type={type} 
            onChange={(e) => onChange(e.target.value)}
            />
        </div>
    )

}

export default Login