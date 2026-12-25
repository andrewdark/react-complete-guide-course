import { Outlet, useNavigation } from 'react-router-dom';
import MainNavigation from '../components/MainNavigation';

const Root = () => {
    const navigante = useNavigation();

    return <>
        <MainNavigation />
        <main>
            {navigante.state === 'loading' && <p>Loading...</p>}
            <Outlet />
        </main>
    </>
}

export default Root;