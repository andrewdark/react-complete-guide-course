//We can attach an action not only to a form but also to each individual button on that form.
import { useActionState, useState } from 'react';

async function incrementAction(prevState, formData) {
    const step = Number(formData.get('step') ?? 1);
    // Тут можна зробити запит на сервер або валідацію
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return {
        count: prevState.count + 1,
        lastAction: `plus (+${step})`,
    };
}

async function decrementBtnIncrementAction(prevState, formData) {
    const step = Number(formData.get('step') ?? 1);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return {
        count: prevState.count - 1,
        lastAction: `minus (-${step})`,
    };
}

export function CounterForm() {
    const [count, setCount] = useState(0);

    const [plusState, plusAction, isPlusPending] = useActionState(
        async (prevState, formData) => {
            const next = await incrementAction(prevState, formData);
            setCount((c) => c + 1);
            return { ...next, updatedAt: Date.now() };
        },
        { count: 0, lastAction: null, updatedAt: 0 }
    );

    const [minusState, minusAction, isMinusPending] = useActionState(
        async (prevState, formData) => {
            const next = await decrementBtnIncrementAction(prevState, formData);
            setCount((c) => c - 1);
            return { ...next, updatedAt: Date.now() };
        },
        { count: 0, lastAction: null, updatedAt: 0 }
    );

    const latestAction =
        plusState.updatedAt === 0 && minusState.updatedAt === 0
            ? 'ще не було'
            : plusState.updatedAt >= minusState.updatedAt
                ? plusState.lastAction
                : minusState.lastAction;

    const isPending = isPlusPending || isMinusPending;

    return (
        <form>


            <input type="hidden" name="step" value="1" />
            <div className="counter-flex">
                <button type="submit" formAction={plusAction} disabled={isPending} className='smb-button'>
                    {isPlusPending ? 'Рахуємо…' : '+'}
                </button>
                <p>Лічильник: <strong>{count}</strong></p>
                <button type="submit" formAction={minusAction} disabled={isPending} className='smb-button'>
                    {isMinusPending ? 'Рахуємо…' : '-'}
                </button>

            </div>

            <div >
                <small>
                    Останній виклик: {latestAction}
                </small>
            </div>
        </form>
    );
}