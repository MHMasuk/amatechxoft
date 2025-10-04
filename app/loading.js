export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-navy-600 mb-4"></div>
        <h2 className="text-2xl font-bold text-navy-600">
          amatechxoft
        </h2>
        <p className="text-slate-600 mt-2">Loading...</p>
      </div>
    </div>
  );
}