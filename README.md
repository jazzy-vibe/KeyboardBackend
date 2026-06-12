Keyboard Backend

1. open MongoDB Compass or MongoDB Atlas

2. create a database and collection
(eg. database: note-taking-app, collection: notes)

3. copy MongoDB connection string
mongodb://localhost:27017/<yourMongoDB>

4. open new terminal
bash npm install

5. install dependencies
npm install express mongoose bcryptjs jsonwebtoken dotenv cors
npm install -D nodemon

6. start server
bash node server/server.js

7. create a .env file for 
MONGO_URI=mongodb://localhost:27017/<yourMongoDB>
JWT_SECRET=

_______________________________________________________

DEV LOG

- learned how to use jwt
There wasn't a lot of backend to log