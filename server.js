process.on('uncaughtException', (err) => {
    console.error('CRASH:', err)
    process.exit(1)
})

process.on('unhandledRejection', (err) => {
    console.error('UNHANDLED REJECTION:', err)
    process.exit(1)
})


require("dotenv").config();
const app = require("./src/app");
const connectToDB = require("./src/config/database");
const port = process.env.PORT || 3000;

connectToDB();

// app.listen(port, ()=>{
//     console.log(`server is running at port ${port}`);
// });

app.listen(port, "127.0.0.1", () => {
    console.log(`server is running at port ${port}`)
})