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
    style: TitleLabelStyle,
    anchor: 0.5,
    x: 600 / 2,
    y: 600 / 6,
});

/**
 * The text for the subtitle
 */
const SubtitleText = new PIXI.Text({
    text: "A Last-Minute Project by Adon Smith Griffin",
    style: SubtitleLabelStyle,
    anchor: 0.5,
    x: 600 / 2,
    y: 600 / 5,
});

const DocumentationText = new PIXI.Text({
    text: "Documentation",
    style: RegularLabelStyle,
    anchor: 0.5,
    x: 600 / 2,
    y: 600 - 600 / 4,
})

/**
 * The node for the title
 * @type {FocusNode}
 */
const TitleNode = new FocusNode(TitleText);

/**
 * The node for the subtitle
 */
const SubtitleNode = new FocusNode(SubtitleText)

const DocumentationNode = new FocusNode(DocumentationText);




const TitleScreenScene = new Scene([TitleNode, SubtitleNode, DocumentationNode], TitleNode);

TitleScreenScene.setSelectAction(SubtitleNode, () => {
    console.log("Start was selected");
});