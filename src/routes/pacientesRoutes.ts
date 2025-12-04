import { Router } from "express";
import { pacienteController } from "../controllers/pacienteController";
import { autenticarMiddleware } from "../middlewares/autenticacao";

export const paciente = Router();

/**
 * @openapi
 * /pacientes:
 *   get:
 *     tags:
 *       - Pacientes
 *     summary: Lista de pacientes (paginada)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: per
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Listar pacientes
 * /pacientes/{id}:
 *   get:
 *     tags:
 *       - Pacientes
 *     summary: Buscar paciente por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: paciente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Paciente'
 *       404:
 *         description: Não encontrado
 *   put:
 *     tags:
 *       - Pacientes
 *     summary: Atualizar paciente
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
 *               cpf:
 *                 type: string
 *               dataDeNascimento:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Paciente atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Paciente'
 *       403:
 *         description: Acesso negado
 *       404:
 *         description: Paciente não encontrado
 *   delete:
 *     tags:
 *       - Pacientes
 *     summary: Deletar paciente
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Paciente deletado
 *       403:
 *         description: Acesso negado
 * /pacientes/iniciar-videochamada:
 *   post:
 *     tags:
 *       - Pacientes
 *     summary: Iniciar videochamada
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roomId:
 *                 type: string
 *               token:
 *                 type: string
 *     responses:
 *       200:
 *         description: Videochamada iniciada
 *       403:
 *         description: Acesso negado
 * /pacientes/finalizar-videochamada:
 *   post:
 *     tags:
 *       - Pacientes
 *     summary: Finalizar videochamada
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roomId:
 *                 type: string
 *               token:
 *                 type: string
 *     responses:
 *       200:
 *         description: Videochamada finalizada
 *       403:
 *         description: Acesso negado
 */
paciente.get("/", autenticarMiddleware, pacienteController.listarPacientes);
paciente.get("/:id", autenticarMiddleware, pacienteController.getPacienteById);
paciente.put(
  "/:id",
  autenticarMiddleware,
  pacienteController.atualizarPaciente
);
paciente.delete(
  "/:id",
  autenticarMiddleware,
  pacienteController.deletarPaciente
);
paciente.post(
  "/iniciar-videochamada",
  autenticarMiddleware,
  pacienteController.iniciarVideochamada
);
paciente.post(
  "/finalizar-videochamada",
  autenticarMiddleware,
  pacienteController.finalizarVideochamada
);
