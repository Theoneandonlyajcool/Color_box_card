import React, { useState } from "react";
import "./App.css";
import Sign_up from "./Components/Sign_up";
import Login from "./Components/Login";

const App = () => {
  return (
    <div className="App_cont">
      {/* <Sign_up /> */}
      <Login />
    </div>
  );
};

export default App;
