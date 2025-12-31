import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";
const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSignup=async(e)=>{
    e.preventDefaul();
    const req =await axios.post("http://localhost:3001/signup",{
    username:username,
    email:email,
    password:password,
  })
  console.log(req);
  console.log(req.data);
  console.log(req.data,isSignup,req.data.message);
  const isSignup=req.data.isSignup;
  if(isSignup)
  {
    alert(req.data.message)
    Navigate('/login')
  }
  else{
    alert("signup failed")
  }
}
  return (
    <section>
      <form on Submit={handleSignup}>
        <label htmlFor="username">username:</label>
        <input
          type="text"
          id="username"
          name="username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <br />
        <label htmlFor="email">email id:</label>
        <input
          type="email"
          id="email"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <br />
        <input
          type="password"
          id="password"
          name="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <br />
        <button>Submit</button>
      </form>
      <p>
        already have acc? <Link to="/Login">Login </Link>
      </p>
    </section>
  );
};
export default Register;
