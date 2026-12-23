
// NurseRoster - Supabase Configuration

const SUPABASE_URL = "https://oxsnggxaseayouocyfzx.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_nddDMzan2MZtQ77trvjklg_MAFrQpd4";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

console.log("NurseRoster Supabase configuration loaded.");
