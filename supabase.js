const SUPABASE_URL = "https://yplbqrheferqksrscwkv.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_D2_lp2gjNJkpJFdVN_rDOA_jlS3M4-o";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
async function adminLogout() {
    await supabaseClient.auth.signOut();
    location.reload();
}
