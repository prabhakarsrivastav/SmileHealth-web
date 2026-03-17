import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import compression from "vite-plugin-compression";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "/", // Ensure root path is set correctly
  server: {
    host: "::",
    port: 8081,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  plugins: [
    react(), 
    mode === "development" && componentTagger(),
    // Add compression for gzip and brotli
    compression({
      verbose: true,
      disable: false,
      threshold: 10240,
      algorithm: 'gzip',
      ext: '.gz',
    }),
    compression({
      verbose: true,
      disable: false,
      threshold: 10240,
      algorithm: 'brotliCompress',
      ext: '.br',
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Optimize for smaller output
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: mode === "production",
        drop_debugger: mode === "production",
      },
    },
    // Target ES 2020 for better browser support
    target: 'es2020',
    // Increase rollup output optimization
    rollupOptions: {
      output: {
        // Proper chunk naming for debugging and caching
        chunkFileNames: 'assets/chunk-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
        manualChunks: (id) => {
          // Vendor chunks - rarely change, cache well
          if (id.includes('node_modules')) {
            if (id.includes('react')) {
              return 'vendor-react';
            }
            if (id.includes('@radix-ui')) {
              return 'vendor-ui';
            }
            if (id.includes('@tanstack/react-query')) {
              return 'vendor-query';
            }
            if (id.includes('embla-carousel')) {
              return 'vendor-carousel';
            }
            if (id.includes('framer-motion')) {
              return 'vendor-animation';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            return 'vendor-other';
          }
          
          // UI components chunk
          if (id.includes('src/components/ui')) {
            return 'ui-components';
          }
          
          // Section components
          if (id.includes('src/components') && (
            id.includes('Section') || 
            id.includes('Carousel') || 
            id.includes('Modal')
          )) {
            return 'components-sections';
          }
        },
      },
    },
    // More aggressive optimization
    chunkSizeWarningLimit: 800,
    sourcemap: false, // Disable sourcemaps in production for smaller bundles
    reportCompressedSize: false,
  },
  // Optimize CSS
  css: {
    postcss: './postcss.config.js',
  },
}));

