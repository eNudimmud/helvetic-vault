import os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from tempfile import TemporaryDirectory

temp = TemporaryDirectory()
Path(temp.name, "helvetic-vault").symlink_to(Path("dist").resolve())


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=temp.name, **kwargs)

    def log_message(self, *args):
        pass


httpd = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
Thread(target=httpd.serve_forever, daemon=True).start()
root = os.getenv("URL", f"http://127.0.0.1:{httpd.server_port}/helvetic-vault/")
images = Path(os.getenv("CAPTURES", "../"))
