const SUPABASE_URL = 'https://ipildibkovtwpklkrcux.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlwaWxkaWJrb3Z0d3BrbGtyY3V4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5NzUyODUsImV4cCI6MjA5NzU1MTI4NX0.wSLB6BrA2lly2fC3SfzXfyEnlEmdaulxPWynssaQfxg';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const params = new URLSearchParams(window.location.search);
const kadoId = params.get('id');

async function loadGift() {
  if (!kadoId) {
    document.getElementById('judul').textContent = 'Kado tidak ditemukan';
    document.getElementById('nama-penerima').textContent = 'Link tidak memiliki id.';
    return;
  }

  const { data, error } = await supabase
    .from('kado')
    .select('*')
    .eq('id', kadoId)
    .single();

  if (error || !data) {
    document.getElementById('judul').textContent = 'Kado tidak ditemukan';
    document.getElementById('nama-penerima').textContent = 'Data tidak ada atau belum tersedia.';
    return;
  }

  document.getElementById('judul').textContent = `💕 Untuk ${data.nama} 💕`;
  document.getElementById('nama-penerima').textContent = data.nama;
  document.getElementById('nama-display').textContent = data.nama;
  document.getElementById('pesan').textContent = data.pesan;
  document.body.className = data.background || 'bg-pink';
  document.getElementById('flower').classList.add(data.tema || 'pink');
}

function bukaIntro() {
  document.getElementById('intro-page').classList.remove('active');
  document.getElementById('flower-page').classList.add('active');
}

function playMusik() {
  const musik = document.getElementById('musik');
  if (musik) musik.play();
}

loadGift();
window.bukaIntro = bukaIntro;
window.playMusik = playMusik;
