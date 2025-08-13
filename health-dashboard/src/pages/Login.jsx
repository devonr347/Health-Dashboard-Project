import React, { useState } from 'react';


function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    console.log('Email:', email);
    console.log('Password:', password);
  }

  function handleEmail(event) {
    setEmail(event.target.value);
    console.log('Email input:', event.target.value);
  }

  function handlePassword(event) {
    setPassword(event.target.value);
    console.log('Password input:', event.target.value);
  }

  return (
    <div className="login-page">
      {/* Logo Bar */}
      <header className="logo-bar">
        <div className="logo">
       L
  <svg xmlns="http://www.w3.org/2000/svg" 
       fill="#0ea5e9" 
       viewBox="0 0 24 24" 
       stroke-width="1.5" 
       stroke="currentColor" 
       class="logo-icon">
    <path stroke-linecap="round" stroke-linejoin="round" 
          d="M12 21a8.25 8.25 0 008.25-8.25c0-3.91-2.86-7.16-5.65-9.36a1.75 1.75 0 00-2.2 0C8.61 5.59 5.75 8.84 5.75 12.75A8.25 8.25 0 0012 21z" />
  </svg>
  get
        </div>
      </header>

      {/* Form */}
      
      <main className='form-container'>
      <h3 className="subheading">
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap"
          rel="stylesheet"
        />
        Start your journey
      </h3>
      <h1 className="form-title">Sign in to Loget</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={handleEmail}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={handlePassword}
        />
        <br />
        <button type="submit">Sign in</button>
      </form>

      <p className="switch-auth">
        Don’t have an account? <a href="/signup" style={{ color: '#0ea5e9' }}>Sign up</a>
      </p>
      </main>
    </div>
  );
}

export default Login;