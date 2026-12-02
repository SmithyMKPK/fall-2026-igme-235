/**
 * This script is dedicated to storing the code of the blank screen as well as the controller keys
 */
"use strict";

const app = new PIXI.Application({
    width: 600,
    height: 600
});

const contentArea = document.querySelector('div');

document.body.append(app.view);