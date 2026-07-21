/**
 * Poppins font family names, matching designs/cal-setting.png's typeface
 * (the system font is a visibly different, more humanist sans). Linked
 * natively via react-native.config.js -> assets/fonts; see UIAppFonts in
 * Info.plist (iOS) and android/app/src/main/assets/fonts (Android).
 *
 * Each weight is registered as its own family name rather than one
 * "Poppins" family with weight variants, so styles should set fontFamily
 * only and skip fontWeight — pairing a mismatched fontWeight with these
 * risks iOS synthesizing a fake bold/italic on top of the real glyphs.
 */
const FONTS = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  semiBold: 'Poppins-SemiBold',
  bold: 'Poppins-Bold',
};

export default FONTS;
