import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import '@fontsource/ibm-plex-mono/600.css'
import App from './App.jsx'
import './styles.css'

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ minHeight: '100vh', background: '#f6f4ef', color: '#14171a', padding: '48px 24px', fontFamily: 'system-ui, sans-serif' }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <p style={{ color: '#174e42', fontWeight: 700, letterSpacing: '0.08em' }}>STANISLAV KOSYTSKYY</p>
            <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', lineHeight: 1.05, margin: '16px 0' }}>
              Product-minded Web Developer
            </h1>
            <p style={{ color: '#434c54', lineHeight: 1.65 }}>
              The interactive view could not initialize cleanly in this browser. Contact:{' '}
              <a href="mailto:stanislavkosytskyy@gmail.com">stanislavkosytskyy@gmail.com</a>.
            </p>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
)
