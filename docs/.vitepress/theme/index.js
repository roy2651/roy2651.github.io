import DefaultTheme from 'vitepress/theme'
import BlogLayout from './BlogLayout.vue'
import './brand.css'

export default {
  extends: DefaultTheme,
  Layout: BlogLayout,
}
