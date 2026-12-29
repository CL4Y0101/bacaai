var BACAAI_DEFAULTS = {
  provider: 'gemini',
  openaiKey: '',
  openaiModel: 'gpt-4o-mini',
  anthropicKey: '',
  anthropicModel: 'claude-sonnet-5',
  geminiKey: '',
  geminiModel: 'gemini-2.5-flash',
  customUrl: '',
  customKey: '',
  customModel: '',
  systemPrompt: 'Kamu adalah asisten baca yang menjelaskan dengan ringkas, langsung ke inti, dan jelas dalam Bahasa Indonesia. Beri penjelasan, bukan hanya jawaban akhir.'
};

var BACAAI_MODEL_HINTS = {
  openai: 'cth: gpt-4o-mini, gpt-5-mini',
  anthropic: 'cth: claude-sonnet-5, claude-haiku-4-5',
  gemini: 'cth: gemini-2.5-flash, gemini-3.8-flash',
  custom: 'ID model di endpoint custom-mu'
};

var BACAAI_LIMITS = {
  maxTextChars: 100000,
  maxImageBytes: 5 * 1024 * 1024,
  maxImportItems: 2000,
  maxImportTotalBytes: 50 * 1024 * 1024,
  draftTtlMs: 7 * 24 * 60 * 60 * 1000
};
