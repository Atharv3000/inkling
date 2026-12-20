/* Inkling configuration.
   Accounts are optional. Leave both values empty and the site runs with progress saved in each browser.
   To turn on sign-in and cross-device sync, create a free Supabase project, run supabase/schema.sql in it,
   then paste the project URL and the public anon key below (Project Settings > API). The anon key is meant to be public. */
window.ALMANAC_CONFIG = {
  supabaseUrl: "https://wqutlimkadwojwfiwxgp.supabase.co",
  supabaseAnonKey: "sb_publishable_Qbpiuf2tZUnUydhY2oPOtA_Fod4ur9e",  // publishable key: safe to be public; row level security protects the data
  googleSignIn: true    // shows "Continue with Google". Needs the Google provider switched on in Supabase (see SETUP-ACCOUNTS.md); set to false to hide it
};
