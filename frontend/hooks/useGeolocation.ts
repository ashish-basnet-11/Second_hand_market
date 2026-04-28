import { useState, useEffect } from "react";

interface GeolocationState {
    lat: number | null;
    lng: number | null;
    loading: boolean;
    error: string | null;
}

export function useGeolocation() {
    const [state, setState] = useState<GeolocationState>({
        lat: null,
        lng: null,
        loading: false,
        error: null,
    });

    const getCurrentLocation = () => {
        if (!navigator.geolocation) {
            setState((prev) => ({
                ...prev,
                error: "Geolocation is not supported by your browser",
            }));
            return;
        }

        setState((prev) => ({ ...prev, loading: true, error: null }));

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setState({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                    loading: false,
                    error: null,
                });
            },
            (error) => {
                setState({
                    lat: null,
                    lng: null,
                    loading: false,
                    error: error.message,
                });
            }
        );
    };

    return {
        ...state,
        getCurrentLocation,
    };
}