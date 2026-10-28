from pydantic import BaseModel
from .enum.notification_type import NotificationType
from datetime import datetime
from .article import ArticleData
from .user import UserData

class NotificationData(BaseModel):
    id: int
    type: NotificationType
    created_at: datetime
    read: bool
    ctx_article: ArticleData = None
    ctx_user: UserData = None