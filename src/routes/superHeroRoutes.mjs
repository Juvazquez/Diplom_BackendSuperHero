import express from 'express';
import { validarSuperheroe } from "../validations/superheroValidation.mjs";
import {
    obtenerSuperheroePorIdController,
    buscarSuperheroesPorAtributoController,
    obtenerSuperheroesMayoresDe30Controller,
    crearSuperheroeController, 
    actualizarSuperheroeController,
    eliminarSuperheroePorIdController,
    eliminarSuperheroePorNombreController
} from '../controllers/superheroesController.mjs';

const router = express.Router();

// Rutas API JSON
router.get('/heroes/mayores-30', obtenerSuperheroesMayoresDe30Controller);
router.get('/heroes/:id', obtenerSuperheroePorIdController);
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController);

router.post('/heroes', validarSuperheroe, crearSuperheroeController);
router.put('/heroes/:id', validarSuperheroe, actualizarSuperheroeController);

router.delete('/heroes/:id', eliminarSuperheroePorIdController);
router.delete('/heroes/nombre/:nombreSuperHeroe', eliminarSuperheroePorNombreController);

export default router;
