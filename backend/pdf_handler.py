import pikepdf
import pdfplumber
import os
from typing import Optional, List

class PDFHandler:
    def __init__(self, temp_dir="temp_attachments"):
        self.temp_dir = temp_dir
        if not os.path.exists(temp_dir):
            os.makedirs(temp_dir)

    def is_encrypted(self, file_path: str) -> bool:
        try:
            with pikepdf.open(file_path) as pdf:
                return False
        except pikepdf.PasswordError:
            return True
        except Exception:
            return False

    def try_passwords(self, file_path: str, passwords: List[str]) -> Optional[str]:
        for pwd in passwords:
            try:
                with pikepdf.open(file_path, password=pwd) as pdf:
                    # Successfully opened, save a decrypted version
                    decrypted_path = file_path.replace(".pdf", "_decrypted.pdf")
                    pdf.save(decrypted_path)
                    return decrypted_path
            except pikepdf.PasswordError:
                continue
            except Exception as e:
                print(f"Error trying password: {e}")
                continue
        return None

    def extract_text(self, file_path: str) -> str:
        text = ""
        try:
            with pdfplumber.open(file_path) as pdf:
                for page in pdf.pages:
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
        except Exception as e:
            print(f"Error extracting text: {e}")
        return text

    def extract_tables(self, file_path: str):
        all_tables = []
        try:
            with pdfplumber.open(file_path) as pdf:
                for page in pdf.pages:
                    tables = page.extract_tables()
                    for table in tables:
                        all_tables.append(table)
        except Exception as e:
            print(f"Error extracting tables: {e}")
        return all_tables
