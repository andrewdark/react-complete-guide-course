import { useLoaderData } from 'react-router-dom';
import EventsList from '../components/EventsList';

const EventsPage = () => {
    const data = useLoaderData();
    const fetchedEvents = data.events;
    return (<>
        <EventsList events={fetchedEvents} />
    </>);
}

export default EventsPage;

export async function loader() {

    const response = await fetch('http://localhost:8080/events');

    if (!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not fetch events.' }), {
            status: response.status,
        });
        //import { json } from 'react-router-dom';
        // throw json(
        //   { message: 'Could not fetch events.' },
        //   {
        //     status: 500,
        //   }
        // );
    } else {
        return response;
    }
}