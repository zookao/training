import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { ElDialog } from 'element-plus'

import App from './App.vue'
import router from './router'
import './styles/index.scss'
import { useSiteStore } from './stores/site'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(ElementPlus, { locale: zhCn })

// 统一弹窗行为：点击遮罩、按 ESC 均不关闭（防止误触丢失表单内容）
;(ElDialog.props as any).closeOnClickModal.default = false
;(ElDialog.props as any).closeOnPressEscape.default = false

// 加载站点配置（logo + 站点名称），不阻塞渲染
useSiteStore().load()

app.mount('#app')
