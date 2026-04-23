import express, {} from 'express';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';
import multer, {} from 'multer';
import fs from 'fs/promises';
const storage = multer.diskStorage({
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
    destination: function (req, file, cb) {
        cb(null, 'uploads');
    }
});
const upload = multer({ storage: storage });
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();
const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, 'views'));
app.use(express.json());
const port = process.env.PORT;
app.get("/userForm", (req, res) => {
    console.log("-----------------render userForm-----------------------");
    res.render("form");
});
app.post("/postFormData", upload.single('file'), async (req, res) => {
    console.log("-----------------submit userForm data-----------------------");
    const fileINFO = req.file;
    const data = req.body;
    console.log(data);
    const fileName = data.fileName;
    const filePath = fileINFO?.path;
    const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/kolkata' });
    try {
        await fs.appendFile('data.csv', `${fileName},${filePath},${timestamp}\n`);
        console.log("---------------------data add success fully---------------");
        res.redirect("/viewFiles");
    }
    catch (error) {
        console.log("error during add data to csv file", error);
    }
});
app.get("/viewFiles", async (req, res) => {
    try {
        const fileData = await fs.readFile('data.csv', 'utf8');
        const fileDataArray = fileData.split('\n');
        res.render('viewFiles', { fileDataArray });
    }
    catch (error) {
        console.log("error during reading data.csv file", error);
    }
});
app.get("/deleteFile", async (req, res) => {
    console.log("-------------delete opration start-------------------");
    const id = req.query.id;
    console.log(id);
    try {
        const fileData = await fs.readFile('data.csv', 'utf8');
        const fileDataArray = fileData.split('\n');
        await fs.writeFile('data.csv', '');
        const length = fileDataArray.length;
        for (let i = 0; i < length; i++) {
            if (i != id) {
                await fs.appendFile('data.csv', `${fileDataArray[i]}\n`);
            }
        }
        res.redirect('/viewFiles');
    }
    catch (error) {
        console.log("error during reading data.csv file", error);
    }
});
app.get("/updateData", (req, res) => {
    const fileName = req.query.name;
    const id = req.query.id;
    res.render("updateData", { fileName: fileName, id: id });
});
app.post("/updateFile/:id", upload.single('file'), async (req, res) => {
    console.log("------------------update oparation start----------------");
    const fileInfo = req.file;
    const id = req.params.id;
    const bodyData = req.body;
    console.log(bodyData);
    try {
        const fileData = await fs.readFile('data.csv', 'utf8');
        const fileDataArray = fileData.split('\n');
        const length = fileDataArray.length;
        const newArray = new Array();
        for (let i = 0; i < length; i++) {
            if (id != i) {
                newArray.push(fileDataArray[i]);
            }
            else {
                newArray.push(`${bodyData.fileName},${fileInfo.path}\n`);
            }
        }
        await fs.writeFile('data.csv', '');
        newArray.forEach(async (ele) => {
            await fs.appendFile('data.csv', `${ele}\n`);
        });
        res.redirect('/viewFiles');
    }
    catch (error) {
        console.log("error during updating file:", error);
    }
});
app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});
//# sourceMappingURL=server.js.map