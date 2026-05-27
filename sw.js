self.addEventListener('push', () => {
    self.registration.sendNotification('send message', {});
});
