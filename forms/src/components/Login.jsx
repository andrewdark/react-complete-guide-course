import { useState } from 'react';
import Input from './Input';

const INITIAL_VALUES = { email: '', password: '' };
const INITIAL_DID_EDIT = { email: false, password: false };

export default function Login() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [didEdit, setDidEdit] = useState(INITIAL_DID_EDIT);

  let emailIsInvalid = didEdit.email && (values.email.includes(' ') || !values.email.includes('@') || values.email.length < 6);
  const passwordIsInvalid = didEdit.password && values.password.trim().length < 6;

  function handleSubmit(event) {
    event.preventDefault();

    emailIsInvalid = values.email.includes(' ') || !values.email.includes('@') || values.email.length < 6;
    if (emailIsInvalid) {
      handleInputBlur('email');
      console.log("Validation failed: ", emailIsInvalid);
      return;
    }

    console.log("SEND: ", values);
    handleReset();
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setDidEdit(INITIAL_DID_EDIT);
  }

  function handleInputChange(identifier, event) {
    const curval = event.target.value;
    // console.log("INPUT: ", `{ ${[identifier]} : ${curval} }`);
    setValues((prevState) => ({ ...prevState, [identifier]: curval }));

    setDidEdit((prevEdit) => ({
      ...prevEdit,
      [identifier]: false,
    }));

  }

  function handleInputBlur(identifier) {
    setDidEdit((prevEdit) => ({
      ...prevEdit,
      [identifier]: true,
    }));
  }

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" value={values.email} onBlur={() => handleInputBlur('email')} onChange={(event) => handleInputChange('email', event)} required minLength={6} />
          <div className='control-error'>{emailIsInvalid && <p>OLOLO!</p>}</div>
        </div>

        <Input
          label="Password"
          id="password"
          type="password"
          name="password"
          onChange={(event) =>
            handleInputChange('password', event)
          }
          onBlur={() => handleInputBlur('password')}
          value={values.password}
          error={passwordIsInvalid && 'Please enter a valid password!'}
        />
      </div>

      <p className="form-actions">
        <button className="button button-flat" type='reset'>Reset</button>
        <button className="button" type='submit'>Login</button>
      </p>
    </form>
  );
}
