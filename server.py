from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import webbrowser

SAVE_FILE = Path("./save.json")

class GameHandler(SimpleHTTPRequestHandler):
    """Serve files and handle save requests"""
    def __init__(self, request, client_address, server):
        super().__init__(
            request,
            client_address,
            server,
            directory="./game",
        )
    def send_json(self, status, data):
        """HTTP headers"""
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def do_GET(self):
        """Endpoint to load/save save.json"""
        if self.path == "/api/save":
            try:
                data = (
                    json.loads(SAVE_FILE.read_text("utf-8"))
                    if SAVE_FILE.exists()
                    else {}
                )
                self.send_json(200, {"ok": True, "data": data})
            except (OSError, json.JSONDecodeError) as error:
                self.send_json(500, {"ok": False, "error": str(error)})
            return
        """Handling GET requests"""
        super().do_GET()
    def do_POST(self):
        """Continuously send update progress to endpoint"""
        if self.path != "/api/save":
            self.send_error(404)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            data = json.loads(self.rfile.read(length))
            SAVE_FILE.write_text(json.dumps(data, indent=2), "utf-8")
            self.send_json(200, {"ok": True})
        except (ValueError, OSError) as error:
            self.send_json(400, {"ok": False, "error": str(error)})
if __name__ == "__main__":
    address = ("127.0.0.1", 8765)
    """ThreadingHTTPServer handles parallel asset request"""
    with ThreadingHTTPServer(address, GameHandler) as server:
        url = f"http://localhost:{address[1]}"
        print(f"Polycraft running at {url} — press Ctrl+C to stop.")
        """open in default browser and serve until stopped"""
        webbrowser.open(url)
        server.serve_forever()