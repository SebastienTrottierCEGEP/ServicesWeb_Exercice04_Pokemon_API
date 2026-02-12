// Services Web - Exercice 4 - Pokemon API
// S. Trottier - Cégep de Victoriaville

import { getPokemons, getPokemonForId  } from '../controllers/pokemons.controller.js';

// Nous avons besoin d'importer le module express pour utiliser la classe Router
import express from 'express';
// Nous créons un objet router qui va nous permettre de gérer les routes
const router = express.Router();

// Liste des pokemons avec pagination et filtrage par type (query parameters)
router.get('/liste', getPokemons);

// Récupérer un pokemon en fonction de son id
// ATTENTION : la route doit être définie après les autres routes plus spécifiques (ex: /liste) pour éviter les conflits de routage
router.get('/:id', getPokemonForId);

// // Route pour obtenir la liste des salutations pour une langue spécifique
// router.get('/liste_pour_langue/:code_de_langue', _getSalutationsPourLangue);

// // Route pour créer une nouvelle salutation 
// router.post('/', _createSalutation);

// IMPORTANT: On exporte le router pour pouvoir l'utiliser dans index.js
// Cet objet peut être utilisé comme un middleware
export default router;