"""Atatürk sitesi — görsel indirme destekli yerel sunucu."""
import os
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
IMAGE_TYPES = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
}


class AtaturkHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == '/api/download':
            self.handle_download(parsed)
            return
        return super().do_GET()

    def handle_download(self, parsed):
        qs = urllib.parse.parse_qs(parsed.query)
        rel = urllib.parse.unquote(qs.get('path', [''])[0])

        if not rel.startswith('images/') or '..' in rel.replace('\\', '/'):
            self.send_error(403, 'Forbidden')
            return

        filepath = os.path.normpath(os.path.join(ROOT, rel.replace('/', os.sep)))
        if not filepath.startswith(ROOT) or not os.path.isfile(filepath):
            self.send_error(404, 'Not Found')
            return

        filename = os.path.basename(filepath)
        ext = os.path.splitext(filename)[1].lower()
        ctype = IMAGE_TYPES.get(ext, 'application/octet-stream')

        self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.send_header('Cache-Control', 'no-store')
        quoted = urllib.parse.quote(filename)
        self.send_header(
            'Content-Disposition',
            f"attachment; filename=\"{filename}\"; filename*=UTF-8''{quoted}"
        )
        size = os.path.getsize(filepath)
        self.send_header('Content-Length', str(size))
        self.end_headers()

        with open(filepath, 'rb') as handle:
            self.wfile.write(handle.read())

    def log_message(self, format, *args):
        if '/api/download' in (args[0] if args else ''):
            print(f'[indir] {args[0]}')
        else:
            super().log_message(format, *args)


if __name__ == '__main__':
    port = 8080
    server = ThreadingHTTPServer(('', port), AtaturkHandler)
    print(f'Atatürk sitesi: http://localhost:{port}')
    print('Görsel indirme: /api/download?path=images/...')
    server.serve_forever()
