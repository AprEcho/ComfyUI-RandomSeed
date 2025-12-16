import { app } from "/scripts/app.js";

app.registerExtension({
    name: "Comfy.RandomSeed",
    async beforeRegisterNodeDef(nodeType, nodeData, app) {
        if (nodeData.name === "RandomSeed") {
            const onNodeCreated = nodeType.prototype.onNodeCreated;
            nodeType.prototype.onNodeCreated = function () {
                onNodeCreated?.apply(this, arguments);

                const seedWidget = this.widgets.find(w => w.name === "seed");

                const button = this.addWidget("button", "🎲 随机&运行", "button", () => {
                    // Set a new random seed
                    seedWidget.value = Math.floor(Math.random() * 1125899906842624);
                    // Queue the prompt
                    app.queuePrompt();
                });
                // This button doesn't need to be saved with the workflow
                button.serialize = false;
            };
        }
    },
});