/**
 * Saborê — Configuração do tema Tailwind (CDN)
 * Carregado após o CDN do Tailwind.
 */
window.tailwind = window.tailwind || {};
window.tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF4EF',
          100: '#FFE3D6',
          200: '#FFC6AD',
          300: '#FFA17C',
          400: '#F97C4E',
          500: '#E4572E',
          600: '#C8421C',
          700: '#9E3217',
          800: '#7A2916',
          900: '#5E2415'
        },
        ink: '#1F241F',
        cream: '#FFFBF6',
        sage: '#3F6B4F'
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif']
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(31, 36, 31, 0.12)',
        card: '0 18px 50px -20px rgba(228, 87, 46, 0.35)'
      }
    }
  }
};
