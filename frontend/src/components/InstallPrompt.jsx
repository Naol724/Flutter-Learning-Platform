import { useEffect, useState } from 'react'
import { XMarkIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'

const DISMISS_KEY = 'pwa-install-dismissed-at'
const DISMISS_DAYS = 3

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  window.navigator.standalone === true

const isIOS = () => /iphone|ipad|ipod/i.test(window.navigator.userAgent)

// Bottom install banner for the PWA.
// - Chrome/Edge/Android: captures beforeinstallprompt and triggers the
//   native install dialog on click.
// - iOS Safari: shows manual "Share → Add to Home Screen" instructions
//   (Apple doesn't expose a programmatic install prompt).
const InstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [visible, setVisible] = useState(false)
  const [isIOSDevice, setIsIOSDevice] = useState(false)

  useEffect(() => {
    if (isStandalone()) return

    // Respect a recent dismissal
    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0)
    if (Date.now() - dismissedAt < DISMISS_DAYS * 24 * 60 * 60 * 1000) return

    const ios = isIOS()
    setIsIOSDevice(ios)

    const onBeforeInstall = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setVisible(true)
    }
    window.addEventListener('beforeinstallprompt', onBeforeInstall)

    // iOS has no install event — show instructions instead
    if (ios) {
      const t = setTimeout(() => setVisible(true), 2500)
      return () => {
        clearTimeout(t)
        window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      }
    }

    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall)
  }, [])

  const dismiss = () => {
    setVisible(false)
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())) } catch (e) {}
  }

  const install = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') dismiss()
    else setVisible(false)
    setDeferredPrompt(null)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-[380px] z-50 ed-card p-4 shadow-[0_24px_60px_-16px_rgba(28,25,23,0.35)]">
      <button
        onClick={dismiss}
        aria-label="Dismiss"
        className="absolute top-3 right-3 text-stone-400 hover:text-stone-700 transition-colors"
      >
        <XMarkIcon className="w-4 h-4" />
      </button>

      <div className="flex items-start gap-3">
        <span className="w-11 h-11 rounded-xl bg-[#1D4ED8] flex items-center justify-center flex-shrink-0">
          <ArrowDownTrayIcon className="w-5 h-5 text-white" />
        </span>
        <div className="flex-1 min-w-0 pr-4">
          <h3 className="text-sm font-bold text-stone-900">Install Flutter</h3>
          <p className="mt-0.5 text-xs text-stone-500 leading-relaxed">
            {isIOSDevice
              ? 'Tap the Share button in Safari, then "Add to Home Screen" to install the app.'
              : 'Get the full app experience — works offline and launches like a native app.'}
          </p>
          <div className="mt-3 flex items-center gap-2">
            {!isIOSDevice && (
              <button
                onClick={install}
                className="ed-btn !py-2 !px-4 text-xs"
              >
                Install
              </button>
            )}
            <button
              onClick={dismiss}
              className="text-xs text-stone-400 hover:text-stone-600 transition-colors px-2 py-2"
            >
              Not now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InstallPrompt
