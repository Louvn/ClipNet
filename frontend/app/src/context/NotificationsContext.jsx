import { useNotifications } from "hooks/api/useNotifications";
import { createContext, useContext } from "react";

const NotificationContext = createContext();

export function NotificationContextProvider({ children }) { 

    const data = useNotifications();
    
    return <NotificationContext.Provider value={data}>
        {children}
    </NotificationContext.Provider>
}

export function useNotificationContext() {

    return useContext(NotificationContext);
}