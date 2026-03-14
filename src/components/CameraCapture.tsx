import { useRef, useState, useCallback } from 'react'
import { Camera, X, RotateCcw } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

interface CameraCaptureProps {
  onCapture: (dataUrl: string) => void
  onClose: () => void
}

export default function CameraCapture({ onCapture, onClose }: CameraCaptureProps) {
  const { t } = useLanguage()
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [streaming, setStreaming] = useState(false)
  const [captured, setCaptured] = useState<string | null>(null)
  const [error, setError] = useState('')
  const streamRef = useRef<MediaStream | null>(null)

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setStreaming(true)
        setCaptured(null)
        setError('')
      }
    } catch {
      setError('Camera access denied or not available.')
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
      streamRef.current = null
    }
    setStreaming(false)
  }, [])

  const capture = () => {
    if (!videoRef.current || !canvasRef.current) return
    const video = videoRef.current
    const canvas = canvasRef.current
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.drawImage(video, 0, 0)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8)
    setCaptured(dataUrl)
    stopCamera()
  }

  const handleUse = () => {
    if (captured) {
      onCapture(captured)
      onClose()
    }
  }

  const handleClose = () => {
    stopCamera()
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-4 relative">
        <button onClick={handleClose} className="absolute top-3 right-3 rtl:right-auto rtl:left-3 p-1.5 hover:bg-gray-100 rounded-lg z-10" aria-label="Close">
          <X size={18} />
        </button>

        <h3 className="text-lg font-bold text-gray-800 mb-3">{t('admin.camera')}</h3>

        {error && <p className="text-sm text-red-500 mb-2">{error}</p>}

        <div className="relative bg-black rounded-xl overflow-hidden aspect-video mb-3">
          {captured ? (
            <img src={captured} alt="Captured" className="w-full h-full object-cover" />
          ) : (
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          )}
        </div>
        <canvas ref={canvasRef} className="hidden" />

        <div className="flex gap-2">
          {!streaming && !captured && (
            <button onClick={startCamera} className="flex-1 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-xl">
              <Camera size={18} /> Start Camera
            </button>
          )}
          {streaming && (
            <button onClick={capture} className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 rounded-xl">
              <Camera size={18} /> Capture
            </button>
          )}
          {captured && (
            <>
              <button onClick={startCamera} className="flex-1 flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2.5 rounded-xl">
                <RotateCcw size={16} /> Retake
              </button>
              <button onClick={handleUse} className="flex-1 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-xl">
                Use Photo
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
