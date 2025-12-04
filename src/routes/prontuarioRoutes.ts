import { Router } from "express";
import { prontuarioController } from "../controllers/prontuarioController";

export const prontuario = Router();

/**
 * @openapi
 * /prontuarios/criar:
 *   post:
 *     tags:
 *       - Prontuarios
 *     summary: Criar novo prontuário
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               pacienteId:
 *                 type: integer
 *               profissionalId:
 *                 type: integer
 *               conteudo:
 *                 type: object
 *               consultaId:
 *                 type: integer
 *     responses:
 *       '201':
 *         description: Prontuário criado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MedicalRecord'
 *       '400':
 *         description: Requisição inválida
 *       '403':
 *         description: Acesso negado
 * /prontuarios/atualizar:
 *   put:
 *     tags:
 *       - Prontuarios
 *     summary: Atualizar um prontuário
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               prontuarioId:
 *                 type: integer
 *               conteudo:
 *                 type: object
 *     responses:
 *       '200':
 *         description: Prontuário atualizado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MedicalRecord'
 *       '400':
 *         description: Requisição inválida
 *       '403':
 *         description: Acesso negado
 * /prontuarios/remover/{prontuarioId}:
 *   delete:
 *     tags:
 *       - Prontuarios
 *     summary: Remover um prontuário
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: prontuarioId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Prontuário removido com sucesso.
 *       '400':
 *         description: Requisição inválida
 *       '403':
 *         description: Acesso negado
 */
prontuario.post("/criar", prontuarioController.criarProntuario);
prontuario.put("/atualizar", prontuarioController.atualizarProntuario);
prontuario.delete(
  "/remover/:prontuarioId",
  prontuarioController.removerProntuario
);
