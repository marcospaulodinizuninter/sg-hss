import { Router } from "express";
import { prescicaoController } from "../controllers/prescricaoController";

export const prescricao = Router();

/**
 * @openapi
 * /prescricoes/criar:
 *   post:
 *     tags:
 *       - Prescricoes
 *     summary: Criar nova prescrição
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
 *               expiraEm:
 *                 type: string
 *                 format: date-time
 *             required:
 *               - prontuarioId
 *               - conteudo
 *     responses:
 *       '201':
 *         description: Prescrição criada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Prescription'
 *       '400':
 *         description: Requisição inválida
 *       '403':
 *         description: Acesso negado
 * /prescricoes/atualizar:
 *   put:
 *     tags:
 *       - Prescricoes
 *     summary: Atualizar uma prescrição
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               prescricaoId:
 *                 type: integer
 *               conteudo:
 *                 type: object
 *               expiraEm:
 *                 type: string
 *                 format: date-time
 *             required:
 *               - prescricaoId
 *     responses:
 *       '200':
 *         description: Prescrição atualizada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Prescription'
 *       '400':
 *         description: Requisição inválida
 *       '403':
 *         description: Acesso negado
 * /prescricoes/remover/{prescricaoId}:
 *   delete:
 *     tags:
 *       - Prescricoes
 *     summary: Remover uma prescrição
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: prescricaoId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Prescrição removida com sucesso.
 *       '400':
 *         description: Requisição inválida
 *       '403':
 *         description: Acesso negado
 */
prescricao.post("/criar", prescicaoController.criarPrescricao);
prescricao.put("/atualizar", prescicaoController.atualizarPrescricao);
prescricao.delete(
  "/remover/:prescricaoId",
  prescicaoController.removerPrescricao
);
