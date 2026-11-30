const SUPABASE_URL = 'https://tnbszoqhbpxwddsxpeyk.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_K1GfM74GMFeqGBuahJu1NQ_n33WC_c7';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}