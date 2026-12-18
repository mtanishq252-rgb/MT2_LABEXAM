const hoteldb = db.getSiblingDB("hotelDB");
const rooms = hoteldb.collection("rooms");
 rooms.insertmany([
  {
    id: 1,
    name: "Cozy Standard",
    type: "Standard",
    view: "City View",
    price_per_night: 2500,
    rooms_left: 6,
    },
    {
        id: 2,
        name: "Royal Deluxe",
        type: "Deluxe",
        view: "Sea View",
        price_per_night: 4500,
        rooms_left: 0,
    }
    {
        id: 3,
        name: "Garden Standard",
        type: "Standard",
        view: "Garden View",
        price_per_night: 2800,
        rooms_left: 4
    }
    {
        id: 4,
        name: "Ocean Deluxe",
        type: "Deluxe",
        view: "Sea View",
        price_per_night: 5200,
        rooms_left: 2
    }
    {
        id: 5,
        name: "Presidential Suite",
        type: "Suite",
        view: "City View",
        price_per_night: 9000,
        rooms_left: 1
    }
    {
        id: 6,
        
    }
    