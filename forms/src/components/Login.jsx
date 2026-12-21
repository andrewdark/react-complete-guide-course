import { useState } from 'react';

const INITIAL_VALUES = { email: '', password: '' };

export default function Login() {
  const [values, setValues] = useState(INITIAL_VALUES);


  function handleSubmit(event) {
    event.preventDefault();
    console.log("SEND: ", values);
    setValues(INITIAL_VALUES);
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
  }

  function handleInput(identifier, event) {
    const curval = event.target.value;
    console.log("INPUT: ", `{ ${[identifier]} : ${curval} }`);
    setValues((prevState) => ({ ...prevState, [identifier]: curval }));

  }

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" value={values.email} onChange={(event) => handleInput('email', event)} />
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" value={values.password} onChange={(event) => handleInput('password', event)} />
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat" type='reset'>Reset</button>
        <button className="button" type='submit'>Login</button>
      </p>
    </form>
  );
}
