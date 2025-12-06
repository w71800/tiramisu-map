import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import App from './App.tsx'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#D09A65', // 中棕色 - 蛋糕層主色（佔比顯著，作為主要交互色）
      light: '#E8B88A', // 較淺的棕色
      dark: '#B8824A', // 較深的棕色
      contrastText: '#FFFFFF', // 白色文字確保對比度
    },
    secondary: {
      main: '#F3E9D2', // 奶油色 - 奶油層（佔比顯著，作為次要元素色）
      light: '#F9F5ED', // 更淺的奶油色
      dark: '#E8D9B8', // 較深的奶油色
      contrastText: '#5E4224', // 深棕色文字確保可讀性
    },
    info: {
      main: '#5E4224', // 深紅棕色 - 可可粉/咖啡豆（點綴色，用於強調）
      light: '#7A5A3A', // 較淺的深棕色
      dark: '#4A3319', // 更深的棕色
      contrastText: '#F3E9D2', // 奶油色文字
    },
    background: {
      default: '#FFFFFF', // 淺米色背景（圖片背景色，佔比最大）
      paper: '#F3E9D2', // 卡片/紙張使用奶油色
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
)
