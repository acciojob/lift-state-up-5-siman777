import React from 'react'

const Form = (props) => {
  function handleSubmit(e){
    e.preventDefault();
    props.SetisLoggedIn(true);
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label for="username" >Username</label>
        <input type="text" id="username" required></input>
        <label for="pass">Password</label>
        <input type="password" id="pass" required></input>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Form;
