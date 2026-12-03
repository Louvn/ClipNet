import { useCallback, useEffect, useState } from "react";
import { useAPI } from "./useAPI";
import { useAuth } from "context/AuthContext";

export function useNotifications() {

    const {isLoggedIn} = useAuth();
    const [notifications, setNotifications] = useState(null);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState(null);
    const [error, setError] = useState(null);

    const apiFetch = useAPI();

    const loadNotifications = useCallback((mark_as_read = false) => {

        if (!isLoggedIn) return;

        setLoading(true);
        
        apiFetch("/get-notifications?" + new URLSearchParams({mark_as_read: mark_as_read}))   
            .then(res => {
                setStatus(res.status);
                return res.json();
            })
            .then(data => setNotifications(data))

            .catch(setError)

            .finally(() => setLoading(false))
    }, [isLoggedIn]);

    useEffect(() => {
        
        loadNotifications();

    }, []);

    return {notifications, reload: loadNotifications, loading, error, status};
}