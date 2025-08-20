import superHeroRepository from '../repositories/SuperHeroRepository.mjs';
import axios from 'axios';

const API_BASE = "https://akabab.github.io/superhero-api/api";

export async function cargarSuperHeroes() {
  try {
    // 1. Consumir API
    const response = await axios.get(`${API_BASE}/all.json`);
    const heroes = response.data;

    // 2. Filtrar solo los que sean de DC
    const heroesDC = heroes.filter(hero => hero.biography?.publisher === 'DC Comics');

    // 3. Procesar solo con los campos que pedís
    const heroesProcesados = heroesDC.map(hero => {
      return {
        id: hero.id,
        nombreComun: hero.name || "Desconocido",
        nombreReal: hero.biography?.fullName || "Desconocido",
        genero: hero.appearance?.gender || "Desconocido",
        raza: hero.appearance?.race || "Desconocida",
        ocupacion: hero.work?.occupation || "Desconocida",
        creador: "Julieta"
      };
    });

    // 4. Filtrar héroes válidos (que tengan nombre)
    const heroesValidos = heroesProcesados.filter(h => 
        h.nombreComun && h.nombreReal
        && h.genero && h.raza && h.ocupacion && h.creador
    );

    // 5. Guardar en la base de datos
    for (const hero of heroesValidos) {
      const existe = await superHeroRepository.existePorId(hero.id);
      if (!existe) {
        await superHeroRepository.crearSuperheroe(hero);
      }
    }

    console.log('Superhéroes de DC cargados correctamente en MongoDB');
  } catch (error) {
    console.error('Error cargando superhéroes:', error.message);
  }
}
