from backend.database import get_db
from backend.core.security.jwt_helpers import get_current_user
from backend.models import Notification
from fastapi import Depends
from sqlalchemy import update

def get_notifications(mark_as_read: bool = False, db = Depends(get_db), user = Depends(get_current_user)):

    if (mark_as_read):
        db.execute(
            update(Notification)
                .where(
                    Notification.user_id == user.id,
                    Notification.read.is_(False)
                )
                .values(
                    read = True
                )
        )
        db.commit()

    notifications = db.query(Notification).filter(Notification.user_id == user.id).order_by(Notification.created_at.desc()).all()

    return notifications
