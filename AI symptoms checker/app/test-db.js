const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGO_URI;
console.log('Testing connection to:', uri.replace(/:([^@]+)@/, ':****@'));

mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    family: 4
})
    .then(() => {
        console.log('✅ Connection successful with family: 4!');
        process.exit(0);
    })
    .catch(err => {
        console.error('❌ Connection failed with family: 4:');
        console.error(err);
        process.exit(1);
    });
