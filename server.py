#!/usr/bin/env python3
"""
Python Backend Server for AI Interview Pro
Implements full REST API endpoints for OpenRouter AI integrations.
Can run standalone with `python3 server.py`.
"""

import sys
import json
import os
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse
from ai_engine import handle_action, get_health

PORT = int(os.environ.get('PORT', 3000))

ENDPOINT_TO_ACTION = {
    '/api/health': ('GET', 'health'),
    '/api/ai/resume-analyze': ('POST', 'resume_analyze'),
    '/api/ai/aptitude-generate': ('POST', 'aptitude_generate'),
    '/api/ai/aptitude-explain': ('POST', 'aptitude_explain'),
    '/api/ai/code-evaluate': ('POST', 'code_evaluate'),
    '/api/ai/technical-problem-generate': ('POST', 'technical_problem_generate'),
    '/api/ai/mock-interview-generate': ('POST', 'mock_interview_generate'),
    '/api/ai/mock-interview-evaluate': ('POST', 'mock_interview_evaluate'),
    '/api/ai/voice-interview-evaluate': ('POST', 'voice_interview_evaluate'),
    '/api/ai/recommendations-generate': ('POST', 'recommendations_generate'),
}

class AIInterviewRequestHandler(BaseHTTPRequestHandler):
    def _send_json(self, status_code: int, data: dict):
        body = json.dumps(data).encode('utf-8')
        self.send_response(status_code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        if path == '/api/health':
            self._send_json(200, get_health())
        else:
            # Fallback for API or static files
            self._send_json(404, {"error": "Not Found"})

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path
        
        if path not in ENDPOINT_TO_ACTION:
            self._send_json(404, {"error": f"Unknown endpoint {path}"})
            return

        method, action = ENDPOINT_TO_ACTION[path]
        content_length = int(self.headers.get('Content-Length', 0))
        post_data = self.rfile.read(content_length).decode('utf-8') if content_length > 0 else '{}'
        
        try:
            payload = json.loads(post_data) if post_data else {}
        except Exception:
            payload = {}

        result = handle_action(action, payload)
        self._send_json(200, result)

def run_server(port=PORT):
    server_address = ('0.0.0.0', port)
    httpd = HTTPServer(server_address, AIInterviewRequestHandler)
    print(f"Python OpenRouter AI Server running on http://0.0.0.0:{port}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        httpd.server_close()

if __name__ == '__main__':
    run_server()
