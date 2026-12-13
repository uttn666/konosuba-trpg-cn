// iOS 隐私模式 / 禁用网站数据时，直接访问 localStorage 可能抛异常；
// 所有读写都走这里，避免初始化阶段整页白屏。
export function storeGet(key, fallback = null) {
  try {
    const v = window.localStorage.getItem(key)
    return v == null ? fallback : v
  } catch (e) {
    return fallback
  }
}

export function storeSet(key, value) {
  try {
    window.localStorage.setItem(key, value)
    return true
  } catch (e) {
    return false
  }
}

export function storeJSON(key, fallback) {
  try {
    const v = window.localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch (e) {
    return fallback
  }
}
