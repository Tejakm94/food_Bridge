from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")
    app_name: str = "FoodBridge API"
    environment: str = "development"
    api_v1_prefix: str = "/api/v1"
    database_url: str = "postgresql+asyncpg://foodbridge:foodbridge_local_only@localhost:5432/foodbridge"
    jwt_secret: str = "development-only-change-this-secret-before-deployment"
    jwt_issuer: str = "foodbridge"
    access_token_minutes: int = 20
    cors_origins: str = "http://localhost:5173"
    max_upload_bytes: int = 5 * 1024 * 1024
    @field_validator("jwt_secret")
    @classmethod
    def validate_secret(cls, value: str) -> str:
        if len(value.encode()) < 32:
            raise ValueError("JWT_SECRET must contain at least 32 bytes")
        return value
    @property
    def cors_origin_list(self) -> list[str]:
        return [x.strip() for x in self.cors_origins.split(",") if x.strip()]
settings = Settings()
