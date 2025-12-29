const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const filePath = path.join(dataDir, 'info.txt');
const backupPath = path.join(dataDir, 'backup.txt');

console.log(" Starting Assignment Tasks...\n");

try {
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir);
        console.log(" Step 1: 'data' folder created.");
    } else {
        console.log("ℹ  Step 1: 'data' folder already exists.");
    }

    const content = "Name: Omar elshemy\nDate: 2023-10-27";
    fs.writeFileSync(filePath, content);
    console.log(" Step 2: 'info.txt' created and data written.");

    const additionalData = "\nStatus: Active\nLevel: Advanced";
    fs.appendFileSync(filePath, additionalData);
    console.log(" Step 3: Data appended to 'info.txt'.");

    if (fs.existsSync(filePath)) {
        const fileData = fs.readFileSync(filePath, 'utf8');
        console.log("\n --- File Content Start ---");
        console.log(fileData);
        console.log("--- File Content End ---\n");
        console.log("Step 4: File read successfully.");

        fs.copyFileSync(filePath, backupPath);
        console.log("Step 5: File copied to 'backup.txt'.");

        fs.unlinkSync(backupPath);
        console.log(" Step 6: 'backup.txt' deleted successfully.");

    } else {
        console.error(" Error: The file does not exist!");
    }

    console.log(" All tasks completed successfully!");

} catch (error) {
    console.error("An error occurred:", error.message);
}