import { useState } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  CircularProgress,
  Alert,
} from '@mui/material'
import { useStrapi } from '@/hooks/useStrapi'

// 定義店家資料的型別
interface StoreAttributes {
  name: string
  lat?: number
  lng?: number
  address?: string
  [key: string]: any
}

function App() {
  const [selectedStore, setSelectedStore] = useState<StoreAttributes | null>(null)

  // 使用 useStrapi hook 從 Strapi 取得店家資料
  const { data: stores, loading, error } = useStrapi<StoreAttributes>({
    contentType: 'stores',
  })

  // 處理選單變更
  const handleStoreChange = (event: any) => {
    if (!stores) return
    
    setSelectedStore(stores.find((store: StoreAttributes) => store.id === event.target.value))
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* 頂部 Bar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            提拉米蘇地圖
          </Typography>

          {/* 店家下拉式選單 */}
          <FormControl
            variant="outlined"
            sx={{
              minWidth: 200,
              backgroundColor: 'background.paper',
              borderRadius: 1,
            }}
            size="small"
          >
            <InputLabel id="store-select-label" sx={{ color: 'text.primary' }}>
              選擇店家
            </InputLabel>
            <Select
              labelId="store-select-label"
              id="store-select"
              value={selectedStore?.id}
              onChange={handleStoreChange}
              label="選擇店家"
              disabled={loading || !stores}
              sx={{
                color: 'text.primary',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255, 255, 255, 0.23)',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                },
              }}
            >
              {loading && (
                <MenuItem disabled>
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                  載入中...
                </MenuItem>
              )}
              {!loading && stores && stores.length === 0 && (
                <MenuItem disabled>尚無店家資料</MenuItem>
              )}
              {!loading &&
                stores &&
                stores.map((store) => (
                  <MenuItem key={store.id} value={store.id}>
                    {store.name || `店家 #${store.id}`}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>
        </Toolbar>
      </AppBar>

      {/* 錯誤訊息顯示 */}
      {error && (
        <Box sx={{ p: 2 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      )}

      {/* 主要內容區域 */}
      <Box sx={{ p: 3 }}>
        {selectedStore && stores && (
          <>
            <Box>已選擇店家: {selectedStore.name}</Box>
            <Box>所在位置：{selectedStore.address}</Box>
            <Box>經度：{selectedStore.lng}</Box>
            <Box>緯度：{selectedStore.lat}</Box>
          </>
        )}
      </Box>
    </Box>
  );
}

export default App;