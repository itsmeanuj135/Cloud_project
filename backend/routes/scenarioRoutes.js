const router = require("express").Router();
const controller = require("../controllers/scenarioController");
router.get("/", controller.listScenarios);
router.post("/", controller.createScenario);
router.get("/compare", controller.compareScenarios);
router.get("/:id", controller.getScenario);
module.exports = router;
