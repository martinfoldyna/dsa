import mapboxgl from 'mapbox-gl';
import { useEffect, useRef } from 'react';

import * as Styled from './Map.styles';

export const Map = () => {
    const mapContainer = useRef<any>(null);
    const map = useRef<mapboxgl.Map | any>(null);

    useEffect(() => {
        mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_KEY as string;
        map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/light-v10',
            center: [15.0582541, 50.7718311],
            zoom: 12,
        });

        new mapboxgl.Marker({ color: '#012B7B', draggable: false })
            .setLngLat([15.0591681, 50.7718401])
            .addTo(map.current);
    }, []);

    return <Styled.MapContainer ref={mapContainer} />;
};
