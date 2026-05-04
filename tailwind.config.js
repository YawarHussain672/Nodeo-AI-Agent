/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'geist': ['Geist', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        'mono': ['Geist Mono', 'ui-monospace', 'Menlo', 'monospace'],
        'serif': ['Instrument Serif', 'serif'],
      },
      colors: {
        'bg': 'var(--bg)',
        'bg-2': 'var(--bg-2)',
        'ink': 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        'muted': 'var(--muted)',
        'line': 'var(--line)',
        'line-2': 'var(--line-2)',
        'card': 'var(--card)',
        'accent': 'var(--accent)',
        'accent-ink': 'var(--accent-ink)',
        'agent-finance': 'var(--agent-finance)',
        'agent-marketing': 'var(--agent-marketing)',
        'agent-research': 'var(--agent-research)',
        'agent-ops': 'var(--agent-ops)',
      },
      borderRadius: {
        'radius': 'var(--radius)',
      },
    },
  },
  plugins: [],
}
