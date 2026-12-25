import { useLoaderData } from 'react-router-dom';
import EventsList from '../components/EventsList';

const EventsPage = () => {
    const fetchedEvents = useLoaderData();
    return (<>
        <EventsList events={fetchedEvents} />
    </>);
}

export default EventsPage;