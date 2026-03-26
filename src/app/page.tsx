"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, ExternalLink, Zap, Copy, Check, Code2, Rocket, Settings } from "lucide-react"

interface ApiEndpoint {
  name: string
  method: string
  path: string
  description: string
  body?: object
}

const endpoints: ApiEndpoint[] = [
  {
    name: "Info",
    method: "GET",
    path: "/api/info",
    description: "Returns function metadata including runtime and version info",
  },
  {
    name: "Get User",
    method: "GET",
    path: "/api/users/42",
    description: "Fetch a user by dynamic URL path parameter",
  },
  {
    name: "Create User",
    method: "POST",
    path: "/api/users",
    description: "Create a new user with JSON request body",
    body: { username: "alice", email: "alice@example.com" },
  },
  {
    name: "Search",
    method: "GET",
    path: "/api/search?q=python&limit=3",
    description: "Search with query parameters and pagination support",
  },
]

export default function Home() {
  const [results, setResults] = useState<Record<string, { data: string; status: number } | null>>({})
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({})
  const [copied, setCopied] = useState(false)

  const handleApiCall = async (endpoint: ApiEndpoint) => {
    const key = `${endpoint.method}:${endpoint.path}`
    setLoadingStates(prev => ({ ...prev, [key]: true }))
    const options: RequestInit = {
      method: endpoint.method,
      headers: { "Content-Type": "application/json" },
    }
    if (endpoint.body) {
      options.body = JSON.stringify(endpoint.body)
    }
    const response = await fetch(endpoint.path, options)
    const data = await response.json()
    setResults(prev => ({
      ...prev,
      [key]: { data: JSON.stringify(data, null, 2), status: response.status },
    }))
    setLoadingStates(prev => ({ ...prev, [key]: false }))
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExample)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const codeExample = `import json
import time
from http.server import BaseHTTPRequestHandler

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps({
            "message": "Hello from Python Cloud Function!",
            "timestamp": time.time()
        }).encode('utf-8'))`

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="gradient-orb gradient-orb-primary w-[600px] h-[600px] -top-[200px] -left-[200px] animate-pulse-glow" />
      <div className="gradient-orb gradient-orb-secondary w-[500px] h-[500px] top-[30%] -right-[150px] animate-pulse-glow animation-delay-200" />
      <div className="gradient-orb gradient-orb-primary w-[400px] h-[400px] bottom-[10%] left-[20%] animate-pulse-glow animation-delay-400" />

      {/* Python Pattern Decoration */}
      <svg className="python-pattern top-[15%] right-[10%]" viewBox="0 0 110 110" fill="currentColor">
        <path d="M54.5 0C26.55 0 28.3 12.23 28.3 12.23l.03 12.66h26.67v3.8H17.03S0 26.11 0 54.7c0 28.59 14.85 27.57 14.85 27.57h8.86V69.06s-.48-14.85 14.6-14.85h25.13s14.14.23 14.14-13.66V14.74S79.25 0 54.5 0zM40.17 8.52a4.67 4.67 0 110 9.34 4.67 4.67 0 010-9.34z"/>
      </svg>

      {/* Header */}
      <header className="header-border relative z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-end">
            <a
              href="https://github.com/TencentEdgeOne/python-handler-template"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-glow text-gray-400 hover:text-white transition-colors p-2"
              aria-label="GitHub"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          {/* Hero Section */}
          <div className="space-y-6 animate-fade-in-up">
            {/* Title */}
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-400">
                Python
              </span>
              <span className="text-white/60"> + EdgeOne Pages</span>
            </h1>

            {/* Subtitle with underline decoration */}
            <div className="relative inline-block">
              <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Deploy lightweight Python serverless functions on EdgeOne Pages without any web framework dependency. 
                <span className="text-[#3776AB]"> Pure Python</span>, 
                <span className="text-[#FFD43B]"> maximum performance</span>.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-100">
            <a href="https://edgeone.ai/pages/new?from=github&template=python-handler-template" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="btn-primary px-8 py-6 text-lg rounded-xl cursor-pointer">
                <Zap className="w-5 h-5 mr-2" />
                One-Click Deployment
              </Button>
            </a>
            <a href="https://pages.edgeone.ai/document/cloud-functions/python" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="btn-outline px-8 py-6 text-lg rounded-xl cursor-pointer">
                <ExternalLink className="w-5 h-5 mr-2" />
                View Documentation
              </Button>
            </a>
          </div>

          {/* Code Block */}
          <div className="code-block text-left animate-fade-in-up animation-delay-200">
            <div className="code-block-header">
              <svg className="w-5 h-5 text-[#3776AB]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.5 4.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm5.5 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3z"/>
              </svg>
              <span className="text-sm font-mono text-gray-400 flex-1">
                cloud-functions/api/[[default]].py
              </span>
              <button 
                onClick={handleCopy}
                className="p-1.5 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Copy code"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-400" />
                )}
              </button>
            </div>
            <pre className="text-sm text-gray-200 font-mono leading-relaxed p-4 overflow-x-auto">
              <code>{codeExample}</code>
            </pre>
          </div>

          {/* API Endpoints */}
          <div className="space-y-4 animate-fade-in-up animation-delay-300">
            <h2 className="text-lg font-semibold text-gray-300 pb-2 border-b border-[#3776AB]/20">
              API Endpoints
            </h2>
            {endpoints.map(endpoint => {
              const key = `${endpoint.method}:${endpoint.path}`
              const result = results[key]
              const isLoading = loadingStates[key]

              return (
                <div key={key} className="route-card p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`method-badge ${endpoint.method === "POST" ? "method-post" : "method-get"}`}>
                          {endpoint.method}
                        </span>
                        <span className="font-mono text-sm text-gray-200">{endpoint.path}</span>
                      </div>
                      <p className="text-xs text-gray-500">{endpoint.description}</p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleApiCall(endpoint)}
                      disabled={isLoading}
                      className="btn-primary rounded cursor-pointer"
                    >
                      {isLoading ? (
                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin mr-1" />
                      ) : (
                        <Play className="w-3 h-3 mr-1" />
                      )}
                      Call
                    </Button>
                  </div>

                  {endpoint.body && (
                    <div className="request-body px-3 py-2 text-left">
                      <p className="text-xs text-yellow-500/70 mb-1 font-medium">Request Body:</p>
                      <pre className="text-xs text-yellow-300 font-mono whitespace-pre">
{JSON.stringify(endpoint.body, null, 2)}
                      </pre>
                    </div>
                  )}

                  {result && (
                    <div className="api-response text-left">
                      <div className="px-3 py-2 border-b border-green-500/20">
                        <p className="text-xs text-gray-500 font-mono">
                          Response {result.status > 0 ? `(${result.status})` : ""}
                        </p>
                      </div>
                      <pre className="p-3 text-xs overflow-x-auto whitespace-pre">
{result.data}
                      </pre>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="feature-card p-6 text-center animate-fade-in-up animation-delay-100">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#3776AB]/20 to-[#3776AB]/5 flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#3776AB]" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Lightweight</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                No framework overhead, pure Python function with minimal dependencies
              </p>
            </div>

            <div className="feature-card p-6 text-center animate-fade-in-up animation-delay-200">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#FFD43B]/20 to-[#FFD43B]/5 flex items-center justify-center">
                <Rocket className="w-6 h-6 text-[#FFD43B]" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Fast Cold Start</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Minimal dependencies ensure quick initialization and rapid response
              </p>
            </div>

            <div className="feature-card p-6 text-center animate-fade-in-up animation-delay-300">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#3776AB]/20 to-[#FFD43B]/10 flex items-center justify-center">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Full Control</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Direct access to request and response objects for complete flexibility
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer-border relative z-10 mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <span>Powered by</span>
            <a 
              href="https://pages.edgeone.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors flex items-center gap-1"
            >
              <img src="/eo-logo-blue.svg" alt="EdgeOne" width={16} height={16} />
              EdgeOne Pages
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
