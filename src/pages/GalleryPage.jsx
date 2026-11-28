import { useEffect, useRef, useState } from 'react'
import {
  Images,
  Upload,
  Shield,
  Eye,
  X,
} from 'lucide-react'

const SAMPLE_STUDIES = [
  {
    id: 'study-1',
    title: 'Harsh Midday Shadow Geometry',
    category: 'Example photo',
    date: 'EXAMPLE',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    notes: 'Look at how the shadow and bright wall share the frame. This is an example photo, not a student submission.'
  },
  {
    id: 'study-2',
    title: 'Natural Window Chiaroscuro Portrait',
    category: 'Example photo',
    date: 'EXAMPLE',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
    notes: 'Notice how the light and shadow shape the face. This is an example photo, not a student submission.'
  },
  {
    id: 'study-3',
    title: 'Leading Lines & Wet Asphalt Reflection',
    category: 'Example photo',
    date: 'EXAMPLE',
    imageUrl: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=1200&q=80',
    notes: 'Look for lines and reflections that lead through the frame. This is an example photo, not a student submission.'
  },
  {
    id: 'study-4',
    title: 'Golden Hour Rim Lighting',
    category: 'Example photo',
    date: 'EXAMPLE',
    imageUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=1200&q=80',
    notes: 'Notice the light around the subject and the darker foreground. This is an example photo, not a student submission.'
  }
]

