import { redirect } from 'react-router-dom';

export function getAuthToken() {
    const token = localStorage.getItem('token');
    return token;
}

export function tokenLoader() {
    return getAuthToken();
}

export async function checkAuthLoader() {
    const token = await getAuthToken();

    if (!token) {
        return redirect('/auth');
    }
    return null;
}