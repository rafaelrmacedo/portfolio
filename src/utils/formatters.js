export function formatBioText(text) {
  if (!text) return '';
  return text.replace(
    /\*\*(.*?)\*\*/g,
    '<strong class="text-white font-semibold border-b border-dashed border-emerald-600">$1</strong>'
  );
}
