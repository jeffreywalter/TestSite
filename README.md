# Local Test Site

This is a lightweight static website with a standard contact form.

## Run on localhost over HTTP

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open:

`http://localhost:8000`

## Run on localhost over HTTPS

This project includes a self-signed certificate for local testing.

From this folder, run:

```bash
python3 https_server.py
```

Then open:

`https://localhost:4443`

Your browser will likely show a warning because the certificate is self-signed. That is expected for local testing unless you manually trust the certificate in macOS Keychain.

## Included fields

- First name
- Last name
- Email
- Phone
- Company
- Subject
- Message
- Consent checkbox
