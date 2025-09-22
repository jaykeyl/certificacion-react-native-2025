type Event = {
    id: number;
    title: string;
    date: string;
    description: string;
};

type EventCardProps = {
    event: Event;
};

const EventCard = ({ event }: EventCardProps) => {
    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", marginBottom: "1rem" }}>
            <h3>{event.title}</h3>
            <p>{event.date}</p>
            <p>{event.description}</p>
        </div>
    );
};

type EventListProps = {
    events: Event[];
};

const EventList = ({ events }: EventListProps) => {
    return (
        <div>
            <h2>Event List</h2>
            {events.map((event) => (
                <EventCard key={event.id} event={event} />
            ))}
        </div>
    );
};

const mockEvents: Event[] = [
    { id: 1, title: "Robotics Workshop", date: "2025-09-25", description: "Learn Arduino and sensors." },
    { id: 2, title: "3D Printing Talk", date: "2025-09-27", description: "Discover 3D modeling and printing." },
    { id: 3, title: "AI in Robotics", date: "2025-10-01", description: "Explore applications of AI in robotics." },
];

export default function App() {
    return <EventList events={mockEvents} />;
}
