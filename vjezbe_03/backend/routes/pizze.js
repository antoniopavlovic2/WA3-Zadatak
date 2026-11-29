import express from "express";
import fs from "fs/promises";

const router = express.Router();

// Pomoćna funkcija: pročita pizze.json i vrati ga kao JS polje.
// Putanja je relativna prema mapi iz koje pokrećeš poslužitelj (mora biti "backend").
async function ucitajPizze() {
  const sadrzaj = await fs.readFile("./data/pizze.json", "utf-8");
  return JSON.parse(sadrzaj); // JSON -> JS
}

// GET /pizze - dohvaćanje svih pizza
router.get("/", async (req, res) => {
  try {
    const pizze = await ucitajPizze();
    return res.status(200).json(pizze);
  } catch (greska) {
    console.error("Greška tokom čitanja datoteke pizze.json:", greska);
    return res.status(500).json({
      message: "Greška pri čitanju datoteke s pizzama.",
      error: greska.message,
    });
  }
});

// GET /pizze/:naziv - dohvaćanje jedne pizze prema nazivu (npr. /pizze/Margherita)
router.get("/:naziv", async (req, res) => {
  try {
    const naziv_param = req.params.naziv;

    // 400 Bad Request: naziv ne smije biti broj
    if (!isNaN(naziv_param)) {
      return res.status(400).json({ message: "Naziv pizze mora biti string!" });
    }

    const pizze = await ucitajPizze();
    const pizza = pizze.find(
      (p) => p.naziv.toLowerCase() === naziv_param.toLowerCase(),
    );

    // 404 Not Found: pizza ne postoji
    if (!pizza) {
      return res
        .status(404)
        .json({ message: `Pizza s nazivom '${naziv_param}' nije pronađena.` });
    }

    return res.status(200).json(pizza);
  } catch (greska) {
    console.error("Greška tokom čitanja datoteke pizze.json:", greska);
    return res.status(500).json({
      message: "Greška pri čitanju datoteke s pizzama.",
      error: greska.message,
    });
  }
});

export default router;
