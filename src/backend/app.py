import os
from flask import Flask, request, jsonify
from flask_cors import CORS
try:
  # Carga variables desde .env si existe (en src/backend/.env o raíz)
  from dotenv import load_dotenv
  from pathlib import Path
  env_paths = [
    Path(__file__).with_name('.env'),  # src/backend/.env
    Path.cwd() / '.env',               # raíz del proyecto
  ]
  for p in env_paths:
    if p.exists():
      load_dotenv(p, override=False)
except Exception:
  pass
from .database import init_db, insert_contact, DB_PATH
from .mailer import send_contact_email


app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

TO_EMAIL = os.getenv('CONTACT_TO_EMAIL', 'favio.vives.ruidias@gmail.com')
SUBJECT_PREFIX = os.getenv('CONTACT_SUBJECT_PREFIX', '[Contacto]')
RATE_LIMIT_PER_MIN = int(os.getenv('CONTACT_RATE_PER_MIN', '5'))

# memoria simple por IP para rate limiting (reinicia al reiniciar el proceso)
_ip_hits = {}

# Inicializa DB al arrancar el módulo (Flask >=3 ya no soporta before_first_request)
print(f"[db] Using database at {DB_PATH}")
init_db()


@app.route('/contact', methods=['POST'])
def contact():
  data = request.get_json(silent=True) or {}
  name = (data.get('nombre') or data.get('name') or '').strip()
  email = (data.get('email') or '').strip()
  message = (data.get('mensaje') or data.get('message') or '').strip()
  honeypot = (data.get('website') or '').strip()  # honeypot invisible en el front

  if not name or not email or not message:
    return jsonify({ 'success': False, 'error': 'Faltan campos requeridos' }), 400
  if honeypot:
    # Si el honeypot viene lleno, lo tratamos como spam y respondemos ok para no dar señales
    return jsonify({ 'success': True }), 200

  # Rate limit básico por IP
  try:
    ip = request.headers.get('X-Forwarded-For', request.remote_addr) or 'unknown'
    from time import time
    now = int(time())
    window = now // 60  # por minuto
    key = f"{ip}:{window}"
    hits = _ip_hits.get(key, 0) + 1
    _ip_hits[key] = hits
    if hits > RATE_LIMIT_PER_MIN:
      return jsonify({ 'success': False, 'error': 'Muchas solicitudes, intenta más tarde.' }), 429
  except Exception:
    pass

  try:
    contact_id = insert_contact(name, email, message)
  except Exception as e:
    return jsonify({ 'success': False, 'error': 'Error guardando en la base de datos' }), 500

  try:
    subject = f"{SUBJECT_PREFIX} #{contact_id} de {name}"
    plain = f"Nuevo contacto\n\nNombre: {name}\nEmail: {email}\n\nMensaje:\n{message}"
    html = f"""
      <h2>Nuevo contacto</h2>
      <p><strong>Nombre:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Mensaje:</strong></p>
      <p>{message.replace('\n','<br/>')}</p>
    """
    if TO_EMAIL:
      # Usamos Reply-To con el correo del remitente para una mejor entregabilidad y respuesta
      send_contact_email(TO_EMAIL, subject, plain, html, reply_to=email)
  except Exception as e:
    # No rompemos la respuesta si falla el correo, pero registramos el error
    print(f"[app] Error enviando correo: {e}")

  return jsonify({ 'success': True })


@app.route('/', methods=['GET'])
def health_root():
  return jsonify({ 'ok': True, 'service': 'contact-backend', 'endpoints': ['/contact'] })




if __name__ == '__main__':
  app.run(host='0.0.0.0', port=int(os.getenv('PORT', '8000')))

