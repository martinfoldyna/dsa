import { useEffect } from 'react';

export const Custom404 = () => {
    useEffect(() => {
        if (window) {
            window.location.replace('/');
        }
    }, []);

    return null;
};

export default Custom404;
