require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const uri = process.env.MONGODB_URI;
const PORT = process.env.PORT || 5000;
console.log(`uri = ${uri}`);
const app = express();

app.use(express.json());
app.use(cors());

// 5. Connect to our database (the digital filing cabinet).
//
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true, })
	.then(() => console.log('Connected to MongoDB'))
	.catch(err => console.error('Could not connect to MongoDB...', err));

// ... (keep the existing code above this part) ...

// Import our new route files
const inventoryRouter = require('./routes/inventoryRoutes');
const categoryRouter = require('./routes/categoryRoutes');
const locationRouter = require('./routes/locationRoutes');

// Use the new route files
app.use('/inventory', inventoryRouter);
app.use('/categories', categoryRouter);
app.use('/locations', locationRouter);

// ... (keep the existing code below this part) ...

app.listen(PORT, () => console.log(`Server is running on port: ${PORT}`));


