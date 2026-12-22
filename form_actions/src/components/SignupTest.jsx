import { useActionState } from 'react';
import { isEmail, isNotEmpty, isEqualToOtherValue, hasMinLength } from '../util/validation';

const signupAction = (prevFormState, formData) => {
  // 1. Базовий об'єкт (підходить для простих полів)
  // ___або по одному = formData.get('email');
  const data = Object.fromEntries(formData.entries());

  // 2. Група значень з однаковим name (чекбокси, multi-select, кілька файлів)
  const acquisitionChannel = formData.getAll('acquisition'); // string[]

  // Збираємо фінальний об'єкт з урахуванням групи
  const payload = {
    ...data,
    acquisition: null,
    acquisitionChannel,
  };

  console.log("curState: ", {
    error: null,
    values: payload,
  });
  console.log("prevState: ", prevFormState);
  // Повертаємо стан (наприклад, помилку + попередні значення для збереження в інпутах)
  return {
    error: null,
    values: payload,
  };
}

export default function SignupTest() {

  const [formState, formAction, isPending] = useActionState(signupAction, {
    error: null,
    values: {},
  });

  return (
    <form action={formAction}>
      <h2>Welcome on board!</h2>
      <p>We just need a little bit of data from you to get you started 🚀</p>

      <div className="control">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" name="email" />
      </div>

      <div className="control-row">
        <div className="control">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" />
        </div>

        <div className="control">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            id="confirm-password"
            type="password"
            name="confirm-password"
          />
        </div>
      </div>

      <hr />

      <div className="control-row">
        <div className="control">
          <label htmlFor="first-name">First Name</label>
          <input type="text" id="first-name" name="first-name" />
        </div>

        <div className="control">
          <label htmlFor="last-name">Last Name</label>
          <input type="text" id="last-name" name="last-name" />
        </div>
      </div>

      <div className="control">
        <label htmlFor="phone">What best describes your role?</label>
        <select id="role" name="role">
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="employee">Employee</option>
          <option value="founder">Founder</option>
          <option value="other">Other</option>
        </select>
      </div>

      <fieldset>
        <legend>How did you find us?</legend>
        <div className="control">
          <input
            type="checkbox"
            id="google"
            name="acquisition"
            value="google"
          />
          <label htmlFor="google">Google</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="friend"
            name="acquisition"
            value="friend"
          />
          <label htmlFor="friend">Referred by friend</label>
        </div>

        <div className="control">
          <input type="checkbox" id="other" name="acquisition" value="other" />
          <label htmlFor="other">Other</label>
        </div>
      </fieldset>

      <div className="control">
        <label htmlFor="terms-and-conditions">
          <input type="checkbox" id="terms-and-conditions" name="terms" />I
          agree to the terms and conditions
        </label>
      </div>

      <p className="form-actions">
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button className="button">Sign up</button>
      </p>
    </form>
  );
}
