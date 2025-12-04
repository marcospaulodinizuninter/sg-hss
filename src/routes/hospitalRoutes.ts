import { Router } from "express";
import { hospitalController } from "../controllers/hospitalController";

export const hospital = Router();

/**
 * @openapi
 * /hospitais/cadastrar:
 *   post:
 *     tags:
 *       - Hospitais
 *     summary: Cadastrar novo hospital
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Hospital'
 *     responses:
 *       '201':
 *         description: Hospital cadastrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Hospital'
 *       '400':
 *         description: Bad request
 *       '403':
 *         description: Acesso negado
 * /hospitais/listar:
 *   get:
 *     tags:
 *       - Hospitais
 *     summary: Listar todos os hospitais
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Lista de hospitais
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Hospital'
 *       '400':
 *         description: Bad request
 *       '403':
 *         description: Acesso negado
 * /hospitais/{id}:
 *   get:
 *     tags:
 *       - Hospitais
 *     summary: Buscar hospital por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Hospital encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Hospital'
 *       '400':
 *         description: Bad request
 *       '403':
 *         description: Acesso negado
 *       '404':
 *         description: Não encontrado
 * /hospitais/atualizar/{id}:
 *   put:
 *     tags:
 *       - Hospitais
 *     summary: Atualizar informações do hospital
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Hospital'
 *     responses:
 *       '200':
 *         description: Hospital atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Hospital'
 *       '400':
 *         description: Bad request
 *       '403':
 *         description: Acesso negado
 *       '404':
 *         description: Não encontrado
 * /hospitais/deletar/{id}:
 *   delete:
 *     tags:
 *       - Hospitais
 *     summary: Deletar hospital por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Hospital deletado com sucesso
 *       '400':
 *         description: Bad request
 *       '403':
 *         description: Acesso negado
 *       '404':
 *         description: Não encontrado
 */

hospital.post("/cadastrar", hospitalController.cadastrarHospital);
hospital.get("/listar", hospitalController.listarHospital);
hospital.get("/:id", hospitalController.getHospitalById);
hospital.put("/atualizar/:id", hospitalController.atualizarHospital);
hospital.delete("/deletar/:id", hospitalController.deletarHospital);
