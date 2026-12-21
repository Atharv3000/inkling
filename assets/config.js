/* Inkling configuration.
   Accounts are optional. Leave both values empty and the site runs with progress saved in each browser.
   To turn on sign-in and cross-device sync, create a free Supabase project, run supabase/schema.sql in it,
   then paste the project URL and the public anon key below (Project Settings > API). The anon key is meant to be public. */
window.ALMANAC_CONFIG = {
  supabaseUrl: "https://wqutlimkadwojwfiwxgp.supabase.co",
  supabaseAnonKey: "sb_publishable_Qbpiuf2tZUnUydhY2oPOtA_Fod4ur9e",  // publishable key: safe to be public; row level security protects the data
  googleSignIn: true,   // shows "Continue with Google". Needs the Google provider switched on in Supabase (see SETUP-ACCOUNTS.md); set to false to hide it
  // Google web client ID (public). With it, Google's sign-in opens on this site, so Google's screen names this site
  // instead of the Supabase project address. Leave empty to use Supabase's redirect sign-in instead.
  googleClientId: "146968533167-f7od11odv71l4mpjcka0m3ol6d41at77.apps.googleusercontent.com"
};
