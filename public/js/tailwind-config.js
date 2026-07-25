/* Tailwind Play CDN theme tokens. Must load as a classic script immediately
   after the CDN <script> tag, before the page renders. */

tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: '#00305B',
        ink2: '#22384D',
        fog: '#F4F7F9',
        blue: '#377DBD',
        bluelight: '#8FB9DF',
        azure: '#0F4C85',
        mist: '#EAF4F6',
        mutedtext: '#525252',
        hairline: '#DCE4EA',
      },
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      }
    }
  }
}
