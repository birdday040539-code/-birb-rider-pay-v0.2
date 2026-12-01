import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const message = error instanceof Error ? error.message : 'เกิดข้อผิดพลาดที่ไม่คาดคิด';
    return { hasError: true, message };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo): void {
    console.error('BIRD RIDER PAY Runtime Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#07090B] text-slate-100 flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-3xl border border-[#D4AF37]/40 bg-[#101418] p-6 text-center shadow-xl">
            <h1 className="font-display text-lg font-semibold text-[#F3D778]">
              พบข้อผิดพลาดในการแสดงผลหน้าจอ
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 min-h-[48px] w-full rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              โหลดหน้าจอใหม่อีกครั้ง
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
