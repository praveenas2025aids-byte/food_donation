import { useState } from "react";


function Register() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


 function handleSubmit(e) {
    e.preventDefault();
    const data = { name, email, phone, password };
    console.log(data);
  }



    return ( 
        <form onSubmit={handleSubmit}>
            <label>name </label>
            <input type ="text" required id ="name" placeholder=" Enter your name"  onChange={(e) => setPhone(e.target.value)}/><br/>
            <label>email </label>
            <input type="email" required id="email" placeholder="Enter your email"   onChange={(e) => setEmail(e.target.value)}/><br/>
            <label>phone </label>
            <input type="tel" required id ="phone" placeholder="Enter your phone no" onChange={(e) => setPhone(e.target.value)}/><br/>
            <label >password </label>
            <input type="password" required id ="password" placeholder="Enter your phone no" onChange={(e) => setPassword(e.target.value)}/><br/>
            <button type="submit">Submit</button>
        </form>




     );
}

export default Register;