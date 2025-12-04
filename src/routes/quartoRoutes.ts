import { Router } from "express";
import { quartosController } from "../controllers/quartoController";

export const quarto = Router();

/**
 * @openapi
 * /quartos/cadastrar:
 *   post:
 *     tags:
 *       - Quartos
 *     summary: Cadastrar novo quarto
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               hospitalId:
 *                 type: integer
 *               tipo:
 *                 type: string
 *               capacidade:
 *                 type: integer
 *             required:
 *               - nome
 *               - hospitalId
 *     responses:
 *       '201':
 *         description: Quarto cadastrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       '400':
 *         description: Requisição inválida
 *       '403':
 *         description: Acesso negado
 * /quartos/listar:
 *   get:
 *     tags:
 *       - Quartos
 *     summary: Listar quartos
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Lista de quartos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Room'
 *       '403':
 *         description: Acesso negado
 * /quartos/editar/{id}:
 *   put:
 *     tags:
 *       - Quartos
 *     summary: Editar um quarto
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
 *             $ref: '#/components/schemas/Room'
 *     responses:
 *       '200':
 *         description: Quarto atualizado
 *       '403':
 *         description: Acesso negado
 * /quartos/deletar/{id}:
 *   delete:
 *     tags:
 *       - Quartos
 *     summary: Deletar um quarto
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
 *         description: Quarto deletado
 *       '403':
 *         description: Acesso negado
 */
quarto.post("/cadastrar", quartosController.cadastrarQuarto);
quarto.get("/listar", quartosController.listarQuartos);
quarto.put("/editar/:id", quartosController.editarQuarto);
quarto.delete("/deletar/:id", quartosController.deletarQuarto);
