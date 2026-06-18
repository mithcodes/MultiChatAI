import React from 'react'
import { captureError } from '../../utils/errorTracker'

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      hasError: false,
      message: '',
    }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'The app crashed unexpectedly.',
    }
  }

  componentDidCatch(error, errorInfo) {
    captureError('react-boundary', error, {
      componentStack: errorInfo?.componentStack || '',
    })
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#101215] px-4 text-white">
          <div className="w-full max-w-[560px] rounded-[28px] border border-white/10 bg-[#1a1f24] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
            <h1 className="text-2xl font-semibold">Something went wrong</h1>
            <p className="mt-3 text-sm text-[#b7c0c8]">{this.state.message}</p>
            <p className="mt-3 text-sm text-[#8f9aa3]">
              Open the browser console to inspect the latest error details and stack trace.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-5 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#111317]"
            >
              Reload app
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
