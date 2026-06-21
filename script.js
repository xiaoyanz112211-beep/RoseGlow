const SUPABASE_URL = 'https://ipildibkovtwpklkrcux.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlwaWxkaWJrb3Z0d3BrbGtyY3V4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5NzUyODUsImV4cCI6MjA5NzU1MTI4NX0.wSLB6BrA2lly2fC3SfzXfyEnlEmdaulxPWynssaQfxg';

const { createClient } = window.supabase;
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const form = document.getElementById('kado-form');
const result = document.getElementById('result');

function makeId() {
  return 'kado-' + Math.random().toString(36).slice(2, 10);
}

function showResult(message, isError = false) {
  result.classList.remove('hidden');
  result.innerHTML = `<p>${message}</p>`;
  result.style.color = isError ? 'red' : 'green';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const namaEl = document.getElementById('nama');
  const pesanEl = document.getElementById('pesan');
  const temaEl = document.getElementById('tema');

  const nama = namaEl.value.trim();
  const pesan = pesanEl.value.trim();
  const tema = temaEl.value;
  const id = makeId();
  const background = `bg-${tema}`;

  if (!nama || !pesan) {
    showResult('Nama dan pesan wajib diisi.', true);
    return;
  }

  const { data, error } = await supabase
    .from('kado')
    .insert({
      id,
      nama,
      pesan,
      tema,
      background
    })
    .select();

  if (error) {
    console.error(error);
    showResult(`Gagal membuat kado: ${error.message}`, true);
    return;
  }

  console.log(data);
  showResult('Kado berhasil dibuat!');
  form.reset();
});
