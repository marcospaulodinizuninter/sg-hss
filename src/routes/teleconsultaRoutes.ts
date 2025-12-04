import { Router } from "express";
import { teleconsultaController } from "../controllers/teleconsultaController";

export const teleconsulta = Router();

/**
 * @openapi
 * /teleconsultas:
 *   get:
 *     tags:
 *       - Teleconsultas
 *     summary: Listar teleconsultas do usuário
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Lista de teleconsultas do usuário.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/VideoSession'
 *       '403':
 *         description: Acesso negado
 * /teleconsultas/criar:
 *   post:
 *     tags:
 *       - Teleconsultas
 *     summary: Criar nova teleconsulta
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               consultaId:
 *                 type: integer
 *               metadata:
 *                 type: object
 *     responses:
 *       '201':
 *         description: Teleconsulta criada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/VideoSession'
 *       '403':
 *         description: Acesso negado
 * /teleconsultas/atualizar:
 *   put:
 *     tags:
 *       - Teleconsultas
 *     summary: Atualizar uma teleconsulta
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VideoSession'
 *     responses:
 *       '200':
 *         description: Teleconsulta atualizada com sucesso.
 *       '403':
 *         description: Acesso negado
 */
teleconsulta.get("/", teleconsultaController.listarTeleconsultas);
teleconsulta.post("/criar", teleconsultaController.criarTeleconsulta);
teleconsulta.put("/atualizar", teleconsultaController.atualizarTeleconsulta);
