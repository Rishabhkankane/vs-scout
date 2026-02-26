import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}','./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: {
        brand: {
          50:'#f0f4ff',100:'#e0e9ff',200:'#c7d6fe',300:'#a4bafd',
          400:'#7b93fb',500:'#5b6df8',600:'#4550ed',700:'#3940d6',
          800:'#3035ac',900:'#2c3188',950:'#1a1d52'
        }
      },
      animation: { 'fade-in':'fadeIn 0.2s ease-out','slide-up':'slideUp 0.2s ease-out' },
      keyframes: {
        fadeIn:{'0%':{opacity:'0'},'100%':{opacity:'1'}},
        slideUp:{'0%':{opacity:'0',transform:'translateY(8px)'},'100%':{opacity:'1',transform:'translateY(0)'}}
      }
    }
  },
  plugins: []
}
export default config
