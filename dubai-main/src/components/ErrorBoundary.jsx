import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F4EC] flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white p-8 rounded-3xl border border-[#E7E2D5] shadow-xl">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#18372A]/10 text-[#18372A] flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#18372A] mb-2">
              Ard Al Jannat Foodstuff
            </h2>
            <p className="font-body text-[#252820]/75 text-sm mb-6">
              A temporary display error occurred. Please click below to refresh the page.
            </p>
            <button
              onClick={this.handleReload}
              className="bg-[#18372A] text-white px-6 py-2.5 rounded-full font-ui text-xs font-bold uppercase tracking-wider hover:bg-[#25110B] transition-all shadow-md"
            >
              Refresh Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

