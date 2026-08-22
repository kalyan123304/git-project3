"""
NexusVerse - Production Python Backend & API Service
"""

import os
import sys
from http.server import HTTPServer, SimpleHTTPRequestHandler
import json

PORT = int(os.environ.get("PORT", 8000))
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))

class NexusHTTPHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/api/health':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            response = {
                "status": "healthy",
                "service": "NexusVerse Python Gateway",
                "version": "2.0.0"
            }
            self.wfile.write(json.dumps(response).encode('utf-8'))
            return
        
        if self.path == '/api/stats':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            stats = {
                "courses": 10,
                "games": 7,
                "achievements": 100,
                "linesOfCode": "52000+"
            }
            self.wfile.write(json.dumps(stats).encode('utf-8'))
            return

        return super().do_GET()

def run_server():
    os.chdir(ROOT_DIR)
    server_address = ('', PORT)
    httpd = HTTPServer(server_address, NexusHTTPHandler)
    print(f"NexusVerse Python Backend listening on http://localhost:{PORT}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server gracefully...")
        httpd.server_close()

if __name__ == '__main__':
    run_server()
