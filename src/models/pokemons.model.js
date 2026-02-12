// Services Web - Exercice 4 - Pokemon API
// S. Trottier - Cégep de Victoriaville
import pool from '../config/db.js';


/*

CREATE TABLE `pokemon` (
  `id` int auto_increment,
  `nom` varchar(64) DEFAULT NULL,
  `type_primaire` varchar(16) DEFAULT NULL,
  `type_secondaire` varchar(8) DEFAULT NULL,
  `pv` int(11) DEFAULT NULL,
  `attaque` int(11) DEFAULT NULL,
  `defense` int(11) DEFAULT NULL,
  primary key (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

*/

// params: 
//  id: number
export async function _getPokemonForId(id) {

    const requete = `SELECT nom, type_primaire, type_secondaire, pv, attaque, defense FROM pokemon WHERE id = ?`;
    const parametres = [id];
    try {
        // .execute: requete preparée, protection contre les injections SQL
        const [resultats] = await pool.execute(requete, parametres);
        return resultats[0] || null; // Retourne le premier résultat ou null si aucun résultat
    } catch (erreur) {
        console.error(`Erreur getPokemonForId(), code: ${erreur.code} sqlState ${erreur.sqlState} : ${erreur.sqlMessage}`);
        throw erreur;
    }
};

//////////////////////////////////////////////////
// Requetes avec pagination

const POKEMONS_PAR_PAGE = 25;

// returns: int
export function _numPagesForTotalPokemons(nombreTotalPokemons) {
    return Math.ceil(nombreTotalPokemons / POKEMONS_PAR_PAGE);
}

// params:
//  page: number
export async function _getPokemons(page) {

    const offset = (page - 1) * POKEMONS_PAR_PAGE;
    const requete = `SELECT id, nom, type_primaire, type_secondaire, pv, attaque, defense 
                    FROM pokemon LIMIT ? OFFSET ?`;
    const parametres = [POKEMONS_PAR_PAGE, offset];
    try {
        const [resultats] = await pool.execute(requete, parametres);
        return resultats;
    } catch (erreur) {
        console.error(`Erreur _getPokemons(), code: ${erreur.code} sqlState ${erreur.sqlState} : 
                       ${erreur.sqlMessage}`);
        throw erreur;
    }
};

// returns: int
export async function _getTotalPokemons() {
    try {
        const [resultats] = await pool.execute(`SELECT COUNT(*) as total FROM pokemon;`);
        return resultats[0].total;
    } catch (erreur) {
        console.error(`Erreur _getTotalPokemons(), code: ${erreur.code} sqlState ${erreur.sqlState} : 
                       ${erreur.sqlMessage}`);
        throw erreur;
    }
};

// params:
//  page: number
//  type: string
export async function _getPokemonsPourType(page, type) {

    const offset = (page - 1) * POKEMONS_PAR_PAGE;
    let requete = `SELECT id, nom, type_primaire, type_secondaire, pv, attaque, defense 
                    FROM pokemon WHERE type_primaire = ? LIMIT ? OFFSET ?`;
    const parametres = [type, POKEMONS_PAR_PAGE, offset];
    try {
        const [resultats, stats] = await pool.execute(requete, parametres);
        return resultats;
    } catch (erreur) {
        console.error(`Erreur getPokemons(), code: ${erreur.code} sqlState ${erreur.sqlState} : 
                       ${erreur.sqlMessage}`);
        throw erreur;
    }
};

// returns: int
export async function _getTotalPokemonsPourType(type) {
    try {
        const [resultats] = await pool.execute(`SELECT COUNT(*) as total FROM pokemon WHERE type_primaire = ?;`, [type]);
        return resultats[0].total;
    } catch (erreur) {
        console.error(`Erreur _getTotalPokemonsPourType(), code: ${erreur.code} sqlState ${erreur.sqlState} : 
                       ${erreur.sqlMessage}`);
        throw erreur;
    }
};

export async function _ajoutPokemon(nom, type_primaire, type_secondaire, pv, attaque, defense) {
    // Ajoute un nouveau pokemon à la liste
    // console.log(`Ajout du pokemon : nom=${nom}, type_primaire=${type_primaire}, type_secondaire=${type_secondaire}, pv=${pv}, attaque=${attaque}, defense=${defense}`);
    const requete = `INSERT INTO pokemon (nom, type_primaire, type_secondaire, pv, attaque, defense) VALUES (?, ?, ?, ?, ?, ?)`;
    const valeurs = [nom, type_primaire, type_secondaire, pv, attaque, defense];
    try {
        // .query ou .execute peuvent être utilisés
        // .execute est préféré pour les requêtes avec des valeurs à insérer 
        //   (protection contre les injections SQL)
        const [resultat] = await pool.execute(requete, valeurs);
        console.log(`Pokemon ajouté avec succès, ID: ${resultat.insertId}`);
    } catch (erreur) {
        console.error(`Erreur _ajoutPokemon(), code: ${erreur.code} sqlState ${erreur.sqlState} : ${erreur.sqlMessage}`);
        throw erreur;
    }
};

// returns: pokemon modifié ou null si id non trouvé
export async function _modifiePokemon(id, nom, type_primaire, type_secondaire, pv, attaque, defense) {

    // console.log(`Modification du pokemon : id=${id}, nom=${nom}, type_primaire=${type_primaire}, type_secondaire=${type_secondaire}, pv=${pv}, attaque=${attaque}, defense=${defense}`);
    //const requete = `INSERT INTO pokemon (nom, type_primaire, type_secondaire, pv, attaque, defense) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const requete = `UPDATE pokemon SET nom = ?, type_primaire = ?, type_secondaire = ?, pv = ?, attaque = ?, defense = ? WHERE id = ?`;
    const valeurs = [nom, type_primaire, type_secondaire, pv, attaque, defense, id];
    try {
        // .execute est préféré pour les requêtes avec des valeurs à insérer 
        //   (protection contre les injections SQL)
        const [resultat] = await pool.execute(requete, valeurs);
        if (resultat.affectedRows === 0) {
            return null; // Aucun pokemon modifié, id non trouvé
        }
        return resultat; // Pokemon modifié avec succès
    } catch (erreur) {
        console.error(`Erreur _modifiePokemon(), code: ${erreur.code} sqlState ${erreur.sqlState} : ${erreur.sqlMessage}`);
        throw erreur;
    }
};

export async function _supprimePokemon(id) {

    const requete = `DELETE FROM pokemon WHERE id = ?`;
    const valeurs = [id];
    try {
        // .execute est préféré pour les requêtes avec des valeurs à insérer 
        //   (protection contre les injections SQL)
        const [resultat] = await pool.execute(requete, valeurs);
        if (resultat.affectedRows === 0) {
            return null; // Aucun pokemon supprimé, id non trouvé
        } else {
            console.log(`Pokemon supprimé avec succès`);
        }
        // TODO echo Pokemon supprimé
        return resultat; // Pokemon supprimé avec succès
    } catch (erreur) {
        console.error(`Erreur _supprimePokemon(), code: ${erreur.code} sqlState ${erreur.sqlState} : ${erreur.sqlMessage}`);
        throw erreur;
    }
};