/**
 * This script is dedicated to storing the code of the blank screen as well as the controller keys
 */
"use strict";

/**
 * @type {PIXI.Application} A reference to the application that the game takes place in entirely
 */
const app = new PIXI.Application();

/**
 * @type {HTMLElement | null} The div containing all of the content of the game
 */
const contentArea = document.body.querySelector('div');

/**
 * @type {Number} The width, in pixels, of any given scene
 */
const sceneWidth = 600;

/**
 * @type {Number} the height, in pixels, of any given scene
 */
const sceneHeight = 600;


app.stage.eventMode = 'none';
app.stage.interactiveChildren = false;
loadAssets();


async function loadAssets() {
    // Will eventually have it so that sprites would potentially load here, or in the scene. Haven't thought through on it yet.
    // PIXI.Assets.addBundle("sprites", {});

    // // 1. Register your sprites with app.loader
    // app.loader.add()

    // // 2. Load them and build your sprites inside the callback
    // app.loader.load((loader, resources) => {});

    setup();
}

async function setup(){
    await app.init({width: sceneWidth, height: sceneHeight, antialias: true});

    if (contentArea){
        contentArea.appendChild(app.canvas);
    }
    SceneManager.app = app;

    SceneManager.instance.changeScene(TitleScreenScene);

    console.log(app.stage.children);
}