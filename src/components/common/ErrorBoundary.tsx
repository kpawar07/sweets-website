import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('Mahalaxmi Sweets ErrorBoundary:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FFFCF6] px-4 py-12">
          <div className="max-w-md w-full bg-[#FFFFFF] border border-[#EDE2D2] rounded-2xl p-8 text-center shadow-sm">
            <AlertTriangle className="w-10 h-10 text-[#8B2332] mx-auto mb-3" />
            <h1 className="font-serif text-2xl font-semibold text-[#382820]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#78675B] mt-2 leading-relaxed">
              Please reload the page to return to the Mahalaxmi Sweets showcase.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="mt-6 inline-flex items-center gap-2 bg-[#8B2332] text-[#FFFCF6] px-6 py-2.5 rounded-full text-xs font-medium hover:bg-[#6E1B27] transition-colors min-h-[44px] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#E7C98B]" />
              Return Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
