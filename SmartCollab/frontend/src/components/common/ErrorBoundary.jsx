import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // you could send error to logging service here
    // console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
          <div className="max-w-2xl bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Erreur d'application</h2>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">Une erreur inattendue est survenue. Rechargez la page ou contactez l'administrateur.</p>
            <details className="text-xs text-gray-500 dark:text-gray-400 whitespace-pre-wrap" style={{ maxHeight: 300, overflow: 'auto' }}>
              {String(this.state.error && (this.state.error.stack || this.state.error))}
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
