import { useNotifications } from "hooks/api/useNotifications";
import { createContext, useContext } from "react";
import { useAuth } from "./AuthContext";

const NotificationContext = createContext();

export function NotificationContextProvider({ children }) {

    const {userLoading, isLoggedIn} = useAuth();
    if (userLoading || !isLoggedIn) return children; 

    const data = useNotifications();
    
    return <NotificationContext.Provider value={data}>
        {children}
    </NotificationContext.Provider>
}

export function useNotificationContext() {

    return useContext(NotificationContext);
}