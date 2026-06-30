import DefaultTheme from 'vitepress/theme'
import DirectoryHome from './components/DirectoryHome.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DirectoryHome', DirectoryHome)
  }
}
