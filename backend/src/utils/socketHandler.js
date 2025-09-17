
const initSocketHandlers = (io) => {
  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
    try {
      console.log("  handshake auth:", socket.handshake.auth);
      console.log("  handshake headers origin:", socket.handshake.headers.origin);
      console.log("  handshake transport:", socket.conn.transport.name);
    } catch (e) {
      // ignore if any missing
    }

    socket.on("join", (userData) => {
      const { userId, role } = userData;

      if (role === "admin") {
        socket.join("admins");
        console.log(`Admin ${userId} joined admin room`);
      }

      if (role === "shipper" || role === "carrier") {
        socket.join(userId);
        socket.join(role + "s"); 
        console.log(
          `${role} ${userId} joined their personal room and ${role}s room`
        );
      }
    });

 
    socket.on("leave", (roomId) => {
      socket.leave(roomId);
      console.log(`Client ${socket.id} left room ${roomId}`);
    });


    socket.on("location:update", (data) => {
      const { shipmentId, location } = data;

      socket.to("admins").to(data.shipperId).emit("location:updated", {
        shipmentId,
        location,
        timestamp: new Date(),
      });

      console.log(`Location update for shipment ${shipmentId}`);
    });

    
    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });

  const emitShipmentCreated = (shipment) => {
    io.to("carriers").to("admins").emit("shipment:created", {
      id: shipment._id,
      shipperName: shipment.shipperName,
      pickupLocation: shipment.pickupLocation,
      deliveryLocation: shipment.deliveryLocation,
      cargoType: shipment.cargoType,
      status: shipment.status,
    });
  };

  const emitShipmentStatusUpdated = (shipment) => {
    io.to(shipment.shipper.toString()).emit("shipment:statusUpdated", {
      id: shipment._id,
      status: shipment.status,
    });

    io.to("admins").emit("shipment:statusUpdated", {
      id: shipment._id,
      status: shipment.status,
      carrier: shipment.carrier,
    });
  };

  return {
    emitShipmentCreated,
    emitShipmentStatusUpdated,
  };
};

export default initSocketHandlers;
