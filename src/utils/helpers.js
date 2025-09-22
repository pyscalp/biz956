/**
 * Helper function to generate a simple SVG placeholder.
 * @param {number} width - Width of the SVG.
 * @param {number} height - Height of the SVG.
 * @param {string} text - Text to display in the SVG.
 * @param {string} bgColor - Background color of the SVG.
 * @returns {string} - Base64 encoded SVG string.
 */
export const generateSvgPlaceholder = (width, height, text, bgColor = '#ccc') => {
  const svg = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="${width}" height="${height}" fill="${bgColor}"/>
    <text x="50%" y="50%" font-family="Arial" font-size="20" fill="white" text-anchor="middle" alignment-baseline="middle">${text}</text>
  </svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};