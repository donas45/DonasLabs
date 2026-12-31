# DonasLabs


## Descripción

DonasLabs es una marca de desarrollo de software,
páginas web y soluciones digitales.

Su objetivo es ofrecer soluciones tecnológicas
personalizadas para emprendedores, profesionales
y empresas, combinando creatividad, innovación
y desarrollo tecnológico.
## Vista previa

![Vista de DonasLabs](screenshots/desktop.png)

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Vite
- Git
- GitHub

## Funcionalidades

- Diseño adaptable a computadoras, tablets y celulares.
- Interfaz moderna con temática oscura.
- Sección de presentación de servicios.
- Formulario de contacto con validaciones en JavaScript.
- Mensajes dinámicos de error y confirmación.
- Efectos visuales interactivos mediante CSS.
- Enlace de demostración a WhatsApp.

## Estado del proyecto

Actualmente en desarrollo.

El formulario cuenta con validaciones del lado
del cliente. La integración con un servicio de
envío de mensajes está pendiente.
## Instalación y ejecución
## Variables de entorno

Para habilitar las funcionalidades de contacto, crea un
archivo `.env` en la raíz del proyecto utilizando
`.env.example` como referencia.

```env
VITE_WHATSAPP_NUMBER=
VITE_FORMSPREE_ENDPOINT=
```

- `VITE_WHATSAPP_NUMBER`: número de WhatsApp con código de país.
- `VITE_FORMSPREE_ENDPOINT`: URL del formulario de Formspree.

Reinicia el servidor de desarrollo después de configurar
las variables.

## Formulario de contacto

El formulario cuenta con:

- Validación de datos mediante JavaScript.
- Envío de solicitudes mediante Formspree.
- Notificaciones por correo electrónico.
- Prevención de envíos duplicados.
- Indicador de estado durante el envío.
- Manejo de errores de conexión.
- Mensajes de confirmación y error.

### 1. Clonar el repositorio

```bash
git clonegit remote set-url origin https://github.com/donas45/DonasLabs.git 

### 2. Entrar al proyecto

```bash
cd Donaslabs
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```## Estructura del proyecto

```text
DonasLabs/
├── public/
├── src/
│   ├── assets/
│   ├── main.js
│   ├── style.css
│   └── counter.js
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Autor

Desarrollado por Donas.

GitHub: [donas45](https://github.com/donas45)


