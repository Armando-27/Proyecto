exports.procesarPedido = (req, res) => {
  const { nombre, total } = req.body;
  console.log(`\n🛒 Pedido recibido de: ${nombre} | Total: $${total}`);

  res.json({
    message: `¡Pedido procesado con éxito! Gracias por tu compra, ${nombre}.`,
    orderId: `#PCB-${Math.floor(10000 + Math.random() * 90000)}`
  });
};