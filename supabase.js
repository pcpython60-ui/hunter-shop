const SUPABASE_URL = "HALKAN_GELI_PROJECT_URL";
const SUPABASE_KEY = "HALKAN_GELI_PUBLISHABLE_KEY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
async function adminLogout() {
    await supabaseClient.auth.signOut();
    location.reload();
}