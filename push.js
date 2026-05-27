var push = require('web-push');

let vapidKeys = {
  publicKey: "BOCb2rIr277_UHn7x3sOQkJ9QztlTx4P_lb9V1Qo2lbikCHivu60LtuidtvGs5IW4f0gZZe7XXdfvcvQrBo6I5A",
  privateKey: "lZcp367klMKoxdKOJTBmt1nt7Jp5rmOvRmrDj38kKEo",
}

push.setVapidDetails('malito:test@code.co.uk', vapidKeys.publicKey, vapidKeys.privateKey)

let sub= {};

push.sendNotification(sub, 'text message')