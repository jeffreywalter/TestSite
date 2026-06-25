import http.server
import ssl


HOST = "127.0.0.1"
PORT = 4443
CERT_FILE = "localhost.crt"
KEY_FILE = "localhost.key"


httpd = http.server.ThreadingHTTPServer((HOST, PORT), http.server.SimpleHTTPRequestHandler)
context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
context.load_cert_chain(certfile=CERT_FILE, keyfile=KEY_FILE)
httpd.socket = context.wrap_socket(httpd.socket, server_side=True)

print(f"Serving HTTPS at https://localhost:{PORT}")
httpd.serve_forever()