export default function GalleryPage() {
  const [showEmptyState, setShowEmptyState] = useState(false)
  const [localStudies, setLocalStudies] = useState([])
  const [activeModalStudy, setActiveModalStudy] = useState(null)
  const previewUrls = useRef(new Set())

  useEffect(() => () => {
    previewUrls.current.forEach((url) => URL.revokeObjectURL(url))
    previewUrls.current.clear()
  }, [])

  const handleDeviceUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const localUrl = URL.createObjectURL(file)
      previewUrls.current.add(localUrl)
      const newStudy = {
        id: `local-${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ''),
        category: 'Student upload • Temporary local preview',
        date: 'UPLOADED NOW',
        imageUrl: localUrl,
        notes: 'Temporary preview held in this browser session only. The image is not uploaded to cloud storage and will be unavailable after leaving this page.'
      }
      setLocalStudies((prev) => [newStudy, ...prev])
      setShowEmptyState(false)
    }
  }

  const allDisplayedStudies = [...localStudies, ...(showEmptyState ? [] : SAMPLE_STUDIES)]

  return (
    <div className="space-y-10 sm:space-y-14 pb-24">
      {/* Editorial Masthead */}
      <section className="border-b border-[#DCD3C4] pb-6 sm:pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-xs font-mono text-[#C77B43] font-semibold tracking-wider uppercase">
            <Images className="w-3.5 h-3.5 text-[#C77B43]" />
            <span>EXAMPLE PHOTOS AND YOUR UPLOADS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif text-[#242321] tracking-tight font-bold">
            My Photography Gallery
          </h1>

          <p className="text-sm sm:text-base text-[#6E675D] max-w-xl leading-relaxed">
            View example photos and uploads previewed on this device. Uploads are temporary and are not saved to cloud storage.
          </p>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
          {/* Toggle Empty State / Sample State */}
          <button
            type="button"
            onClick={() => setShowEmptyState(!showEmptyState)}
            className="px-3.5 py-2.5 rounded-lg border border-[#DCD3C4] bg-[#E8E0D0] hover:bg-[#DDD4C3] text-xs font-mono text-[#242321] transition-colors"
          >
            {showEmptyState ? 'Show example photos' : 'Show empty gallery'}
          </button>

          {/* Local Device Upload */}
          <label
            htmlFor="gallery-upload"
            className="cursor-pointer inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-[#242321] hover:bg-[#3D3A36] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider font-semibold transition-colors shadow-sm"
          >
            <Upload className="w-4 h-4 text-[#C77B43]" />
            <span>Add a photo</span>
          </label>
          <input
            id="gallery-upload"
            type="file"
            accept="image/*"
            onChange={handleDeviceUpload}
            className="hidden"
          />
        </div>
      </section>

      {/* Security Architecture Callout (Per Plan V1.3) */}
      <section className="p-4 rounded-xl bg-[#E8E0D0] border border-[#DCD3C4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center space-x-2.5 text-[#242321]">
          <Shield className="w-4 h-4 text-[#C77B43] shrink-0" />
          <span>
            EXAMPLE PHOTOS ARE LABELLED &bull; UPLOADS ARE TEMPORARY LOCAL PREVIEWS
          </span>
        </div>
        <span className="text-[#6E675D] text-[11px] bg-[#F2EBDD] px-2.5 py-1 rounded border border-[#DCD3C4]">
          NO CLOUD STORAGE &bull; UPLOADS ARE NOT PERMANENTLY SAVED
        </span>
      </section>

      {/* Main Content Area: Empty State vs Contact Sheet Grid */}
      {allDisplayedStudies.length === 0 ? (
        /* Empty State */
        <section className="border border-dashed border-[#DCD3C4] rounded-2xl bg-[#E8E0D0] p-10 sm:p-16 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#F2EBDD] border border-[#DCD3C4] flex items-center justify-center mx-auto text-[#C77B43] shadow-sm">
            <Images className="w-8 h-8" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#242321]">
              Your gallery is empty
            </h3>
            <p className="text-xs sm:text-sm text-[#6E675D] leading-relaxed">
              Add a photo to preview it temporarily in this browser. It is not uploaded to cloud storage.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <label
              htmlFor="gallery-empty-upload"
              className="cursor-pointer px-5 py-2.5 rounded-lg bg-[#242321] hover:bg-[#3D3A36] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider font-semibold transition-colors shadow-sm"
            >
              Add a photo from this device
            </label>
            <input
              id="gallery-empty-upload"
              type="file"
              accept="image/*"
              onChange={handleDeviceUpload}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => setShowEmptyState(false)}
              className="px-5 py-2.5 rounded-lg border border-[#DCD3C4] bg-[#F2EBDD] hover:bg-[#DDD4C3] text-xs font-mono text-[#242321] transition-colors"
            >
              View example photos
            </button>
          </div>
        </section>
      ) : (
        /* Populated Contact Sheet Grid */
        <section className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-[#6E675D] border-b border-[#DCD3C4] pb-2">
            <span>SHOWING {allDisplayedStudies.length} PHOTOS</span>
            <span>EXAMPLES AND LOCAL PREVIEWS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allDisplayedStudies.map((study) => (
              <div
                key={study.id}
                className="bg-[#E8E0D0] border border-[#DCD3C4] hover:border-[#C77B43]/60 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 group shadow-sm hover:shadow-md"
              >
                <div>
                  {/* Photo Frame */}
                  <div className="relative aspect-[4/3] bg-[#242321] overflow-hidden">
                    <img
                      src={study.imageUrl}
                      alt={study.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />

                    {/* Top Tag */}
                    <div className="absolute top-2.5 left-2.5 bg-[#242321]/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-mono text-[#F2EBDD] truncate max-w-[80%]">
                      {study.category}
                    </div>

                  </div>

                  {/* Study Details */}
                  <div className="p-4 sm:p-5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#6E675D]">
                      <span>{study.date}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-serif font-bold text-[#242321] group-hover:text-[#C77B43] transition-colors leading-snug">
                      {study.title}
                    </h3>

                    <p className="text-xs text-[#6E675D] line-clamp-2 leading-relaxed">
                      {study.notes}
                    </p>
                  </div>
                </div>

                {/* Inspect Button */}
                <div className="p-4 sm:p-5 pt-0">
                  <button
                    type="button"
                    onClick={() => setActiveModalStudy(study)}
                    className="w-full py-2 rounded-lg bg-[#242321] hover:bg-[#3D3A36] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#C77B43]" />
                    <span>View photo</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Archival Frame Inspection Modal */}
      {activeModalStudy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#242321]/80 backdrop-blur-sm">
          <div className="bg-[#F2EBDD] border border-[#DCD3C4] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-4 sm:p-6 border-b border-[#DCD3C4] flex items-center justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#C77B43] font-bold">
                  {activeModalStudy.category}
                </span>
                <h3 className="font-serif font-bold text-xl text-[#242321]">
                  {activeModalStudy.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalStudy(null)}
                className="p-1.5 rounded-lg hover:bg-[#E8E0D0] text-[#242321] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image View */}
            <div className="px-4 sm:px-6">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#242321]">
                <img
                  src={activeModalStudy.imageUrl}
                  alt={activeModalStudy.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Modal Technical Metadata & Critique */}
            <div className="p-4 sm:p-6 space-y-3 bg-[#E8E0D0] border-t border-[#DCD3C4] text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#6E675D]">
                <div>
                  <strong className="text-[#242321]">PHOTO TYPE:</strong>{' '}
                  {activeModalStudy.category}
                </div>
                <div>
                  <strong className="text-[#242321]">LABEL:</strong> {activeModalStudy.date}
                </div>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-[11px] text-[#C77B43] font-bold uppercase tracking-wider block">
                  Photo notes:
                </span>
                <p className="text-[#33312D] leading-relaxed">
                  {activeModalStudy.notes}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveModalStudy(null)}
                  className="px-4 py-2 rounded-lg bg-[#242321] text-[#F2EBDD] font-mono text-xs uppercase tracking-wider font-semibold hover:bg-[#3D3A36]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
