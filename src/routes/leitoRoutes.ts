import { Router } from "express";
import { leitoController } from "../controllers/leitoController";

export const leito = Router();

/**
 * @openapi
 * /leito/listar/{quartoId}:
 *   get:
 *     tags:
 *       - Leito
 *     summary: Listar leitos por quarto
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: quartoId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Lista de leitos do quarto
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Bed'
 *       '403':
 *         description: Acesso negado
 * /leito/criar:
 *   post:
 *     tags:
 *       - Leito
 *     summary: Criar novo leito
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               hospitalId:
 *                 type: integer
 *               quartoId:
 *                 type: integer
 *               tipoLeito:
 *                 type: string
 *               status:
 *                 type: string
 *               nome:
 *                 type: string
 *             required:
 *               - hospitalId
 *               - quartoId
 *               - tipoLeito
 *               - status
 *               - nome
 *     responses:
 *       '201':
 *         description: Leito criado com sucesso
 *       '400':
 *         description: Bad request
 * /leito/alterar:
 *   put:
 *     tags:
 *       - Leito
 *     summary: Alterar informações de um leito
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               leitoId:
 *                 type: integer
 *               nome:
 *                 type: string
 *               tipoLeito:
 *                 type: string
 *               status:
 *                 type: string
 *             required:
 *               - leitoId
 *     responses:
 *       '200':
 *         description: Leito atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bed'
 *       '400':
 *         description: Bad request
 *       '403':
 *         description: Acesso negado
 * /leito/deletar/{leitoId}:
 *   delete:
 *     tags:
 *       - Leito
 *     summary: Deletar um leito
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: leitoId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Leito deletado com sucesso
 *       '400':
 *         description: Bad request
 *       '403':
 *         description: Acesso negado
 * /leito/status:
 *   put:
 *     tags:
 *       - Leito
 *     summary: Alterar o status de um leito
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               leitoId:
 *                 type: integer
 *               status:
 *                 type: string
 *               pacienteId:
 *                 type: integer
 *             required:
 *               - leitoId
 *               - status
 *     responses:
 *       '200':
 *         description: Status do leito atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bed'
 *       '400':
 *         description: Bad request
 *       '403':
 *         description: Acesso negado
 */

leito.get("/listar/:quartoId", leitoController.listarLeitosPeloQuarto);
leito.post("/criar", leitoController.criarLeito);
leito.put("/alterar", leitoController.alterarLeito);
leito.delete("/deletar/:leitoId", leitoController.removerLeito);
leito.put("/status", leitoController.alterarStatusLeito);
