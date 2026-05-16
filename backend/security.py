from cryptography.fernet import Fernet
import os
import base64
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from dotenv import load_dotenv

load_dotenv()

class SecurityHandler:
    def __init__(self):
        raw_key = os.getenv("ENCRYPTION_KEY", "default_secret_key_change_me")
        
        # Derive a valid Fernet key from the raw string
        salt = b'finance_salt_' # In a real app, use a persistent unique salt
        kdf = PBKDF2HMAC(
            algorithm=hashes.SHA256(),
            length=32,
            salt=salt,
            iterations=100000,
        )
        key = base64.urlsafe_b64encode(kdf.derive(raw_key.encode()))
        self.cipher_suite = Fernet(key)

    def encrypt(self, data: str) -> str:
        if not data: return ""
        return self.cipher_suite.encrypt(data.encode()).decode()

    def decrypt(self, encrypted_data: str) -> str:
        if not encrypted_data: return ""
        try:
            return self.cipher_suite.decrypt(encrypted_data.encode()).decode()
        except Exception:
            return "[Decryption Failed]"
