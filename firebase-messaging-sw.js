importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBtAvjrWlo65fLNLzqDm2o-xpc_JnZGoSc",
  authDomain: "a-store-7fb87.firebaseapp.com",
  databaseURL: "https://a-store-7fb87-default-rtdb.firebaseio.com",
  projectId: "a-store-7fb87",
  storageBucket: "a-store-7fb87.appspot.com",
  messagingSenderId: "880586037456",
  appId: "1:880586037456:web:11f2bade20e45c458f26d5",
  measurementId: "G-NK8H5H9GSW"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'تنبيه جديد';
  const options = {
    body: payload.notification?.body || '',
    data: payload.data || {}
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.link || '/';
  event.waitUntil(clients.openWindow(targetUrl));
});
