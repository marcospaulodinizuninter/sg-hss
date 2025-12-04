import { Express } from "express";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import path from "path";
import { config } from "./config";

const isProd = config.NODE_ENV === "production";

const apis = isProd
  ? [
      path.join(__dirname, "/routes/*.js"),
      path.join(__dirname, "/controllers/*.js"),
    ]
  : [
      path.join(process.cwd(), "src/routes/*.ts"),
      path.join(process.cwd(), "src/controllers/*.ts"),
    ];

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "SG-HSS Backend API",
      version: "1.0.0",
      description: "Documentação da API do sistema de gestão hospitalar SG-HSS",
    },
    servers: [{ url: `http://localhost:${process.env.PORT || 3000}` }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        Signup: {
          type: "object",
          properties: {
            name: { type: "string", example: "Marcos" },
            email: {
              type: "string",
              format: "email",
              example: "marcos@example.com",
            },
            cpf: { type: "string", example: "12345678901" },
            password: { type: "string", example: "strongPassword123" },
            role: { type: "string", example: "patient" },
          },
          required: ["name", "email", "password"],
        },
        User: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            name: { type: "string", example: "Marcos" },
            email: {
              type: "string",
              format: "email",
              example: "marcos@example.com",
            },
            cpf: { type: "string", example: "12345678901" },
            role: { type: "string", example: "patient" },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        Paciente: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            userId: { type: "number", example: 1 },
            cpf: { type: "string", example: "12345678901" },
            birthDate: {
              type: "string",
              format: "date",
              example: "1990-01-01",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        Profissional: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            userId: { type: "number", example: 1 },
            unitId: { type: "number", example: 1 },
            crm: { type: "string", example: "CRM123456" },
            specialty: { type: "string", example: "Cardiologia" },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        HospitalUnit: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            name: { type: "string", example: "Hospital Central" },
            city: { type: "string", example: "São Paulo" },
            address: { type: "string", example: "Rua Principal, 123" },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        Consulta: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            patientId: { type: "number", example: 1 },
            professionalId: { type: "number", example: 1 },
            scheduledAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
            status: { type: "string", example: "agendada" },
            unitId: { type: "number", example: 1 },
            notes: { type: "string", example: "Levar exames anteriores" },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        MedicalRecord: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            patientId: { type: "number", example: 1 },
            profissionalId: { type: "number", example: 1 },
            consultaId: { type: "number", example: 1 },
            content: {
              type: "string",
              example: "Detalhes do prontuário médico",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        Prescription: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            medicalRecordId: { type: "number", example: 1 },
            content: {
              type: "string",
              example: "Detalhes da prescrição médica",
            },
            issuedById: { type: "number", example: 1 },
            issuedByName: { type: "string", example: "Dr. Smith" },
            digitalSignature: {
              type: "string",
              example: "assinaturaDigital123",
            },
            issuedAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
            expiresAt: {
              type: "string",
              format: "date-time",
              example: "2024-06-01T00:00:00Z",
            },
          },
        },
        Notification: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            userId: { type: "number", example: 1 },
            title: { type: "string", example: "Nova consulta agendada" },
            body: {
              type: "string",
              example: "Você tem uma nova consulta agendada",
            },
            channel: { type: "string", example: "inapp" },
            meta: { type: "object", example: { consultaId: 1 } },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        RefreshToken: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            userId: { type: "number", example: 1 },
            revoked: { type: "boolean", example: false },
            expiresAt: {
              type: "string",
              format: "date-time",
              example: "2024-07-01T00:00:00Z",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
            token: { type: "string", example: "refreshToken123" },
          },
        },
        Availability: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            professionalId: { type: "number", example: 1 },
            startAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T09:00:00Z",
            },
            endAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T17:00:00Z",
            },
            recurringRule: {
              type: "string",
              example: "FREQ=WEEKLY;BYDAY=MO,WE,FR",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        VideoSession: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            roomId: { type: "string", example: "room123" },
            consultaId: { type: "number", example: 1 },
            token: { type: "string", example: "token123" },
            metadata: { type: "object", example: { quality: "HD" } },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        AuditLog: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            userId: { type: "number", example: 1 },
            action: { type: "string", example: "CREATE_CONSULTA" },
            resource: { type: "string", example: "Consulta" },
            resourceId: { type: "string", example: "1" },
            meta: { type: "object", example: { pacienteId: 1 } },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        Room: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            name: { type: "string", example: "room123" },
            capacity: { type: "number", example: 10 },
            location: { type: "string", example: "First Floor" },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        PatientHistory: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            patientId: { type: "number", example: 1 },
            bedId: { type: "number", example: 1 },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        Bed: {
          type: "object",
          properties: {
            id: { type: "number", example: 1 },
            name: { type: "string", example: "Bed 101" },
            roomId: { type: "number", example: 1 },
            unitId: { type: "number", example: 1 },
            status: { type: "string", example: "disponivel" },
            type: { type: "string", example: "leito" },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              example: "2024-01-01T00:00:00Z",
            },
          },
        },
        Historico: {
          type: "object",
          properties: {
            medicalRecords: {
              type: "array",
              items: { $ref: "#/components/schemas/MedicalRecord" },
            },
            prescriptions: {
              type: "array",
              items: { $ref: "#/components/schemas/Prescription" },
            },
            consultas: {
              type: "array",
              items: { $ref: "#/components/schemas/Consulta" },
            },
            bedHistory: {
              type: "array",
              items: { $ref: "#/components/schemas/PatientHistory" },
            },
          },
        },
      },
    },
    security: [],
  },
  apis,
};

const swaggerSpec = swaggerJSDoc(options);

export default function setupSwagger(app: Express) {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}
