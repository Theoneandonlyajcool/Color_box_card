import React from "react";
import { useState } from "react";
import "../Styles/Login.css";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const Login = () => {
  const [email, Setemail] = useState("");
  const [psw, Setpsw] = useState("");

  //   Eye usesate

  const [psw_eye, Setpsw_eye] = useState(true);
  const [C_psw_eye, SetC_psw_eye] = useState(true);

  const Values = () => {
    console.log(email);
    console.log(psw);
  };

  return (
    <div className="Login_cont">
      <div className="Login_child">
        <div className="Login_text">
          <h1>Sign Up</h1>
          <p>Create an account</p>
        </div>
        <form action="submit" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Enter your Email"
            value={email}
            required
            className="email_input"
            onChange={(e) => Setemail(e.target.value)}
          />

          <div className="input_cont">
            <input
              type={psw_eye ? "password" : "text"}
              placeholder="Enter your password"
              value={psw}
              required
              onChange={(e) => Setpsw(e.target.value)}
            />

            <div className="eye_icon">
              {psw_eye ? (
                <IoMdEyeOff onClick={() => Setpsw_eye(!psw_eye)} />
              ) : (
                <IoMdEye onClick={() => Setpsw_eye(!psw_eye)} />
              )}
            </div>
          </div>

          <button onClick={Values} className="form_btn">
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
