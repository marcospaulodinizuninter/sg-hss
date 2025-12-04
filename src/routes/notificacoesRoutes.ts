import { Router } from "express";
import { notificacoesController } from "../controllers/notificacoesController";

export const notificacoes = Router();

/**
 * @openapi
 * /notificacoes:
 *   get:
 *     tags:
 *       - Notificacoes
 *     summary: Listar notificações do usuário
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Lista de notificações do usuário.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Notification'
 *       '403':
 *         description: Acesso negado
 */
notificacoes.get("/", notificacoesController.listarNotificacoes);
