# Alke Wallet

Aplicación web front-end que simula una billetera digital. Permite iniciar sesión, consultar el saldo, realizar depósitos, transferir dinero, agregar contactos y revisar el historial de movimientos.

## Autora

María Soledad Catalán Vilches - Curso de Desarrollo Front-End, Módulo 2.

## Acceso de demostración

- Usuario: `maria`
- Contraseña: `1234`

## Funcionalidades

- Inicio de sesión con validación básica.
- Visualización del saldo disponible.
- Depósitos con actualización inmediata del saldo.
- Transferencias con validación de saldo suficiente.
- Registro de contactos.
- Historial y filtro de depósitos y transferencias.
- Persistencia local de datos mediante LocalStorage.
- Diseño responsivo para computador, tablet y teléfono.

## Tecnologías

- HTML5
- CSS3
- JavaScript
- jQuery
- Bootstrap 5
- LocalStorage

## Estructura del proyecto

```text
alke-wallet/
├── index.html
├── login.html
├── menu.html
├── deposit.html
├── sendmoney.html
├── transactions.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── screenshots/
├── docs/
│   └── Documentacion_Alke_Wallet.pdf
├── README.md
└── .gitignore
```

## Cómo ejecutar

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto.
3. Abrir `index.html` en Google Chrome, Microsoft Edge o Firefox.
4. Ingresar con las credenciales de demostración.

No requiere instalación ni servidor. Es necesario tener conexión a Internet para cargar Bootstrap y jQuery desde CDN.

## Flujo de navegación

`index.html` → `login.html` → `menu.html` → depósito, envío de dinero o movimientos.

## Repositorio

Repositorio de entrega: `https://github.com/mariacatalanvilches-art/alke-wallet`

## Ramas solicitadas

Para reflejar el flujo de trabajo del módulo, el repositorio debe contar con:

- `main`: versión estable.
- `feature/login`: funcionalidad de inicio de sesión.
- `feature/depositos`: depósitos y saldo.
- `feature/transacciones`: transferencias e historial.

## Estado

Versión corregida de la entrega, con estructura organizada, documentación y evidencias gráficas.
