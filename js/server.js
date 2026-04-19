const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());

/**
 * ── CONFIGURACIÓN DE RUTA ESPECÍFICA ──
 * Basado en lo que me comentas, la ruta debe llegar hasta 'pc-builder'
 * para que el servidor encuentre el index.html al iniciar.
 */
const rutaProyecto = 'C:/Users/ringo/OneDrive/Documentos/GitHub/Proyecto';
app.use(express.static(rutaProyecto))

// Servir archivos estáticos desde la subcarpeta pc-builder
app.use(express.static(rutaProyecto));

/**
 * ── RUTA DE CHECKOUT ──
 */
app.post('/checkout', (req, res) => {
    const { nombre, total } = req.body;
    console.log(`\n🛒 Pedido recibido de: ${nombre} | Total: $${total}`);
    
    res.json({ 
        message: `¡Pedido procesado con éxito! Gracias por tu compra, ${nombre}.`,
        orderId: `#PCB-${Math.floor(10000 + Math.random() * 90000)}`
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`\n🚀 Servidor funcionando en: http://localhost:${PORT}`);
    console.log(`📁 Buscando index.html en: ${rutaProyecto}`);
});