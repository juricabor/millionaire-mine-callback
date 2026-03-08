const express = require('express');
const admin = require('firebase-admin');
const app = express();
app.use(express.json());

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

app.post('/callback', async (req, res) => {
  const { userId, reward } = req.body;
  try {
    const doc = await admin.firestore()
      .collection('users')
      .doc(userId)
      .get();

    if (doc.exists && doc.data().level >= 20) {
      res.json({ status: 'approved' });
    } else {
      res.json({ status: 'denied' });
    }
    if (doc.exists && doc.data().level >= 2000) {
      res.json({ status: 'approved' });
    } else {
      res.json({ status: 'denied' });
    }
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(3000, () => console.log('Server running on port 3000'));