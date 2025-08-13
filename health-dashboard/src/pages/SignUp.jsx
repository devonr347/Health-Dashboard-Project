import React, { useState } from 'react';


function SignUp() {
 const [name, setName] = useState('');
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');


 function handleSubmit(event) {
   event.preventDefault();
   console.log('Name:', name);
   console.log('Email:', email);
   console.log('Password:', password);
 }

 function handleName(event) {
    setName(event.target.value);
    console.log('Name input:', event.target.value);
 }  

 function handleEmail(event) {
      setEmail(event.target.value);
      console.log('Email input:', event.target.value);
 }

 function handlePassword(event) {
    setPassword(event.target.value);
    console.log('Password input:', event.target.value);
 }

 

 return(
    <div>
      <h1>Sign up now</h1>
      <p>Create a free account</p>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Name:
            <input type="text" value={name} onChange={handleName} />
          </label>
        </div>
        <div>
          <label>
            Email:
            <input type="email" value={email} onChange={handleEmail} />
          </label>
        </div>
        <div>
          <label>
            Password:
            <input type="password" value={password} onChange={handlePassword} />
          </label>
        </div>
        <button type="submit">Sign Up</button>
      </form>
    </div>
 )
}
export default SignUp;