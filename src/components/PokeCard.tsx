import React, { useState, useEffect } from "react";
import "./PokeCard.css";

type Pokemon = {
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_default: string | null;
    };
    types: Array<{
        type: { name: string };
    }>;
};

type Props = {
    pokemon: Pokemon;
};

export default function PokeCard({ pokemon }: Props) {

    // Carregar favoritos do localStorage
    const [favorito, setFavorito] = useState(() => {
        const favoritosSalvos = JSON.parse(localStorage.getItem("favoritos") || "[]");
        return favoritosSalvos.includes(pokemon.name);
    });

    // Salvar no localStorage
    useEffect(() => {
        const favoritosSalvos = JSON.parse(localStorage.getItem("favoritos") || "[]");

        let novosFavoritos;
        if (favorito) {
            novosFavoritos = [...new Set([...favoritosSalvos, pokemon.name])];
        } else {
            novosFavoritos = favoritosSalvos.filter((p: string) => p !== pokemon.name);
        }

        localStorage.setItem("favoritos", JSON.stringify(novosFavoritos));
    }, [favorito, pokemon.name]);

    return (
        <div className="pokecard">
            <h3 className="pokecard-name">
                {pokemon.name} {favorito && "⭐"}
            </h3>

            {pokemon.sprites.front_default && (
                <img
                    src={pokemon.sprites.front_default}
                    alt={pokemon.name}
                    className="pokecard-image"
                />
            )}

            <p><strong>Altura:</strong> {pokemon.height * 10} cm</p>
            <p><strong>Peso:</strong> {pokemon.weight / 10} kg</p>
            <p>
                <strong>Tipos:</strong>{" "}
                {pokemon.types.map((t) => t.type.name).join(" / ")}
            </p>

            <button
                className="pokecard-button"
                onClick={() => setFavorito(!favorito)}
            >
                {favorito ? "Desfavoritar" : "Favoritar"}
            </button>
        </div>
    );
}