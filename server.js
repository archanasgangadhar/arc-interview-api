import express from "express";
import { google } from "googleapis";
import bodyParser from "body-parser";
import fs from "fs";

const app = express();
app.use(bodyParser.json());

// ✅ Load your service account credentials
const credentials = JSON.parse(fs.readFileSync("service-account.json"));

const auth = new google.auth.GoogleAuth({
  credentials,
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const sheets = google.sheets({ version: "v4", auth });

// 🔹 Replace this with your actual Google Sheet ID
const SPREADSHEET_ID = "1kCMDNM8AVh739vLT2qDfElbPi7wEKg5tyfWaoMWP2Ok";

app.get("/", (req, res) => {
  res.send("✅ Interview Bot API is running!");
});



import cors from "cors";  // ✅ Add this line


app.use(cors());          // ✅ Enable CORS globally

app.post("/save", async (req, res) => {
  try {
    const { Name, Phone, Aadhaar, Score, Date } = req.body;

    if (!Name || !Phone || !Aadhaar) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: "Interviews!A1:E1",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[Name, Phone, Aadhaar, Score, Date]],
      },
    });

    res.json({ status: "success", message: "Data saved to Google Sheet" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", message: error.message });
  }
});


app.listen(4000, () => console.log("🚀 API running on http://localhost:4000"));

