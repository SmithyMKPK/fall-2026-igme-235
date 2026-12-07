/**
 * The font that each node will have here
 * @type {String}
 */
const DefaultFont = 'Arial';

/**
 * The default color that the text will have
 * @type {PIXI.FillInput}
 */
const DefaultColor = 'white';

/**
 * The style, including font, in how the title label should look
 * @type {PIXI.TextStyle}
 */
const TitleLabelStyle = new PIXI.TextStyle({
    fontFamily: DefaultFont,
    fontSize: 36,
    fill: DefaultColor,
    align: 'center',
});

/**
 * The style for how subtexts should be
 * @type {PIXI.TextStyle}
 */
const SubtitleLabelStyle = new PIXI.TextStyle({
    fontFamily: DefaultFont,
    fontSize: 25,
    fill: DefaultColor,
    align: 'center',
});

/**
 * The style for how regular sized texts should be
 * @type {PIXI.TextStyle}
 */
const RegularLabelStyle = new PIXI.TextStyle({
    fontFamily: DefaultFont,
    fontSize: 20,
    fill: DefaultColor,
    align: 'center',
})

/**
 * The text for the main title
 * @type {PIXI.Text}
 */
const TitleText = new PIXI.Text({
    text: "Untitled Battle Sim",
    style: TitleLabelStyle
});

const TitleScreenScene = new Scene([new FocusNode(TitleText)]);

SceneManager.instance.changeScene(TitleScreenScene);