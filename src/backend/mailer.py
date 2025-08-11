import os
import smtplib
import ssl
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText


SMTP_HOST = os.getenv('SMTP_HOST', '')
SMTP_PORT = int(os.getenv('SMTP_PORT', '587'))
SMTP_USER = os.getenv('SMTP_USER', '')
SMTP_PASS = os.getenv('SMTP_PASS', '')
SMTP_FROM = os.getenv('SMTP_FROM', SMTP_USER or 'no-reply@example.com')


def send_contact_email(to_email: str, subject: str, plain_text: str, html_text: str, reply_to: str | None = None) -> None:
    if not SMTP_HOST or not SMTP_USER or not SMTP_PASS:
        print('[mailer] SMTP not configured, skipping send.')
        return

    msg = MIMEMultipart('alternative')
    msg['From'] = SMTP_FROM
    msg['To'] = to_email
    msg['Subject'] = subject
    if reply_to:
        msg['Reply-To'] = reply_to
    # Helpful headers for deliverability
    msg['X-Priority'] = '3'
    msg['X-Mailer'] = 'web-publicitaria-contact'

    part1 = MIMEText(plain_text, 'plain', 'utf-8')
    part2 = MIMEText(html_text, 'html', 'utf-8')
    msg.attach(part1)
    msg.attach(part2)

    context = ssl.create_default_context()
    print(f"[mailer] Connecting SMTP {SMTP_HOST}:{SMTP_PORT} as {SMTP_USER} -> To: {to_email}")
    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=20) as server:
        server.starttls(context=context)
        server.login(SMTP_USER, SMTP_PASS)
        server.sendmail(SMTP_FROM, [to_email], msg.as_string())
    print('[mailer] Email sent successfully')

