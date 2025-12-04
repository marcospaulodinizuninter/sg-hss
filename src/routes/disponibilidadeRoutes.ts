import { Router } from "express";
import { disponibilidadeController } from "../controllers/disponibilidadeController";

export const disponibilidade = Router();

/**
 * @openapi
 * /disponibilidades/criar:
 *   post:
 *     tags:
 *       - Disponibilidades
 *     summary: Criar nova disponibilidade
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               profissionalId:
 *                 type: integer
 *               startAt:
 *                 type: string
 *                 format: date-time
 *               endAt:
 *                 type: string
 *                 format: date-time
 *               recurringRule:
 *                 type: string
 *             required:
 *               - profissionalId
 *               - startAt
 *               - endAt
 *     responses:
 *       '201':
 *         description: Disponibilidade criada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Disponibilidade'
 *       '400':
 *         description: Bad request
 *
 * /disponibilidades/alterar:
 *   put:
 *     tags:
 *       - Disponibilidades
 *     summary: Alterar disponibilidade
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               profissionalId:
 *                 type: integer
 *               startAt:
 *                 type: string
 *                 format: date-time
 *               endAt:
 *                 type: string
 *                 format: date-time
 *               recurringRule:
 *                 type: string
 *             required:
 *               - profissionalId
 *               - startAt
 *               - endAt
 *     responses:
 *       '200':
 *         description: Disponibilidade alterada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Disponibilidade'
 *       '400':
 *         description: Bad request
 */
disponibilidade.post("/criar", disponibilidadeController.criarDisponibilidade);

disponibilidade.put(
  "/alterar",
  disponibilidadeController.alterarDisponibilidade
);
