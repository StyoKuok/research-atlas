import {defineConfig} from 'vite';
export default defineConfig({
  base:'./',
  cacheDir:'.cache/vite',
  server:{port:5173,host:'127.0.0.1'},
  build:{
    outDir:'dist',
    rolldownOptions:{output:{codeSplitting:{groups:[
      {name:'graph-runtime',test:/node_modules/},
      {name:'research-data',test:/data\/atlas\.json/}
    ]}}}
  }
});
