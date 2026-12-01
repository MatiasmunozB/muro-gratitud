// Configuración del Muro de Gratitud.
// API_URL: URL del Web App de Apps Script (termina en /exec).
// Si queda vacía, todo funciona en "modo local": el formulario y la pantalla
// se comunican solo dentro del mismo navegador (sirve para probar).
window.MURO_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbwJa-9bE2o05R2WGLJeq6RfpSRFY4Jjjog_3mW-MUq26GW0Xk85v-c-QxOGZPrkwOjp9A/exec',
  // Figura que se muestra: 'arbol' (por ahora la única con versión para celular), 'ebenezer' o 'logo'.
  SIMBOLO: 'arbol',
  // false: las frases vienen en papel y se escriben en captura.html; la página pública solo muestra el árbol.
  ESCRITURA_PUBLICA: false,
  // Cómo se ven las frases en el árbol: 'copa' (texto claro sobre la copa) o 'pergamino' (tarjetitas). Tecla E para alternar.
  ESTILO: 'copa',
  // Mientras se llena el árbol se ven a lo más estas frases (grandes); las nuevas reemplazan a las más antiguas.
  // Al terminar se despliegan todas, con el tamaño que haga falta para que entren.
  VENTANA: 28,
  // Cada cuánto cae una frase al árbol cuando tocas "Llenar el árbol" (milisegundos).
  INTERVALO_REVELAR: 1800,
  // Música que suena al llenar el árbol (se apaga sola después de la última frase). Vacío = sin música.
  MUSICA: 'musica/clemente-rey.mp3',
  // Enlace que se muestra en el QR. Si queda vacío se usa index.html en la misma carpeta.
  URL_FORMULARIO: '',
  // Cada cuánto la pantalla busca frases nuevas (milisegundos).
  INTERVALO_MS: 4000,
  ANIO: 2026,
};
