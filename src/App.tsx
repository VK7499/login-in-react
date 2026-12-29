import { useState } from 'react'
import './App.css'

function App() {

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");

  const containEmail = (email: string): boolean => {
    if (!/[@]/.test(email)) {
      alert("@required in Email");
      return false;
    }
    return true;
  }

  const containsCaps = (password: string): boolean => {
    if (!/[A-Z]/.test(password)) {
      alert("Capital letter is required");
      return false;
    }
    return true;
  }

  const containsSmall = (password: string): boolean => {
    if (!/[a-z]/.test(password)) {
      alert("Small letter is required");
      return false;
    }
    return true;
  }

  const containsSpecial = (password: string): boolean => {
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      alert("Special character is required");
      return false;
    }
    return true;
  }
  const containsNum = (password: string): boolean => {
    if (!/[0-9]/.test(password)) {
      alert("Number is required");
      return false;
    }
    return true;
  }

  const containsLen = (password: string): boolean => {
    if (password.length <= 8) {
      alert("Length must be greater than 8 ");
      return false;
    }
    return true;
  }

  const nonContinuousNum = (password: string): boolean => {
    let passNum = password.match(/[0-9]/g);
    if (passNum == null) {
      return true;
    } else {
      for (let i = 1; i < passNum.length; i++) {
        if (Number(passNum[i - 1]) + 1 == Number(passNum[i])) {
          return false;
        }
      }
    } return true;
  }

  const checkpass = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (containsLen(password) && containEmail(email) && containsCaps(password) && containsSmall(password) && containsSpecial(password) && containsNum(password) && !nonContinuousNum(password)) {
      alert("Login Successful");
    }


    // else if(!containsCaps(password)){
    //   return;
    // }
    // else if(!containsSpecial(password)){
    //   return;
    // }
    // else if(!containsNum(password)){
    //   return;
    // }
    // else if(containNonContinuousNum(password)){
    //   alert("Number should not be continuous");
    // }
  }


  //containsSpecial, containsNum,
  return (
    <>
      <div className="main">
        <form onSubmit={checkpass}>
          <div>
            <label htmlFor='email'>Email</label><br></br>
            <input id='email' type='email' placeholder='Enter your email' value={email}
              onChange={(e) => setEmail(e.target.value)}></input>
          </div><br></br>
          <div>
            <label htmlFor='password'>Password</label><br></br>
            <input id='password' value={password} placeholder='Enter your password'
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
