const session= require("express-session");
const keyClock= require("keycloak-connect");


const memoryStore = new session.MemoryStore();

const keycloak = new keyClock({
    store: memoryStore,
  }, {
    clientId: 'web_app',
    bearerOnly: true,
    url: 'http://localhost:8080', 
    realm: 'chanyukt-realm',
    credentials: {
      secret: 'IqeN3vANN7TTdMXCeIZXYOG4tOyNAkn9',
    },
  });

  module.exports = {
    keycloak,
    memoryStore
  };