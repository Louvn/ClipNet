import { useCallback, useEffect, useState } from "react";
import { useAPI } from "./useAPI";

export function useNotifications() {

    const [notifications, setNotifications] = useState(null);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState(null);
    const [error, setError] = useState(null);

    const apiFetch = useAPI();

    const loadNotifications = useCallback((mark_as_read = false) => {

        setLoading(true);
        
        apiFetch("/get-notifications?" + new URLSearchParams({mark_as_read: mark_as_read}))   
            .then(res => {
                setStatus(res.status);
                return res.json();
            })
            .then(data => setNotifications(data))

            .catch(setError)

            .finally(() => setLoading(false))
    }, [apiFetch]);

    useEffect(() => {

        loadNotifications();

    }, []);

    return {notifications, reload: loadNotifications, loading, error, status};
}