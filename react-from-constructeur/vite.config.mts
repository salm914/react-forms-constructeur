import { defineConfig } from 'vite'

export default defineConfig({
    build: {
        lib: {
            entry: 'src/libraryEntry.ts',
            name: 'ReactFormWizard',
            formats: ['es', 'cjs'],
            fileName: (format) => format === 'es' ? 'index.js' : 'index.cjs',
            cssFileName: 'style',
        },
        rollupOptions: {
            output: {
                banner: '"use client";',
            },
            external: (id) =>
                id === 'react' ||
                id.startsWith('react/') ||
                id === 'react-redux' ||
                id.startsWith('react-redux/') ||
                id === '@reduxjs/toolkit',
        },
    },
})
