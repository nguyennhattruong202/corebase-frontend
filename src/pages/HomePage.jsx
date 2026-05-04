import { useEffect, useState } from 'react';
import { getHelloMessage } from '../services/helloService';

function HomePage() {
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getHelloMessage()
            .then((data) => {
                setMessage(data.message);
            })
            .catch((err) => {
                setError('Không thể kết nối đến server.');
                console.error(err);
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Đang tải...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h1>{message}</h1>
        </div>
    );
}

export default HomePage;