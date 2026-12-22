import { useActionState } from 'react';
import {
    isEmail,
    isNotEmpty,
    isEqualToOtherValue,
    hasMinLength,
} from '../util/validation';

const ACQUISITION_OPTIONS = [
    { id: 'google', value: 'google', label: 'Google' },
    { id: 'friend', value: 'friend', label: 'Referred by friend' },
    { id: 'other', value: 'other', label: 'Other' },
];

const INITIAL_FORM_STATE = {
    errors: null,
    enteredValues: null,
    submissionId: 0,
};

function signupAction(prevFormState, formData) {
    const intent = formData.get('intent');
    const nextId = (prevFormState?.submissionId ?? 0) + 1;

    if (intent === 'reset') {
        return {
            errors: null,
            enteredValues: null,
            submissionId: nextId,
        };
    }

    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirm-password');
    const firstName = formData.get('first-name');
    const lastName = formData.get('last-name');
    const role = formData.get('role');
    const terms = formData.get('terms');
    const acquisitionChannel = formData.getAll('acquisition');

    const errors = [];

    if (!isEmail(email)) {
        errors.push('Invalid email address.');
    }

    if (!isNotEmpty(password) || !hasMinLength(password, 6)) {
        errors.push('You must provide a password with at least six characters.');
    }

    if (!isEqualToOtherValue(password, confirmPassword)) {
        errors.push('Passwords do not match.');
    }

    if (!isNotEmpty(firstName) || !isNotEmpty(lastName)) {
        errors.push('Please provide both your first and last name.');
    }

    if (!isNotEmpty(role)) {
        errors.push('Please select a role.');
    }

    if (!terms) {
        errors.push('You must agree to the terms and conditions.');
    }

    if (acquisitionChannel.length === 0) {
        errors.push('Please select at least one acquisition channel.');
    }

    if (errors.length > 0) {
        return {
            errors,
            enteredValues: {
                email,
                password,
                confirmPassword,
                firstName,
                lastName,
                role,
                acquisitionChannel,
                terms: Boolean(terms),
            },
            submissionId: nextId,
        };
    }

    return {
        errors: null,
        enteredValues: null,
        submissionId: nextId,
    };
}

export default function SignupGmini() {
    const [formState, formAction, isPending] = useActionState(
        signupAction,
        INITIAL_FORM_STATE
    );

    const values = formState.enteredValues;
    const resetKey = formState.submissionId;

    return (
        <form key={resetKey} action={formAction}>
            <h2>Welcome on board!</h2>
            <p>We just need a little bit of data from you to get you started 🚀</p>

            <div className="control">
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    defaultValue={values?.email ?? ''}
                />
            </div>

            <div className="control-row">
                <div className="control">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        defaultValue={values?.password ?? ''}
                    />
                </div>

                <div className="control">
                    <label htmlFor="confirm-password">Confirm Password</label>
                    <input
                        id="confirm-password"
                        type="password"
                        name="confirm-password"
                        defaultValue={values?.confirmPassword ?? ''}
                    />
                </div>
            </div>

            <hr />

            <div className="control-row">
                <div className="control">
                    <label htmlFor="first-name">First Name</label>
                    <input
                        type="text"
                        id="first-name"
                        name="first-name"
                        defaultValue={values?.firstName ?? ''}
                    />
                </div>

                <div className="control">
                    <label htmlFor="last-name">Last Name</label>
                    <input
                        type="text"
                        id="last-name"
                        name="last-name"
                        defaultValue={values?.lastName ?? ''}
                    />
                </div>
            </div>

            <div className="control">
                <label htmlFor="role">What best describes your role?</label>
                <select
                    key={`role-${resetKey}-${values?.role ?? 'student'}`}
                    id="role"
                    name="role"
                    defaultValue={values?.role ?? 'student'}
                >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                    <option value="employee">Employee</option>
                    <option value="founder">Founder</option>
                    <option value="other">Other</option>
                </select>
            </div>

            <fieldset>
                <legend>How did you find us?</legend>
                {ACQUISITION_OPTIONS.map((option) => (
                    <div className="control" key={option.id}>
                        <input
                            type="checkbox"
                            id={option.id}
                            name="acquisition"
                            value={option.value}
                            defaultChecked={Boolean(
                                values?.acquisitionChannel?.includes(option.value)
                            )}
                        />
                        <label htmlFor={option.id}>{option.label}</label>
                    </div>
                ))}
            </fieldset>

            <div className="control">
                <label htmlFor="terms-and-conditions">
                    <input
                        type="checkbox"
                        id="terms-and-conditions"
                        name="terms"
                        defaultChecked={Boolean(values?.terms)}
                    />
                    I agree to the terms and conditions
                </label>
            </div>

            {formState.errors && (
                <ul className="error">
                    {formState.errors.map((error) => (
                        <li key={error}>{error}</li>
                    ))}
                </ul>
            )}

            <p className="form-actions">
                <button
                    type="submit"
                    name="intent"
                    value="reset"
                    formNoValidate
                    className="button button-flat"
                    disabled={isPending}
                >
                    Reset
                </button>
                <button
                    type="submit"
                    name="intent"
                    value="submit"
                    className="button"
                    disabled={isPending}
                >
                    {isPending ? 'Signing up...' : 'Sign up'}
                </button>
            </p>
        </form>
    );
}