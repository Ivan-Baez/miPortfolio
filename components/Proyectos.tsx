"use client";
import Image from "next/image";
import { useState } from "react";

function Carrusel({ imagenes }: { imagenes: string[] }) {
  const [index, setIndex] = useState(0);

  const siguiente = () => setIndex((index + 1) % imagenes.length);
  const anterior = () => setIndex((index - 1 + imagenes.length) % imagenes.length);

  return (
    <div className="relative w-full h-64 mb-4">
      <Image
        src={imagenes[index]}
        alt={`Imagen ${index + 1}`}
        width={600}
        height={300}
        className="rounded-md object-cover w-full h-full"
      />
      <button
        onClick={anterior}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 
                   bg-gray-800 text-white px-2 py-1 rounded 
                   hover:bg-gray-700 hover:scale-110 transition z-20"
      >
        ◀
      </button>
      <button
        onClick={siguiente}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 
                   bg-gray-800 text-white px-2 py-1 rounded 
                   hover:bg-gray-700 hover:scale-110 transition z-20"
      >
        ▶
      </button>

      {/* Indicadores */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
        {imagenes.map((_, i) => (
          <span
            key={i}
            className={`w-3 h-3 rounded-full ${i === index ? "bg-teal-200" : "bg-gray-500"}`}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default function Proyectos() {
  const proyectos = [
    {
    titulo: "Nekojita - Plataforma Punk Rock 🎸",
    descripcion:"Plataforma web oficial para la banda independiente Nekojita, desarrollada bajo la metodología Specification-Driven Development (SDD) y asistencia de agentes de IA. Implementa una arquitectura serverless moderna desplegada en AWS mediante Amplify, Lambda y API Gateway, proporcionando escalabilidad, alto rendimiento y una gestión eficiente de contenido para la banda y sus seguidores.",
    tecnologias: [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "NestJS",
    "AWS",
    "OpenCode",
  ],
  link:"https://github.com/Ivan-Baez/bandaderock-nekojita-asistidoConIa",
  deploy:"https://main.d24yg7jjg9x6bk.amplifyapp.com/",
  imagenes: [
  "/assets/nekojita/nekojita-inicio.png",
  "/assets/nekojita/nekojita-acceso.png",
  "/assets/nekojita/nekojita-panel.png",
  "/assets/nekojita/nekojita-carrusel.png"
  ],
},
{
  titulo: "Cinema App 🎬",
  descripcion:"Plataforma de gestión de películas jh con chatbot integrado y agentes de IA para recomendaciones y soporte automatizado, aplicando principios de AI Engineering.",
  tecnologias: ["Next.js","MongoDB", "AI Multiagent System,OpenCode","RAG","Context7 y MCP"],
  link: "https://github.com/Ivan-Baez/M2-Asistido-con-IA",
  deploy: "https://m2-asistido-con-ia-1.onrender.com/", // si lo tenés desplegado, poné la URL aquí
  imagenes: [
    "/assets/CinemaM2/cinemaCatalagoDePeliculas.png",
    "/assets/CinemaM2/cinemaHistoriaCine.png",
    "/assets/CinemaM2/cinemaSobreProyecto.png",
    "/assets/CinemaM2/cinemaCrearPelicula.png"
  ]
},

    {
      titulo: "Go Safe 🏞️",
      descripcion:"Plataforma que conecta instructores de turismo con personas interesadas en experiencias seguras. Desarrollada por un equipo remoto internacional de 5 desarrolladores (Frontend y Backend) distribuidos entre Argentina, Colombia y Venezuela, utilizando control de versiones y colaboración mediante GitHub.",
      tecnologias: ["React", "TailwindCSS", "WebSocket"],
      link: "https://github.com/Ivan-Baez/GO-SAFE-pf-",
      deploy: "https://gosafe-seven.vercel.app/",
      imagenes: [
        "/assets/goSafe/Go Safe 1.png",
        "/assets/goSafe/Go Safe 2.png",
        "/assets/goSafe/Go Safe 3.png"
      ]
    },
    {
      titulo: "E-commerce Backend 🛒",
      descripcion:"API REST para e-commerce desarrollada con Node.js, Express y PostgreSQL. Incluye autenticación con JWT, gestión de usuarios, productos y órdenes de compra. Cuenta con documentación interactiva mediante Swagger para facilitar el consumo y las pruebas de los endpoints, y fue desplegada en Render para su acceso en la nube.",
      tecnologias: ["Node.js", "Express", "MongoDB", "JWT"],
      link: "https://github.com/Ivan-Baez/pm4-backend",
      deploy: "https://pm4-backend-5foa.onrender.com/api",
      imagenes: [
        "/assets/backendEcomerce/BackendEcomerce1.png",
        "/assets/backendEcomerce/BackendEcomerce2.png"
      ]
    },
    {
      titulo: "Appointment Manager (Frontend) 🏥",
      descripcion:"Plataforma integral de gestión de turnos diseñada para organizaciones públicas y privadas. Permite a los usuarios registrarse, iniciar sesión y reservar citas seleccionando la fecha y el horario disponibles. El sistema centraliza la gestión de reservas, disponibilidad y atención, además de mantener un historial de turnos confirmados, completados y cancelados. Su diseño flexible le permite adaptarse a distintos sectores como hospitales, clínicas, consultorios médicos, estudios jurídicos, centros educativos, organismos públicos, salones de belleza, gimnasios y comercios, mejorando la experiencia tanto de administradores como de clientes.",
      tecnologias: ["Next.js", "TypeScript"],
      link: "https://github.com/Ivan-Baez/APPOINTMENT-MANAGER-pm3-",
      deploy: "https://appointment-manager-pm3-1.onrender.com/",
      imagenes: [
        "/assets/appointmentManager/Apointment Manager 1.png",
        "/assets/appointmentManager/Apointment Manager 2.png",
        "/assets/appointmentManager/Apointment Manager 4.png",
        "/assets/appointmentManager/Apointment Manager 5.png"
      ]
    },
    {
      titulo: "Appointment Manager (Backend) 📅",
      descripcion:"Backend para una plataforma de gestión de turnos, encargado de registrar y administrar toda la información relacionada con reservas, usuarios y disponibilidad. Permite almacenar el historial completo de citas, incluyendo turnos confirmados, completados y cancelados, facilitando el seguimiento y la gestión de la atención. Diseñado para adaptarse a distintos sectores como hospitales, clínicas, consultorios, estudios profesionales, organismos públicos y comercios.",
      tecnologias: ["NestJS", "PostgreSQL", "TypeScript"],
      link: "https://github.com/Ivan-Baez/APPOINTMENT-MANAGER-pm3-",
      deploy: "https://appointment-manager-pm3.onrender.com/",
      imagenes: [
        "/assets/appointmentManager/Apointment Manager 6.png",
        "/assets/appointmentManager/Apointment Manager 7.png",
        "/assets/backendEcomerce/endpointsPrueva.png"
      ]
    }
  ];

  return (
    <section id="proyectos" className="p-12 bg-[#000000] text-white">
      <h2 className="text-3xl font-bold mb-12 text-center text-white">
        Proyectos
      </h2>
      <div className="grid md:grid-cols-2 gap-12">
        {proyectos.map((proyecto, index) => (
          <div
            key={index}
            className="border border-gray-700 rounded-lg p-8 shadow-md 
             bg-[#111827] transform transition-transform duration-300 ease-in-out 
             hover:scale-105 hover:shadow-xl hover:ring-2 hover:ring-teal-200 hover:z-10 relative overflow-hidden"
          >
            <Carrusel imagenes={proyecto.imagenes} />
            <h3 className="text-2xl font-semibold text-teal-200">
              {proyecto.titulo}
            </h3>
            <p className="mt-2 text-gray-300">{proyecto.descripcion}</p>
            <p className="mt-2 text-sm text-gray-400">
              Tecnologías: {proyecto.tecnologias.join(", ")}
            </p>
            <div className="flex flex-col gap-2 mt-4">
              <a
                href={proyecto.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded transition w-full md:w-auto"
              >
                Ver repositorio
              </a>
              {proyecto.deploy && (
                <a
                  href={proyecto.deploy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition w-full md:w-auto"
                >
                  Abrir aplicación
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
