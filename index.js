const express = require("express");

const app = express();
const port = 3000;


app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente con fetch");
});

app.get("/pokemon/:name", async (req, res) => {
  try {
    const name = req.params.name.toLowerCase();

    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${name}`
    );

    if (!response.ok) {
      return res.status(404).json({ error: "Pokémon no encontrado" });
    }

    const data = await response.json();

    res.json({
      nombre: data.name,
      altura: data.height,
      peso: data.weight,
      habilidades: data.abilities.map(h => h.ability.name),
      tipos: data.types.map(t => t.type.name),
      imagen: data.sprites.front_default
    });

  } catch (error) {
    res.status(500).json({
      error: "Error al conectarse con la PokeAPI"
    });
  }
});

// Servidor
app.listen(port, () => {
  console.log(`Servidor iniciado en http://localhost:${port}`);
});

