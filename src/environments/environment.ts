// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,

  // ⬇️ رابط الـ API المحلي (وقت التطوير)
  apiUrl: 'http://localhost:3000/api',

  // ⬇️ روابط السيرفر إذا احتجت تختبر مع السيرفر مباشرة
  baseURL: 'https://api2.dania-althelal.com/api/',
  mediaURL: 'https://api2.dania-althelal.com/storage/images/',
  pdfURL: 'https://api2.dania-althelal.com/storage/pdfs/',
  app_name: 'cars',
  websiteURL: 'https://api2.dania-althelal.com',
  websiteName: 'cars',
  default_country_code: '91',

  // ⬇️ Firebase (غيرها بمفاتيحك الفعلية)
  firebase: {
    apiKey: "YOUR-KEYS",
    authDomain: "YOUR-KEYS",
    databaseURL: "YOUR-KEYS",
    projectId: "YOUR-KEYS",
    storageBucket: "YOUR-KEYS",
    messagingSenderId: "YOUR-KEYS",
    appId: "YOUR-KEYS",
    measurementId: "YOUR-KEYS"
  },

  // ⬇️ مفتاح خرائط Google
  googleMapsKeys: 'AIzaSyDX7k-RJkZptAaMKb8SB-Mf7zhsVQ1ev2w'
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
