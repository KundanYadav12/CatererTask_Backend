const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const catererRoutes = require('./routes/catererRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/caterers', catererRoutes);

app.get('/', (req, res) => {
  res.send('Caterer API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
