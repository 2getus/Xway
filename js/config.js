window.XWAY_CONFIG = {
  // Stessa istanza SupaUpoint di Upoint e DMTdesk
  supabaseUrl: "https://cxeunwzelvjgwhdbjbji.supabase.co",
  supabasePublishableKey:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN4ZXVud3plbHZqZ3doZGJqYmppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1MzgyNDEsImV4cCI6MjExMjExNDI0MX0.DXoaOOdfze8M06XJhBN-q5AtA987PE4ZPcufgo_XiTs",

  // Proxy serverless Vercel verso Gemini
  geminiProxyUrl: "/api/gemini",
  geminiModel: "gemini-3.5-flash-lite",

  // URL di ritorno verso Upoint
  upointReturnUrl: "https://upoint-alpha.vercel.app/"
};
