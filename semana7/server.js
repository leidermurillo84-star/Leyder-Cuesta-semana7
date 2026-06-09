const express = require('express');
const app = express();
const PORT = 3000;

// CRITERIO: El servidor usa express.json() para recibir datos en formato JSON
app.use(express.json());

// CRITERIO: Uso de un array para almacenar la información en memoria (volátil)
let reportesCiudadanos = [];

// CRITERIO: Ruta GET /reportes para consultar todos los datos guardados
app.get('/reportes', (req, res) => {
    res.status(200).json(reportesCiudadanos);
});

// CRITERIO: Ruta POST /reportes para registrar un nuevo reporte ciudadano
app.post('/reportes', (req, res) => {
    const nuevoReporte = req.body;
    
    // Validación básica para asegurar que el cuerpo traiga datos
    if (!nuevoReporte.titulo || !nuevoReporte.descripcion) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    // Agregar el nuevo reporte al arreglo en memoria
    reportesCiudadanos.push(nuevoReporte);
    
    res.status(201).json({
        mensaje: 'Reporte ciudadano registrado con éxito',
        reporte: nuevoReporte
    });
}); // <--- Aquí se cierra la llave y el paréntesis de la ruta POST

// Levantar el servidor en el puerto 3000
app.listen(PORT, () => {
    console.log(`Servidor corriendo con éxito en http://localhost:${PORT}`);
});

