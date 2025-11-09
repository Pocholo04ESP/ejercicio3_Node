# 🧩 Node Ejercicio 3

## Ejercicio 3 — Servidor HTTP + Generador de contraseñas

### 📝 Descripción
Este proyecto implementa un **servidor HTTP** con **Node.js** que genera contraseñas aleatorias combinando palabras de un diccionario de texto.  
Permite indicar cuántas palabras incluir en la contraseña mediante un parámetro en la URL.

---

### ⚙️ Funcionalidad

- Lee el fichero `diccionario.txt`, que contiene palabras separadas por comas.
- Cada vez que se accede al servidor, selecciona varias palabras al azar y forma una contraseña.
- El número de palabras se indica mediante el parámetro `x` en la URL:
  - Ejemplo: [http://localhost:3000/?x=5](http://localhost:3000/?x=5)
- Si no se indica `x`, o el valor es inválido, se usan **3 palabras** por defecto.

---

### 🚀 Ejecución

1. Instalar dependencias (si las hubiera):

   ```bash
   npm install
   ```

2. Iniciar el servidor:

   ```bash
   npm start
   ```

3. Abrir en el navegador:

   👉 [http://localhost:3000](http://localhost:3000)

4. Para generar contraseñas más largas:

   👉 [http://localhost:3000/?x=6](http://localhost:3000/?x=6)

---

### 🧰 Tecnologías usadas
- Node.js  
- Módulos nativos `http`, `fs`, y `url`

---

### 📂 Estructura del proyecto

```
ejercicio3_node/
├── ejercicio3.js
├── diccionario.txt
├── package.json
└── README.md
```

---

✍️ **Autor:** Javier Rozalén  
