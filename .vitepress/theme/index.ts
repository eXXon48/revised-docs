import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import TrafficCoverage from './coverage/TrafficCoverage.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) { app.component('TrafficCoverage', TrafficCoverage); },
} satisfies Theme;
