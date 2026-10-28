import { useTranslation } from "react-i18next";
import notificationsIcon from "assets/icons/notifications.png";
import { Link } from "react-router-dom";
import { useNotificationContext } from "context/NotificationsContext";
import styles from "./styles.module.css";

function NotificationBell() {

    const {t} = useTranslation();
    const {notifications, loading} = useNotificationContext();

    return <Link 
        to="/notifications" 
        style={{ position: "relative" }}
        className={!loading && notifications?.filter(e => e.read === false).length > 0 ? styles.UnreadNotifications : ""}
        >

        <img 
            src={notificationsIcon} 
            alt={t("notifications.title")} 
            style={{ width: "30px", verticalAlign: "middle" }} 
            className="noInvert"
            />
    </Link>
}

export default NotificationBell;