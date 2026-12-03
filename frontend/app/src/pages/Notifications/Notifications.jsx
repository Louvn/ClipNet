import Loader from "components/Loader";
import Medium from "components/Medium";
import { useTranslation, Trans } from "react-i18next";
import { Link } from "react-router-dom";
import React, { useEffect } from "react";
import { formatTimestamp } from "utils/formatTimestamp";
import styles from "./styles.module.css";
import wikitextStyles from "wikitext-engine/styles.module.css";
import { useNotificationContext } from "context/NotificationsContext";

function Notifications() {

    const {t} = useTranslation();
    const {notifications, loading, reload} = useNotificationContext();
    useEffect(() => reload(true), []);

    if (loading) return <Medium>
        <Loader />
    </Medium>;

    return <Medium className={styles.PageRoot}>

        <div className={styles.Notifications}>
            <h1>{t("notifications.title")}</h1>

            {notifications.map((e, idx, array) => (
                <React.Fragment key={e.id}>

                    {new Date(array[idx-1]?.created_at).toDateString() !== new Date(e.created_at).toDateString() 
                    && <h2 className={styles.Date}>{formatTimestamp(e.created_at, t)}</h2>}

                    <div>
                        <Trans
                            i18nKey={`notifications.content.${e.type}`}
                            values={{
                                user: e.ctx_user.username,
                                article: e.ctx_article.current_revision.title
                            }}
                            components={{
                                user: <Link to={`/community/user/${e.ctx_user.id}`} className={wikitextStyles.UserLink} />,
                                article: <Link to={`/wiki/${e.ctx_article.slug}`} className={wikitextStyles.WikiLink} />,
                            }}
                            />
                    </div>

                </React.Fragment>
            ))}

            {notifications.length === 0 && <em>{t("notifications.noNotifications")}</em>}

        </div>

    </Medium>
}

export default Notifications;