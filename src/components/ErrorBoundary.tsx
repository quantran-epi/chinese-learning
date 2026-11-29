import { Component, type ErrorInfo, type ReactNode } from 'react'

interface State { error: Error | null }

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State { return { error } }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App error:', error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="app">
        <div className="card stack">
          <div className="h1">Ứng dụng gặp lỗi</div>
          <div className="muted">Tiến trình học đã được lưu trên thiết bị. Thử tải lại để tiếp tục.</div>
          <button className="btn btn-block" onClick={() => location.reload()}>Tải lại</button>
        </div>
      </div>
    )
  }
}
