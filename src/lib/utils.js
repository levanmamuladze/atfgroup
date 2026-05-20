export function formatDate(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('el-GR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('el-GR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export const categoryLabels = {
  tax: 'Φορολογία',
  labor: 'Εργατικά',
  announcement: 'Ανακοίνωση',
  advisory: 'Συμβουλευτική',
  general: 'Γενικά',
};

export const categoryOptions = [
  { value: 'tax', label: 'Φορολογία' },
  { value: 'labor', label: 'Εργατικά' },
  { value: 'announcement', label: 'Ανακοίνωση' },
  { value: 'advisory', label: 'Συμβουλευτική' },
  { value: 'general', label: 'Γενικά' },
];

export function generateSlug(title) {
  const greekToLatin = {
    'α': 'a', 'β': 'v', 'γ': 'g', 'δ': 'd', 'ε': 'e', 'ζ': 'z',
    'η': 'i', 'θ': 'th', 'ι': 'i', 'κ': 'k', 'λ': 'l', 'μ': 'm',
    'ν': 'n', 'ξ': 'x', 'ο': 'o', 'π': 'p', 'ρ': 'r', 'σ': 's',
    'ς': 's', 'τ': 't', 'υ': 'y', 'φ': 'f', 'χ': 'ch', 'ψ': 'ps',
    'ω': 'o', 'ά': 'a', 'έ': 'e', 'ή': 'i', 'ί': 'i', 'ό': 'o',
    'ύ': 'y', 'ώ': 'o', 'ϊ': 'i', 'ϋ': 'y', 'ΐ': 'i', 'ΰ': 'y',
  };

  return title
    .toLowerCase()
    .split('')
    .map((char) => greekToLatin[char] || char)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, 80);
}
