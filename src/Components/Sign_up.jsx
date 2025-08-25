import React from "react";
import { useState } from "react";
import "../Styles/Sign_up.css";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const Sign_up = () => {
  const [firstName, SetfirstName] = useState("");
  const [lastName, SetlastName] = useState("");
  const [email, Setemail] = useState("");
  const [psw, Setpsw] = useState("");
  const [C_psw, SetC_psw] = useState("");

  //   Eye usesate

  const [psw_eye, Setpsw_eye] = useState(true);
  const [C_psw_eye, SetC_psw_eye] = useState(true);

  const Values = () => {
    console.log(firstName);
    console.log(lastName);
    console.log(email);
    console.log(psw);
    console.log(C_psw);
  };
  return (
    <div className="Signup_cont">
      <div className="Signup_child">
        <div className="Text_cont">
          <h1>Sign Up</h1>
          <p>Create an account</p>
        </div>
        <form action="submit" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Enter your First name"
            value={firstName}
            className="inputs"
            required
            onChange={(e) => SetfirstName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter your last name"
            value={lastName}
            className="inputs"
            required
            onChange={(e) => SetlastName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter your Email"
            value={email}
            required
            className="inputs"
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

          <div className="input_cont">
            <input
              type={C_psw_eye ? "password" : "text"}
              placeholder="Enter your Confirm password"
              value={C_psw}
              required
              onChange={(e) => SetC_psw(e.target.value)}
            />

            <div className="eye_icon">
              {C_psw_eye ? (
                <IoMdEyeOff onClick={() => SetC_psw_eye(!C_psw_eye)} />
              ) : (
                <IoMdEye onClick={() => SetC_psw_eye(!C_psw_eye)} />
              )}
            </div>
          </div>

          <button onClick={Values} className="form_btn">
            Click me
          </button>
        </form>
      </div>
    </div>
  );
};

export default Sign_up;
