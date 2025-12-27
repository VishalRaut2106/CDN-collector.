import React from 'react'

export function SearchingIndicator() {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-slate-600">Searching libraries...</span>
      </div>
    </div>
  )
}