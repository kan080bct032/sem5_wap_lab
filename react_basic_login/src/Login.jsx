    import Type from "./Type";
    import {useState} from "react";



    const Login = () => {

        const[email,setEmail] = useState('');
        const[password,setPassword] = useState('');

        const show = () => {
            const status = document.getElementById("status");
            status.innerHTML = `
                Email: ${email} <br />
                Password: ${password}
            `;
        };



        return (
            <div>
                <h1>Login Page</h1>
                <label>Email:</label>
                <Type
                    type={"email"}
                    onChange={setEmail}
    
                />
                <br />
                <label>Password:</label>
                <Type
                    type={"password"}
                    onChange={setPassword}
        
                />
                <br />

                <button onClick={() => show()} >Login</button>
                
                <br />

                <label >Status:</label>
                
                <h3 id="status">
                </h3>
            </div>
        )

    }




    export default Login