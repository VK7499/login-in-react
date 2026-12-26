import { useState } from 'react'
import './App.css'

function App() {
 
  let [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  let containsCaps : (password:string) =>boolean;
  containsCaps = (password)=>{
    return /[A-Z]/.test(password);
  }
  const checkpass = () =>{
    const len = password.length;

    if(len <= 8 && containsCaps(password)){ 
      alert("invalid password");
    }
  }
 
  
  //containsSpecial, containsNum,
  return (
    <>
    <div className="main">
      <form onSubmit={checkpass}>
        <div>
          <label htmlFor='email'>Email</label><br></br>
          <input id='email' type='email' placeholder='Enter your email'></input>
        </div><br></br>
        <div>
          <label htmlFor='password'>Password</label><br></br>
          <input id='password' value={password}  placeholder='Enter your password' 
          type={showPassword ? "text" : "password"}

          onChange={(e) => setPassword(e.target.value)}></input>
        </div><br></br>
        <div>
          <input type='checkbox' id='check' 
           checked={showPassword}
           onChange={(e) => setShowPassword(e.target.checked)}></input>
          <label htmlFor='check'>Show Password</label><br></br><br></br>
          <button type='submit' >Login</button>
        </div>
      </form>
    </div>

    </>
  )
}

export default App
