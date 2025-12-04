import express from "express";
import { autenticar } from "./autenticarRoutes";
import { consulta } from "./consultaRoutes";
import { disponibilidade } from "./disponibilidadeRoutes";
import { historico } from "./historicoRoutes";
import { hospital } from "./hospitalRoutes";
import { leito } from "./leitoRoutes";
import { notificacoes } from "./notificacoesRoutes";
import { paciente } from "./pacientesRoutes";
import { prescricao } from "./prescricaoRoutes";
import { profissional } from "./profissionalRoutes";
import { prontuario } from "./prontuarioRoutes";
import { quarto } from "./quartoRoutes";
import { teleconsulta } from "./teleconsultaRoutes";

import { autenticarMiddleware } from "../middlewares/autenticacao";

export const router = express.Router();

router.use("/auth", autenticar);
router.use("/consultas", autenticarMiddleware, consulta);
router.use("/disponibilidades", autenticarMiddleware, disponibilidade);
router.use("/historicos", autenticarMiddleware, historico);
router.use("/hospitais", autenticarMiddleware, hospital);
router.use("/leitos", autenticarMiddleware, leito);
router.use("/notificacoes", autenticarMiddleware, notificacoes);
router.use("/prescricoes", autenticarMiddleware, prescricao);
router.use("/profissionais", autenticarMiddleware, profissional);
router.use("/prontuarios", autenticarMiddleware, prontuario);
router.use("/quartos", autenticarMiddleware, quarto);
router.use("/teleconsultas", autenticarMiddleware, teleconsulta);
router.use("/pacientes", autenticarMiddleware, paciente);
