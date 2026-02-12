// Services Web - Exercice 4 - Pokemon API
// S. Trottier - Cégep de Victoriaville

import { _getPokemonForId, 
         _getPokemons,
         _getPokemonsPourType,
         _getTotalPokemons,
         _getTotalPokemonsPourType,
         _numPagesForTotalPokemons,
         _ajoutPokemon,
         _modifiePokemon,
         _supprimePokemon } from '../models/pokemons.model.js';


export const getPokemonForId = async (req, res) => {
     try {
        const pokemon = await _getPokemonForId(req.params.id);
        if (!pokemon) {
            return res.status(404).send('Pokemon non trouvé');
        }
        res.json(pokemon);
    } catch (erreur) {
        res.status(500).send('Erreur serveur');
    }
}

export const getPokemons = async (req, res) => {
    try {
        if (req.query.type) {
            var pokemons = await _getPokemonsPourType(req.query.page || 1, req.query.type);
            var numTotalPokemons = await _getTotalPokemonsPourType(req.query.type);
        } else {
            var pokemons = await _getPokemons(req.query.page || 1);
            var numTotalPokemons = await _getTotalPokemons();
        }
 
        const resultats = {"pokemons": pokemons,
                           "type": req.query.type || "",
                           "nombrePokemonsTotal": numTotalPokemons,
                           "page": req.query.page || 1,
                           "totalPages": _numPagesForTotalPokemons(numTotalPokemons)};   
        res.json(resultats);
    } catch (erreur) {
        res.status(500).send(`Erreur serveur ${erreur.message}`);
    }
};

export const ajoutPokemon = async (req, res) => {
    // Logique pour créer un produit
    // L'intergiciel (middleware) express.json() a déjà parsé le JSON dans le corps de la requête 
    //  et créé un objet JavaScript req.body avec les données comme propriétés
    const { nom, type_primaire, type_secondaire, pv, attaque, defense } = req.body;
    // Validation de la présence des données requises
    if (nom == null || type_primaire == null || type_secondaire == null || pv == null || attaque == null || defense == null) {
        return res.status(400).send('Données incomplètes');
    }
    try {
       await _ajoutPokemon(nom, type_primaire, type_secondaire, pv, attaque, defense);
       // TODO echo pokemon
        res.status(201).send('Pokemon créé avec succès');
    } catch (erreur) {
        res.status(500).send('Erreur serveur');
    }
};

export const modifiePokemon = async (req, res) => {
    const id = req.params.id;
    const { nom, type_primaire, type_secondaire, pv, attaque, defense } = req.body;
    if (nom == null || type_primaire == null || type_secondaire == null || pv == null || attaque == null || defense == null) {
        return res.status(400).send('Données incomplètes');
    }
    try {
        const resultat = await _modifiePokemon(id, nom, type_primaire, type_secondaire, pv, attaque, defense);
        // TODO resultat echo pokemon et 404
        if ( ! resultat) {
            return res.status(404).send('Pokemon non trouvé');
        }
        res.send('Pokemon modifié avec succès');

    } catch (erreur) {
        res.status(500).send('Erreur serveur');
    }
};

export const supprimePokemon = async (req, res) => {
    const id = req.params.id;
    try {
        // TODO echo pokemon et 404
        const resultat = await _supprimePokemon(id);
        if ( ! resultat) {
            return res.status(404).send('Pokemon non trouvé');
        }
        // TODO echo pokemon
        res.send('Pokemon supprimé avec succès');
    } catch (erreur) {
        res.status(500).send('Erreur serveur');
    }
};