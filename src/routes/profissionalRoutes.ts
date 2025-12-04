import { Router } from "express";
import { profissionalController } from "../controllers/profissionalController";

export const profissional = Router();

/**
 * @openapi
 * /profissionais/{id}:
 *   get:
 *     tags:
 *       - Profissionais
 *     summary: Buscar profissional por ID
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
 *         description: Profissional encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Profissional'
 *       '403':
 *         description: Acesso negado
 *       '404':
 *         description: Profissional não encontrado
 *   put:
 *     tags:
 *       - Profissionais
 *     summary: Atualizar profissional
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
 *             type: object
 *             properties:
 *               hospitalId:
 *                 type: integer
 *               especialidade:
 *                 type: string
 *               crm:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Profissional atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Profissional'
 *       '403':
 *         description: Acesso negado
 *       '404':
 *         description: Profissional não encontrado
 *   delete:
 *     tags:
 *       - Profissionais
 *     summary: Deletar profissional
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
 *         description: Profissional deletado
 *       '403':
 *         description: Acesso negado
 *       '404':
 *         description: Profissional não encontrado
 * /profissionais:
 *   get:
 *     tags:
 *       - Profissionais
 *     summary: Listar profissionais
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Lista de profissionais
 *       '403':
 *         description: Acesso negado
 */
profissional.get("/:id", profissionalController.getProfissionalById);
profissional.get("/", profissionalController.listarProfissinais);
profissional.put("/:id", profissionalController.atualizarProfissional);
profissional.delete("/:id", profissionalController.deletarProfissional);
