---
title: Bienvenido al perfil de estudio de krypton612
---

# Krypton612 - Correcciones
---

## 📌 Descripción

Este sitio web contiene todas las **correcciones, avances, notas y documentación** relacionados con mi tesis.  
El proyecto busca **diseñar y desplegar una distribución Linux basada en Debian** orientada a la implementación de honeypots de seguridad para la **Escuela Militar de Ingeniería (EMI)**.

Se incluyen tanto las **bases teóricas** como la **parte práctica**, abarcando desde el diseño de honeypots en Laravel hasta la integración con entornos de seguridad y visualización de datos mediante el stack **ELK**.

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
2. Responder ante ataques de **fuerza bruta**, **SQL Injection** y **XSS**.
3. Integrarse con **Docker Compose** para desplegar en entornos aislados.
4. Exportar logs en formato **JSON** para su análisis.
5. Conectarse con el **stack ELK** (Elasticsearch, Logstash, Kibana).

---

## 🛠️ Tecnologías y Herramientas

- **Framework:** Laravel  
- **Contenedores:** Docker & Docker Compose  
- **Stack de análisis:** ELK (Filebeat, Logstash, Elasticsearch, Kibana)  
- **Testing de seguridad:** sqlmap, hydra, curl, Burp Suite  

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

- [[Laravel como honeypot]]  
- [[Honeypot]]  
- [[Diseño del Honeypot en EMI]]  

---

## 🏷️ Tags

`#tesis` `#obsidian` `#honeypot` `#laravel` `#debian` `#seguridad` `#desarrollo`

---

✍️ Autor: **Ronald Diaz (Krypton612)**  
📅 Proyecto desarrollado en el marco de la tesis de grado.

