import { useState, useEffect } from 'react'
import { strapi } from '@/lib/strapi'
import { Button } from '@mui/material'

function App() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 示範 Strapi 連接的函數
  const fetchData = async () => {
    setLoading(true)
    setError(null)
    
    try {
      await strapi.find('stores')
    } catch (err) {
      setError('無法連接到 Strapi 伺服器。請確認 Strapi 已啟動並且設定正確。')
      console.error('Strapi 連接錯誤:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return <div>Hello World</div>
}

export default App