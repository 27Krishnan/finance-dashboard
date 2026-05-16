import base64
import os
from googleapiclient.discovery import Resource
from typing import List, Dict, Optional
import json
import pandas as pd

class GmailAgent:
    def __init__(self, service: Resource):
        self.service = service

    def search_finance_emails(self, query: str = "has:attachment -category:social -category:promotions"):
        # Check for 'Finance' label
        try:
            labels_results = self.service.users().labels().list(userId='me').execute()
            labels = labels_results.get('labels', [])
            finance_label = next((l for l in labels if l['name'].lower() == 'finance'), None)
            
            if finance_label:
                query = f"label:{finance_label['name']} OR ({query})"
        except Exception as e:
            print(f"Error checking labels: {e}")
            
        results = self.service.users().messages().list(userId='me', q=query).execute()
        messages = results.get('messages', [])
        return messages

    def get_message_details(self, msg_id: str):
        return self.service.users().messages().get(userId='me', id=msg_id).execute()

    def get_message_summary(self, msg_id: str):
        msg = self.get_message_details(msg_id)
        headers = msg['payload']['headers']
        summary = {
            'id': msg_id,
            'subject': next((h['value'] for h in headers if h['name'].lower() == 'subject'), 'No Subject'),
            'from': next((h['value'] for h in headers if h['name'].lower() == 'from'), 'Unknown'),
            'date': next((h['value'] for h in headers if h['name'].lower() == 'date'), 'Unknown')
        }
        return summary

    def download_attachments(self, msg_id: str, download_dir: str = "temp_attachments"):
        if not os.path.exists(download_dir):
            os.makedirs(download_dir)
            
        message = self.get_message_details(msg_id)
        payload = message.get('payload', {})
        
        parts = []
        if 'parts' in payload:
            parts = self._get_all_parts(payload['parts'])
        elif payload.get('filename'):
            parts = [payload]
            
        downloaded_files = []
        
        for part in parts:
            filename = part.get('filename')
            if filename:
                if 'data' in part['body']:
                    data = part['body']['data']
                else:
                    att_id = part['body'].get('attachmentId')
                    if not att_id:
                        continue
                    attachment = self.service.users().messages().attachments().get(
                        userId='me', messageId=msg_id, id=att_id).execute()
                    data = attachment['data']
                
                file_data = base64.urlsafe_b64decode(data.encode('UTF-8'))
                file_path = os.path.join(download_dir, filename)
                
                with open(file_path, 'wb') as f:
                    f.write(file_data)
                
                # Detect type and metadata
                mime_type = part.get('mimeType', 'application/octet-stream')
                downloaded_files.append({
                    "path": file_path,
                    "filename": filename,
                    "mimeType": mime_type,
                    "size": len(file_data)
                })
        
        return downloaded_files

    def _get_all_parts(self, parts):
        all_parts = []
        for part in parts:
            if part.get('filename'):
                all_parts.append(part)
            if 'parts' in part:
                all_parts.extend(self._get_all_parts(part['parts']))
        return all_parts

    def detect_file_type(self, file_path: str, mime_type: str = None) -> str:
        if mime_type == 'application/pdf' or file_path.lower().endswith('.pdf'):
            return 'pdf'
        if mime_type in ['text/csv', 'application/vnd.ms-excel'] or file_path.lower().endswith('.csv'):
            return 'csv'
        if file_path.lower().endswith(('.xlsx', '.xls')):
            return 'excel'
        if mime_type == 'text/plain' or file_path.lower().endswith('.txt'):
            return 'text'
        return 'unknown'

    def attempt_extraction(self, file_info: Dict, pdf_handler=None) -> str:
        file_path = file_info['path']
        file_type = self.detect_file_type(file_path, file_info.get('mimeType'))
        
        content = ""
        try:
            if file_type == 'pdf':
                if pdf_handler:
                    if pdf_handler.is_encrypted(file_path):
                        return f"[ENCRYPTED PDF: {file_info['filename']}]"
                    content = pdf_handler.extract_text(file_path)
                else:
                    content = f"[PDF extraction requires PDFHandler: {file_info['filename']}]"
            elif file_type == 'csv':
                df = pd.read_csv(file_path)
                content = df.to_string()
            elif file_type == 'excel':
                df = pd.read_excel(file_path)
                content = df.to_string()
            elif file_type == 'text':
                with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
            else:
                content = f"[Unsupported file type for extraction: {file_type}]"
        except Exception as e:
            content = f"Error extracting from {file_info['filename']}: {str(e)}"
            
        return content

    def get_email_body(self, msg_id: str):
        message = self.get_message_details(msg_id)
        payload = message.get('payload', {})
        
        if 'parts' in payload:
            for part in payload['parts']:
                if part['mimeType'] == 'text/plain':
                    data = part['body'].get('data', '')
                    return base64.urlsafe_b64decode(data).decode('utf-8')
        elif 'body' in payload:
            data = payload['body'].get('data', '')
            return base64.urlsafe_b64decode(data).decode('utf-8')
        
        return ""
