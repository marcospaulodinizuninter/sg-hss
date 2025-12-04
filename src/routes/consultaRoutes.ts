import { Router } from "express";
import { consultaController } from "../controllers/consultaController";

export const consulta = Router();

/**
 * @openapi
 * /consultas/agendar:
 *   post:
 *     tags:
 *       - Consultas
 *     summary: Agendar consulta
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
 *               agendadoPara:
 *                 type: string
 *                 format: date-time
 *               unitId:
 *                 type: integer
 *               notas:
 *                 type: string
 *             required:
 *               - pacienteId
 *               - profissionalId
 *               - agendadoPara
 *     responses:
 *       201:
 *         description: Consulta agendada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Consulta'
 *   400:
 *     description: Bad request
 * /consultas/atualizar:
 *   put:
 *     tags:
 *       - Consultas
 *     summary: Atualizar consulta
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
 *               agendadoPara:
 *                 type: string
 *                 format: date-time
 *               notas:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [agendada, concluida, cancelada]
 *             required:
 *               - consultaId
 *     responses:
 *       200:
 *         description: Consulta atualizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Consulta'
 *       400:
 *         description: Bad request
 *       403:
 *         description: Acesso negado
 * /consultas/cancelar:
 *   post:
 *     tags:
 *       - Consultas
 *     summary: Cancelar consulta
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
 *               canceladoPor:
 *                 type: integer
 *               motivo:
 *                 type: string
 *             required:
 *               - consultaId
 *               - canceladoPor
 *     responses:
 *       200:
 *         description: Consulta cancelada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Consulta'
 *       400:
 *         description: Bad request
 *       403:
 *         description: Acesso negado
 */
consulta.get("/", consultaController.listarConsultas);
consulta.get("/profissional", consultaController.listarConsultasProfissional);
consulta.post("/agendar", consultaController.agendarConsulta);
consulta.put("/atualizar", consultaController.atualizarConsulta);
consulta.post("/cancelar", consultaController.cancelarConsulta);
