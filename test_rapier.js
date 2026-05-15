const RAPIER = require('@dimforge/rapier3d-compat');
RAPIER.init().then(() => {
    const desc = RAPIER.RigidBodyDesc.dynamic();
    console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(desc)));
});
