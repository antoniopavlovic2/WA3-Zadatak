import express from "express";
import pizzeRouter from "./routes/pizze.js";
import fs from 'fs/promises';
import narudbzeRouter from "./routes/narudzbe.js";
import cors from "cors";

const app = express();

app.use(cors()); //midleware
app.use(express.json()); //middleware

app.use("/pizze", pizzeRouter);
app.use("/narudzbe", narudbzeRouter);

// naglašavam da je callback asinkroni
app.get("/harrypotter", async (req,res) => {
  try{
    let pričica = await fs.readFile("./data/harrypotter.txt", "utf-8");
    console.log(pričica);
    return res.status(200).json({message: pričica});
  } catch(error) {
    //ako pukne, moram to obraditi
    return res.status(500).json({message: "Ups, nešto je pošlo po zlu, ", error: error});
  }
});

let PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server jušto dela na ${PORT}!`);
});
