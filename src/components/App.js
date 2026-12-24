
import React, { useState } from "react";
import './../styles/App.css';
import Form from "./Form";

const App = () => {
  const [isLoggedIn,SetisLoggedIn]=useState(false);
  return (
    <div>
      {isLoggedIn && <h2>You are logged in!</h2>}
        {!isLoggedIn && <Form SetisLoggedIn={SetisLoggedIn} isLoggedIn={isLoggedIn}/>}
    </div>
  )
}

export default App
