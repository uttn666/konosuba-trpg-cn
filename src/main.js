import { createApp } from 'vue'
import App from './App.vue'
import './styles.css'

createApp(App).mount('#app')

// PWA 离线缓存（仅 http/https 环境，file:// 双击场景自动跳过）
// 调试/修复：在地址后加 ?nosw=1 会注销旧 Service Worker 并清空本站缓存
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  const reset = /[?&]nosw=1/.test(location.search)
  if (reset) {
    const jobs = []
    if (navigator.serviceWorker.getRegistrations) {
      jobs.push(navigator.serviceWorker.getRegistrations().then(rs => Promise.all(rs.map(r => r.unregister()))))
    }
    if (window.caches && caches.keys) {
      jobs.push(caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))))
    }
    Promise.all(jobs).catch(() => {}).then(() => {
      try {
        if (!sessionStorage.getItem('kt-nosw-reloaded')) {
          sessionStorage.setItem('kt-nosw-reloaded', '1')
          location.replace(location.pathname + location.hash)
        }
      } catch (e) {}
    })
  } else {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {})
    })
  }
}
