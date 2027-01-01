const CACHE_NAME = 'kai-v1.1.0';
const OLD_CACHES = ['kai-v1.0.0', 'kai-v1.0', 'kai-cache-v1'];
// In your activate handler:
event.waitUntil(
  caches.keys().then(keys =>
    Promise.all(
      keys.filter(k => !k.startsWith('kai-v1.1.0')).map(k => caches.delete(k))
    )
  )
);