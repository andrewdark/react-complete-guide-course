import { useRef, useState } from 'react';

export default function RefLogin() {
    const email = useRef();
    const password = useRef();
    const [emailIsInvalid, setEmailIsInvalid] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();

        const enteredEmail = email.current.value;
        const enteredPassword = password.current.value;

        const checkEmailVal = enteredEmail.includes(' ') || !enteredEmail.includes('@') || enteredEmail.length < 6;

        if (checkEmailVal) {
            setEmailIsInvalid(true);
            console.log("Email has Error");
            return;
        }

        setEmailIsInvalid(false);
        console.log(enteredEmail, enteredPassword);
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>

            <div className="control-row">
                <div className="control no-margin">
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" name="email" ref={email} />
                    <div className="control-error">{emailIsInvalid && <p>Please enter a valid email address.</p>}</div>
                </div>

                <div className="control no-margin">
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" name="password" ref={password} />
                </div>
            </div>

            <p className="form-actions">
                <button className="button button-flat">Reset</button>
                <button className="button">Login</button>
            </p>
        </form>
    );
}