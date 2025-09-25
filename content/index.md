---
title: Bienvenido al perfil de estudio de krypton612
---
# Krypton612 - Correcciones

---

  ## 📌 Descripción

Este sitio web contiene todas las **correcciones, avances, notas y documentación** relacionados con mi tesis.

El proyecto busca [[DISEÑO DE UNA DISTRIBUCIÓN LINUX DERIVADA DE DEBIAN PARA EL DESPLIEGUE DE HONEYPOTS DE SEGURIDAD EN LA ESCUELA MILITAR DE INGENIERÍA UNIDAD ACADÉMICA DEL TRÓPICO]] orientada a la implementación de honeypots de seguridad para la **Escuela Militar de Ingeniería (EMI)** asi tambien contribuyendo a la seguridad y desarrollo de software en bolivia [[Desarrollo de software]].

*Se incluyen tanto las **bases teóricas** como la **parte práctica**, abarcando desde el diseño de honeypots en Laravel hasta la integración con entornos de seguridad y visualización de datos mediante el stack **ELK**.*

---
  
## 📂 Estructura

- `Personas/Desarrollo/Honeypot/Laravel/`

Contiene la documentación y pruebas del honeypot desarrollado en Laravel.

- `Anexos/imagenes/`

Carpeta con imágenes de referencia y capturas (ej. logo de Laravel).

- `Notas y Tareas/`

Archivos en donde se detallan los **pendientes** y **planificación del proyecto**.

- `Correcciones/`

Ajustes y feedback aplicados a la tesis.

---
## 🎯 Objetivos del Honeypot en Laravel

1. Registrar intentos de acceso en rutas sensibles (`/login`, `/search`, `/admin`).
2. Monitoreo continuo de datos.
3. Integrarse con **Docker Compose** para desplegar en entornos aislados.
4. Exportar logs en formato **JSON** para su análisis.
5. Conectarse con el **stack [[5. Integrar con el stack ELK]]** (Elasticsearch, Logstash, Kibana).

  

---
 

## 🛠️ Tecnologías y Herramientas

  - **Framework:** [[Laravel]]
 - **Contenedores:** [[Docker]] & Docker Compose
 - **Stack de análisis:** ELK (Filebeat, Logstash, Elasticsearch, Kibana)
 - **Testing de seguridad:** dirsearch, hydra, curl, Burp Suite
  

---

  

## ✅ Estado de Avance

  

- [x] Definir red e infraestructura en Docker
- [x] Crear el proyecto en Laravel
- [x] Programar controladores, resources y rutas en Laravel
- [ ] ~~Integrar MySQL (descartado)~~
- [x] Crear contenedor de Docker y Docker Compose
- [x] Integrar con el stack ELK
- [x] Validar visualización en Kibana

  

---

  

## 📊 Resultados esperados

  

- Captura de logs detallados de accesos y ataques.

- Dashboards en Kibana mostrando:

- IPs atacantes más frecuentes.

- Usuarios/contraseñas más intentados.

- Reconocimiento agresivo.

- Geolocalización de los ataques.

  

---

  

## 📖 Referencias internas del Vault

  

- [[0. Introduccion a los honeypot en Laravel]]

- [[Honeypot]]

- [[DISEÑO DE UNA DISTRIBUCIÓN LINUX DERIVADA DE DEBIAN PARA EL DESPLIEGUE DE HONEYPOTS DE SEGURIDAD EN LA ESCUELA MILITAR DE INGENIERÍA UNIDAD ACADÉMICA DEL TRÓPICO]]
- [[Orquestación de contenedores]]


  

---

  

## 🏷️ Tags

  

`#tesis` `#obsidian` `#honeypot` `#laravel` `#debian` `#seguridad` `#desarrollo`

  

---

  

✍️ Autor: [[Krypton612 - Ronald Diaz]]

📅 Proyecto desarrollado en el marco de la tesis de grado.