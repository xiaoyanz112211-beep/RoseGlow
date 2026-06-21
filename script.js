const SUPABASE_URL = 'https://ipildibkovtwpklkrcux.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlwaWxkaWJrb3Z0d3BrbGtyY3V4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5NzUyODUsImV4cCI6MjA5NzU1MTI4NX0.wSLB6BrA2lly2fC3SfzXfyEnlEmdaulxPWynssaQfxg';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const form = document.getElementById('kado-form');
const result = document.getElementById('result');

function makeId() {
  return 'kado-' + Math.random().toString(36).slice(2, 10);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nama = document.getElementById('nama').value.trim();
  const pesan = document.getElementById('pesan').value.trim();
  const tema = document.getElementById('tema').value;

  if (!nama || !pesan) return;

  const id = makeId();
  const background = `bg-${tema}`;

  const { error } = await supabase.from('kado').insert([
    { id, nama, pesan, tema, background }
  ]);

  if (error) {
    result.classList.remove('hidden');
    result.innerHTML = `<p>Gagal membuat kado: ${error.message}</p>`;
    return;
  }

  const url = `${window.location.origin}/kado.html?id=${encodeURIComponent(id)}`;

  result.classList.remove('hidden');
  result.innerHTML = `
    <h3>✅ Kado berhasil dibuat</h3>
    <p>Bagikan link ini ke siapa pun:</p>
    <a href="${url}" target="_blank" rel="noreferrer">${url}</a>
    <button class="btn secondary" id="copy-btn">Salin Link</button>
  `;

  document.getElementById('copy-btn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      alert('Link berhasil disalin');
    } catch {
      alert('Gagal menyalin link');
    }
  });
});
