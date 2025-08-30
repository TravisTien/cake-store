import { createApp } from 'vue'
// import App from './App.vue'
import ProductList from './pages/ProductList.vue'

// 引入 Vuetify 樣式
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import './style.css'

// 引入 Icon（可選）
// import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components,
  directives,
})

createApp(ProductList)
  .use(vuetify)
  .mount('#app')