import { useParams } from 'react-router-dom';

const EventDetailPage = () => {
    const params = useParams();

    return (
        <>
            <h1>
                EventDetailPage
            </h1>
            <p>Ivent ID: {params.eventId}</p>
        </>
    );
}

export default EventDetailPage;