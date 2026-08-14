// Livereload Client Script
// Automatically detects file changes and reloads the browser

(function() {
  const LiveReload = {
    host: location.hostname || 'localhost',
    port: 35729,
    protocol: location.protocol === 'https:' ? 'wss' : 'ws',
    reloadDelay: 100,
    
    connect() {
      try {
        const url = `${this.protocol}://${this.host}:${this.port}/livereload`;
        console.log(`🔄 Attempting to connect to LiveReload at ${url}`);
        
        this.socket = new WebSocket(url);
        
        this.socket.onopen = () => {
          console.log('✅ LiveReload connected! File changes will auto-refresh.');
        };
        
        this.socket.onmessage = (event) => {
          const message = JSON.parse(event.data);
          
          if (message.command === 'reload') {
            console.log('📝 File changed - Reloading page...');
            setTimeout(() => {
              location.reload();
            }, this.reloadDelay);
          }
        };
        
        this.socket.onerror = (error) => {
          console.warn('⚠️ LiveReload error:', error);
        };
        
        this.socket.onclose = () => {
          console.log('❌ LiveReload disconnected. Retrying in 3 seconds...');
          setTimeout(() => this.connect(), 3000);
        };
      } catch (error) {
        console.warn('LiveReload not available:', error);
      }
    }
  };
  
  // Start LiveReload connection
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => LiveReload.connect());
  } else {
    LiveReload.connect();
  }
  
  window.LiveReload = LiveReload;
})();
