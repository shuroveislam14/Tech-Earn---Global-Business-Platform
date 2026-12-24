const admin=require('firebase-admin');
function db(){if(!admin.apps.length){if(!process.env.FIREBASE_SERVICE_ACCOUNT_BASE64||!process.env.FIREBASE_DATABASE_URL)throw new Error('Firebase RTDB server credentials are not configured');const service=JSON.parse(Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64,'base64').toString('utf8'));admin.initializeApp({credential:admin.credential.cert(service),databaseURL:process.env.FIREBASE_DATABASE_URL});}return admin.database();}
module.exports={db};
