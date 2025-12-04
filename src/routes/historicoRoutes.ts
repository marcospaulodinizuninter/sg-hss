import { Router } from "express";
import { historicoController } from "../controllers/historicoController";

export const historico = Router();

/**
 * @openapi
 * /historico/paciente/{pacienteId}:
 *   get:
 *     tags:
 *       - Historico
 *     summary: Buscar histórico por ID do paciente
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pacienteId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Histórico do paciente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Historico'
 *       '403':
 *         description: Acesso negado
 *       '404':
 *         description: Não encontrado
 */

historico.get(
  "/paciente/:pacienteId",
  historicoController.buscarHistoricoPorPaciente
);
historico.get(
  "/",
  historicoController.buscarHistoricoDoPaciente
);
