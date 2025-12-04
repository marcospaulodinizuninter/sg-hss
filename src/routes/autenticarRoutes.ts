import { Router } from "express";
import { autenticarController } from "../controllers/autenticarController";
import { autenticarMiddleware } from "../middlewares/autenticacao";

export const autenticar = Router();

/**
 * @openapi
 * /auth/signup:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Registrar novo usuário
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Signup'
 *     responses:
 *       201:
 *         description: User created and token returned
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *                 token:
 *                   type: string
 * /auth/admin:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Cadastrar novo admin (somente admin pode cadastrar)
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
 *               email:
 *                 type: string
 *                 format: email
 *               senha:
 *                 type: string
 *               cpf:
 *                 type: string
 *             required:
 *               - nome
 *               - email
 *               - senha
 *               - cpf
 *     responses:
 *       201:
 *         description: Novo admin cadastrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       403:
 *         description: Acesso negado
 *       400:
 *         description: Erro na requisição
 * /auth/login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Logar e receber Token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *             required:
 *               - email
 *               - password
 *     responses:
 *       200:
 *         description: Logado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 */
autenticar.post("/signup", autenticarController.cadastrar);
autenticar.post("/admin", autenticarController.cadastrarAdmin);
autenticar.post("/login", autenticarController.logar);
autenticar.put(
  "/atualizar/:id",
  autenticarMiddleware,
  autenticarController.atualizar
);
autenticar.delete(
  "/deletar/:id",
  autenticarMiddleware,
  autenticarController.deletar
);
