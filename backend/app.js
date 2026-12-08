const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// supposed dropped `useNewUrlParser`, and `useUnifiedTopology` in Mongoose 9
// mongoose.connect(process.env.MONGODB_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// });
mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.once('open', () => {
    console.log('Mongo databse conneciton establisehd successfully');
});

app.use('/api', require('../routes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

