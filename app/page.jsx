"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Checkbox } from "../components/ui/checkbox"
import { Textarea } from "../components/ui/textarea"

import { Search, Copy, Check, Star, Package, Trash2, Download } from "lucide-react"
import { cdnLibraries } from "../lib/famous-libraries"
import { SearchingIndicator } from "../components/ui/loading"

export default function SimpleCDNGenerator() {
  const [searchQuery, setSearchQuery] = useState("")
  const [cdnType, setCdnType] = useState("css")
  const [libraries, setLibraries] = useState([])
  const [selectedLibraries, setSelectedLibraries] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim()) {
        searchLibraries()
      } else {
        loadFamousLibraries()
      }
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [searchQuery, cdnType])

  useEffect(() => {
    loadFamousLibraries()
  }, [])

  const loadFamousLibraries = useCallback(async () => {
    const famousLibs = []

    for (const lib of cdnLibraries.filter((lib) => lib.type === cdnType)) {
      try {
        const response = await fetch(
          `https://api.cdnjs.com/libraries/${encodeURIComponent(lib.name)}?fields=latest,version`,
        )
        const data = await response.json()

        famousLibs.push({
          name: lib.name,
          fileUrl: data.latest || lib.url,
          type: lib.type,
          isFamous: true,
          version: data.version || "latest",
        })
      } catch (error) {
        famousLibs.push({
          name: lib.name,
          fileUrl: lib.url,
          type: lib.type,
          isFamous: true,
          version: "latest",
        })
      }
    }

    setLibraries(famousLibs)
  }, [cdnType])

  const searchLibraries = useCallback(async () => {
    if (!searchQuery.trim()) {
      loadFamousLibraries()
      return
    }

    setIsLoading(true)
    setSelectedLibraries([])

    try {
      const response = await fetch(
        `https://api.cdnjs.com/libraries?search=${encodeURIComponent(searchQuery)}&fields=latest,name,assets,version`,
      )
      const data = await response.json()

      const filteredLibs = []
      const famousLibNames = cdnLibraries.filter((lib) => lib.type === cdnType).map((lib) => lib.name.toLowerCase())

      data.results?.forEach((library) => {
        const isFamous = famousLibNames.includes(library.name.toLowerCase())

        if (library.assets && library.assets.length > 0) {
          const latestAssets = library.assets[0]
          const cssFiles = latestAssets.files?.filter((file) => file.endsWith(".css") || file.endsWith(".min.css")) || []
          const jsFiles = latestAssets.files?.filter(
            (file) => (file.endsWith(".js") || file.endsWith(".min.js")) && !file.endsWith(".css.js"),
          ) || []

          if (cdnType === "css" && cssFiles.length > 0) {
            const cssFile = cssFiles.find((file) => !file.includes(".min.")) || cssFiles[0]
            filteredLibs.push({
              ...library,
              fileUrl: `https://cdnjs.cloudflare.com/ajax/libs/${library.name}/${latestAssets.version}/${cssFile}`,
              type: "css",
              isFamous,
              version: latestAssets.version,
            })
          } else if (cdnType === "js" && jsFiles.length > 0) {
            const jsFile = jsFiles.find((file) => !file.includes(".min.")) || jsFiles[0]
            filteredLibs.push({
              ...library,
              fileUrl: `https://cdnjs.cloudflare.com/ajax/libs/${library.name}/${latestAssets.version}/${jsFile}`,
              type: "js",
              isFamous,
              version: latestAssets.version,
            })
          }
        }
      })

      const sortedLibs = filteredLibs.sort((a, b) => {
        if (a.isFamous && !b.isFamous) return -1
        if (!a.isFamous && b.isFamous) return 1
        return a.name.localeCompare(b.name)
      })

      setLibraries(sortedLibs)
    } catch (error) {
      console.error("Error searching libraries:", error)
      setLibraries([])
    } finally {
      setIsLoading(false)
    }
  }, [searchQuery, cdnType, loadFamousLibraries])

  const handleLibraryToggle = useCallback((library, checked) => {
    if (checked) {
      setSelectedLibraries((prev) => [...prev, library])
    } else {
      setSelectedLibraries((prev) => prev.filter((lib) => lib.name !== library.name))
    }
  }, [])

  const generateTags = useCallback(() => {
    return selectedLibraries
      .map((library) => {
        if (library.type === "css") {
          return `<link rel="stylesheet" href="${library.fileUrl}">`
        } else if (library.type === "js") {
          return `<script src="${library.fileUrl}"></script>`
        } else {
          return `<!-- ${library.name}: ${library.fileUrl} -->`
        }
      })
      .join("\n")
  }, [selectedLibraries])

  const copyToClipboard = useCallback(async () => {
    const tags = generateTags()
    try {
      await navigator.clipboard.writeText(tags)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Failed to copy:", error)
    }
  }, [generateTags])



  const clearSelection = useCallback(() => {
    setSelectedLibraries([])
  }, [])

  const handleKeyPress = useCallback((e) => {
    if (e.key === "Enter") {
      searchLibraries()
    }
  }, [searchLibraries])

  const getTypeInfo = useCallback(() => {
    switch (cdnType) {
      case "css":
        return { label: "CSS Libraries" }
      case "js":
        return { label: "JavaScript Libraries" }
      case "other":
        return { label: "Other Assets" }
      default:
        return { label: "Libraries" }
    }
  }, [cdnType])

  const typeInfo = getTypeInfo()

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">CDN Collector</h1>
              <p className="text-sm text-slate-600">Find and generate CDN links for popular libraries</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Search & Filters */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Library Type Selection */}
            <Card className="border border-slate-200 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg text-slate-900">Library Type</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    variant={cdnType === "css" ? "default" : "outline"}
                    onClick={() => setCdnType("css")}
                    className={`${cdnType === "css" 
                      ? "bg-blue-600 hover:bg-blue-700 text-white" 
                      : "border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    CSS
                  </Button>
                  <Button
                    variant={cdnType === "js" ? "default" : "outline"}
                    onClick={() => setCdnType("js")}
                    className={`${cdnType === "js" 
                      ? "bg-blue-600 hover:bg-blue-700 text-white" 
                      : "border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    JavaScript
                  </Button>
                  <Button
                    variant={cdnType === "other" ? "default" : "outline"}
                    onClick={() => setCdnType("other")}
                    className={`${cdnType === "other" 
                      ? "bg-blue-600 hover:bg-blue-700 text-white" 
                      : "border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    Other
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Search */}
            <Card className="border border-slate-200 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg text-slate-900">Search Libraries</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <Input
                    placeholder={`Search ${cdnType.toUpperCase()} libraries...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                  <p className="text-xs text-slate-500">
                    Search automatically triggers after you stop typing
                  </p>
                  <Button 
                    onClick={searchLibraries} 
                    disabled={isLoading || !searchQuery.trim()} 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white disabled:bg-slate-300"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    {isLoading ? "Searching..." : "Search Now"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Selection Summary */}
            {selectedLibraries.length > 0 && (
              <Card className="border border-emerald-200 bg-emerald-50 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-emerald-900">
                          {selectedLibraries.length} Selected
                        </p>
                        <p className="text-sm text-emerald-700">
                          {selectedLibraries.length === 1 ? "library" : "libraries"} ready to export
                        </p>
                      </div>
                    </div>
                    <Button
                      onClick={clearSelection}
                      variant="outline"
                      size="sm"
                      className="border-emerald-300 text-emerald-700 hover:bg-emerald-100"
                    >
                      <Trash2 className="w-3 h-3 mr-1" />
                      Clear
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Results & Output */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Library Results */}
            {libraries.length > 0 && (
              <Card className="border border-slate-200 shadow-sm">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-slate-900">
                      {typeInfo.label} ({libraries.length})
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Star className="w-4 h-4 text-yellow-500" />
                      Popular libraries
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  {isLoading ? (
                    <SearchingIndicator />
                  ) : (
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {libraries.map((library) => (
                        <div
                          key={library.name}
                          className={`flex items-start gap-3 p-4 rounded-lg border transition-all ${
                            selectedLibraries.some((lib) => lib.name === library.name)
                              ? "border-blue-200 bg-blue-50"
                              : library.isFamous
                              ? "border-yellow-200 bg-yellow-50"
                              : "border-slate-200 bg-white hover:bg-slate-50"
                          }`}
                        >
                          <Checkbox
                            id={library.name}
                            checked={selectedLibraries.some((lib) => lib.name === library.name)}
                            onCheckedChange={(checked) => handleLibraryToggle(library, checked)}
                            className="mt-1"
                          />
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <label htmlFor={library.name} className="font-semibold text-slate-900 cursor-pointer">
                                {library.name}
                              </label>
                              {library.isFamous && (
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              )}
                              {library.version && (
                                <span className="px-2 py-1 text-xs bg-slate-100 text-slate-700 rounded-full">
                                  v{library.version}
                                </span>
                              )}
                            </div>
                            
                            <p className="text-sm text-slate-600 font-mono break-all">
                              {library.fileUrl}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Generated Output */}
            <Card className="border border-slate-200 shadow-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-slate-900">Generated CDN Tags</CardTitle>
                  {selectedLibraries.length > 0 && (
                    <Button 
                      onClick={copyToClipboard} 
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 mr-2" />
                          Copy Tags
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Textarea
                  value={generateTags()}
                  readOnly
                  placeholder="Select libraries to generate CDN tags..."
                  className="min-h-48 font-mono text-sm bg-slate-900 text-green-400 border-slate-300 resize-none"
                  style={{
                    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  }}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
