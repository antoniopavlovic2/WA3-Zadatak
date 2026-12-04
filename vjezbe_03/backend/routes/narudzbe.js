import express from "express";
import fs from "fs/promises";

const router = express.Router();

let narudzbe = [
  {
    id: 1,
    narucene_pizze: [
      { naziv: "Margherita", velicina: "srednja", kolicina: 2 },
      { naziv: "Fantasia", velicina: "jumbo", kolicina: 1 },
    ],
    ukupna_cijena: 40.6,
    podaci_dostava: {
      prezime: "Perić",
      adresa: "Zagrebačka 15, Pula",
      telefon: "091234567",
    },
  },
];

async function ucitajPizze() {
  const sadrzaj = await fs.readFile("./data/pizze.json", "utf-8");
  return JSON.parse(sadrzaj);
}

function jeNeprazanString(vrijednost) {
  return typeof vrijednost === "string" && vrijednost.trim() !== "";
}


router.get("/", (req, res) => {
  if (narudzbe.length === 0) {
    return res.status(404).json({ message: "Nema narudžbi." });
  }
  return res.status(200).json(narudzbe);
});


router.get("/:id", (req, res) => {
  const id_param = req.params.id;

  if (isNaN(id_param)) {
    return res.status(400).json({ message: "ID narudžbe mora biti broj." });
  }

  const trazena_narudzba = narudzbe.find((n) => n.id == id_param);
  if (!trazena_narudzba) {
    return res.status(404).json({ message: "Tražena narudžba ne postoji." });
  }
  return res.status(200).json(trazena_narudzba);
});

router.post("/", async (req, res) => {
  try {
    const { narucene_pizze, podaci_dostava } = req.body ?? {};

    if (!Array.isArray(narucene_pizze) || narucene_pizze.length === 0) {
      return res
        .status(400)
        .json({ message: "Nisu specificirane naručene pizze." });
    }

    if (
      !podaci_dostava ||
      !jeNeprazanString(podaci_dostava.prezime) ||
      !jeNeprazanString(podaci_dostava.adresa) ||
      !jeNeprazanString(podaci_dostava.telefon)
    ) {
      return res.status(400).json({
        message: "Podaci za dostavu (prezime, adresa i telefon) su obavezni.",
      });
    }

    const pizze = await ucitajPizze();
    let ukupna_cijena = 0;

    for (const narucena of narucene_pizze) {
      if (
        !jeNeprazanString(narucena?.naziv) ||
        !jeNeprazanString(narucena?.velicina)
      ) {
        return res.status(400).json({
          message: "Svaka stavka mora imati naziv i veličinu pizze.",
        });
      }
      if (!Number.isInteger(narucena.kolicina) || narucena.kolicina < 1) {
        return res.status(400).json({
          message: `Količina za pizzu '${narucena.naziv}' mora biti cijeli broj veći od 0.`,
        });
      }

      const pizza = pizze.find(
        (p) => p.naziv.toLowerCase() === narucena.naziv.toLowerCase(),
      );
      if (!pizza) {
        return res
          .status(400)
          .json({ message: `Pizza s nazivom '${narucena.naziv}' nije dostupna.` });
      }

      const cijena = pizza.cijene[narucena.velicina.toLowerCase()];
      if (typeof cijena !== "number") {
        return res.status(400).json({
          message: `Veličina '${narucena.velicina}' nije dostupna za pizzu '${pizza.naziv}'.`,
        });
      }

      ukupna_cijena += cijena * narucena.kolicina;
    }

    ukupna_cijena = Number(ukupna_cijena.toFixed(2));

    const nova_narudzba = {
      id: narudzbe.length > 0 ? narudzbe.at(-1).id + 1 : 1,
      narucene_pizze,
      ukupna_cijena,
      podaci_dostava: {
        prezime: podaci_dostava.prezime.trim(),
        adresa: podaci_dostava.adresa.trim(),
        telefon: podaci_dostava.telefon.trim(),
      },
    };
    narudzbe.push(nova_narudzba);

    return res.status(201).json({
      message: "Narudžba je uspješno poslana.",
      narudzba: nova_narudzba,
    });
  } catch (greska) {
    console.error("Greška pri obradi narudžbe:", greska);
    return res.status(500).json({
      message: "Došlo je do greške pri obradi narudžbe.",
      error: greska.message,
    });
  }
});

export default router;
