const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const bloodmodel = require('./models/bloodapp'); // Ensure path is correct
require('./connection'); // Connects to your DB

const migrate = async () => {
    try {
        const users = await bloodmodel.find({});
        console.log(`Found ${users.length} users. Starting migration...`);

        for (let user of users) {
            // Check if password looks already hashed (bcrypt hashes start with $2b$ or $2a$)
            if (user.password && !user.password.startsWith('$2')) {
                const saltRounds = 10;
                const hashedPassword = await bcrypt.hash(user.password, saltRounds);
                
                user.password = hashedPassword;
                await user.save();
                console.log(`✅ Hashed password for user: ${user.username}`);
            } else {
                console.log(`⏭️ Skipping ${user.username} (already hashed or empty)`);
            }
        }

        console.log("Migration completed successfully!");
        process.exit(0);
    } catch (err) {
        console.error("Migration failed:", err);
        process.exit(1);
    }
};

migrate();