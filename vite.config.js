import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        archive: 'archive.html',
        argument: 'argument.html',
        comics: 'comics.html',
        dashboard: 'dashboard.html',
        join: 'join.html',
        login: 'login.html',
        people: 'people.html',
        story: 'story.html',
        submit: 'submit.html'
      }
    }
  }
});
