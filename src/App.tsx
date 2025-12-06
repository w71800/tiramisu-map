import { useState, useEffect } from 'react'
import { strapi, queryBuilder } from '@/lib/strapi'
import { Button } from '@mui/material'

function App() {
  // const [data, setData] = useState<any[]>([])
  // const [loading, setLoading] = useState(false)
  // const [error, setError] = useState<string | null>(null)

  // 示範 Strapi 連接的函數
  // const fetchData = async () => {
  //   setLoading(true)
  //   setError(null)
    
  //   try {
  //     // 這裡假設您有一個名為 'articles' 的 content type
  //     // 您可以根據實際的 Strapi 設定修改這個部分
  //     const response = await strapi.find('articles', 
  //       queryBuilder.combine(
  //         queryBuilder.pagination(1, 10),
  //         queryBuilder.sort('createdAt', 'desc')
  //       )
  //     )
  //     setData(response.data)
  //   } catch (err) {
  //     setError('無法連接到 Strapi 伺服器。請確認 Strapi 已啟動並且設定正確。')
  //     console.error('Strapi 連接錯誤:', err)
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  return (
    <Button variant="contained" color="primary">
      Hello World
    </Button>
  )
}

export default App