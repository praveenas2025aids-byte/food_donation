
import { useState } from "react";                                                                                                               
function Login() {

        const [email, setEmail] = useState("");
        const [password, setPassword] = useState("");
    
    
     function handleSubmit(e) {
        e.preventDefault();
        const data = {  email,password };
        console.log(data);
      }
    return ( 
        <form onSubmit={handleSubmit}>
            
            <label>email </label>
            <input type="email" required id="email" placeholder="Enter your email"   onChange={(e) => setEmail(e.target.value)}/><br/>
            <label >password </label>
            <input type="password" required id ="password" placeholder="Enter your phone no" onChange={(e) => setPassword(e.target.value)}/><br/>
            <button type="submit">Submit</button>
        </form>




     );
}

export default Login;