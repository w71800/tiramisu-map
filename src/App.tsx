import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { strapi, queryBuilder } from '@/lib/strapi'

function App() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 示範 Strapi 連接的函數
  const fetchData = async () => {
    setLoading(true)
    setError(null)
    
    try {
      // 這裡假設您有一個名為 'articles' 的 content type
      // 您可以根據實際的 Strapi 設定修改這個部分
      const response = await strapi.find('articles', 
        queryBuilder.combine(
          queryBuilder.pagination(1, 10),
          queryBuilder.sort('createdAt', 'desc')
        )
      )
      setData(response.data)
    } catch (err) {
      setError('無法連接到 Strapi 伺服器。請確認 Strapi 已啟動並且設定正確。')
      console.error('Strapi 連接錯誤:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Tiramisu Map
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            使用 React + shadcn/ui + Strapi 建立的現代化應用程式
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* 功能展示卡片 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🎨 shadcn/ui
              </CardTitle>
              <CardDescription>
                美觀且可訪問的 UI 組件庫
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                使用 Tailwind CSS 和 Radix UI 建構的現代化組件系統
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🚀 Vite
              </CardTitle>
              <CardDescription>
                快速的建構工具
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                提供極快的開發體驗和優化的生產建構
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                📊 Strapi
              </CardTitle>
              <CardDescription>
                無頭 CMS 後端
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                靈活的內容管理系統，提供 REST API
              </p>
              <Button 
                onClick={fetchData} 
                disabled={loading}
                className="w-full"
              >
                {loading ? '連接中...' : '測試 Strapi 連接'}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Strapi 連接狀態 */}
        {error && (
          <Card className="mt-6 border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">連接錯誤</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{error}</p>
              <p className="text-xs text-muted-foreground mt-2">
                請確認：
                <br />
                1. Strapi 伺服器已啟動（通常在 http://localhost:1337）
                <br />
                2. 環境變數設定正確
                <br />
                3. API 權限已正確配置
              </p>
            </CardContent>
          </Card>
        )}

        {data.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-green-600">連接成功！</CardTitle>
              <CardDescription>
                成功從 Strapi 取得 {data.length} 筆資料
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="text-xs bg-muted p-4 rounded overflow-auto">
                {JSON.stringify(data.slice(0, 2), null, 2)}
              </pre>
            </CardContent>
          </Card>
        )}

        {/* 開發指南 */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>開始開發</CardTitle>
            <CardDescription>
              快速開始指南
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">1. 設定環境變數</h4>
              <p className="text-sm text-muted-foreground">
                在專案根目錄建立 <code className="bg-muted px-1 rounded">.env.local</code> 檔案：
              </p>
              <pre className="text-xs bg-muted p-2 rounded mt-2">
{`VITE_STRAPI_URL=http://localhost:1337
VITE_STRAPI_API_TOKEN=your_api_token_here`}
              </pre>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">2. 啟動 Strapi</h4>
              <p className="text-sm text-muted-foreground">
                確保您的 Strapi 後端服務正在運行
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">3. 開始建構</h4>
              <p className="text-sm text-muted-foreground">
                使用 <code className="bg-muted px-1 rounded">src/lib/strapi.ts</code> 中的工具與後端互動
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App