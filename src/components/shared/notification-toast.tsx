import { toast } from "sonner"
import { useCallback } from "react"
import { CheckCircle, XCircle, Info, AlertTriangle } from "lucide-react"

export function useNotifications() {
  const showSuccess = useCallback((title: string, description?: string) => {
    toast.custom(
      (t) => (
        <div
          onClick={() => toast.dismiss(t)}
          className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 shadow-lg dark:border-emerald-900/50 dark:bg-emerald-950/50"
        >
          <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div>
            <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-100">{title}</p>
            {description && (
              <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5">{description}</p>
            )}
          </div>
        </div>
      ),
      { duration: 4000 }
    )
  }, [])

  const showError = useCallback((title: string, description?: string) => {
    toast.custom(
      (t) => (
        <div
          onClick={() => toast.dismiss(t)}
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 shadow-lg dark:border-red-900/50 dark:bg-red-950/50"
        >
          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
          <div>
            <p className="text-sm font-semibold text-red-900 dark:text-red-100">{title}</p>
            {description && (
              <p className="text-xs text-red-700 dark:text-red-300 mt-0.5">{description}</p>
            )}
          </div>
        </div>
      ),
      { duration: 5000 }
    )
  }, [])

  const showInfo = useCallback((title: string, description?: string) => {
    toast.custom(
      (t) => (
        <div
          onClick={() => toast.dismiss(t)}
          className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 shadow-lg dark:border-blue-900/50 dark:bg-blue-950/50"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
          <div>
            <p className="text-sm font-semibold text-blue-900 dark:text-blue-100">{title}</p>
            {description && (
              <p className="text-xs text-blue-700 dark:text-blue-300 mt-0.5">{description}</p>
            )}
          </div>
        </div>
      ),
      { duration: 4000 }
    )
  }, [])

  const showWarning = useCallback((title: string, description?: string) => {
    toast.custom(
      (t) => (
        <div
          onClick={() => toast.dismiss(t)}
          className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 shadow-lg dark:border-amber-900/50 dark:bg-amber-950/50"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">{title}</p>
            {description && (
              <p className="text-xs text-amber-700 dark:text-amber-300 mt-0.5">{description}</p>
            )}
          </div>
        </div>
      ),
      { duration: 4000 }
    )
  }, [])

  return { showSuccess, showError, showInfo, showWarning }
}
