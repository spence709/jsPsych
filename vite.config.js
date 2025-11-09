import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'jsPsychFramework',
      fileName: (format) => `jspsych-framework.${format}.js`,
      formats: ['es', 'umd']
    },
    rollupOptions: {
      external: ['jspsych', 'firebase/app', 'firebase/firestore'],
      output: {
        globals: {
          jspsych: 'jsPsych',
          'firebase/app': 'firebase',
          'firebase/firestore': 'firestore'
        }
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
