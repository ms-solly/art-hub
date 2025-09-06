"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Database, ExternalLink } from "lucide-react"
import { checkDatabaseSetup } from "@/lib/supabase"

export function DatabaseStatus() {
  const [dbStatus, setDbStatus] = useState<{ exists: boolean; error: string | null } | null>(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const checkStatus = async () => {
      const status = await checkDatabaseSetup()
      setDbStatus(status)
      setChecking(false)
    }
    checkStatus()
  }, [])

  if (checking) {
    return (
      <Card className="bg-blue-500/20 backdrop-blur-md border border-blue-500/30 mb-8">
        <CardContent className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-blue-200">Checking database status...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!dbStatus || dbStatus.exists) {
    return null // Don't show anything if database is working
  }

  return (
    <Card className="bg-yellow-500/20 backdrop-blur-md border border-yellow-500/30 mb-8">
      <CardContent className="p-6">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
          <div className="flex-1">
            <h4 className="text-yellow-200 font-medium mb-2">Database Setup Required</h4>
            <p className="text-yellow-300 text-sm mb-4">
              The database tables haven't been created yet. You're currently viewing demo data.
            </p>
            <div className="space-y-2 text-sm text-yellow-300">
              <p>
                <strong>To set up your database:</strong>
              </p>
              <ol className="list-decimal list-inside space-y-1 ml-4">
                <li>Go to your Supabase project dashboard</li>
                <li>Navigate to the SQL Editor</li>
                <li>
                  Run the setup script from <code>scripts/setup-supabase-fixed.sql</code>
                </li>
                <li>Refresh this page</li>
              </ol>
            </div>
            <div className="flex space-x-3 mt-4">
              <Button
                size="sm"
                className="bg-yellow-600 hover:bg-yellow-700 text-white"
                onClick={() => window.open("https://supabase.com/dashboard", "_blank")}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open Supabase Dashboard
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-yellow-500/50 text-yellow-200 hover:bg-yellow-500/20 bg-transparent"
                onClick={() => window.location.reload()}
              >
                <Database className="w-4 h-4 mr-2" />
                Check Again
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
