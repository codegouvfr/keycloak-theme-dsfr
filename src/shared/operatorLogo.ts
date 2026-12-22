export type OperatorLogo = {
    orientation: "horizontal";
    imgUrl: string;
    alt: string;
};

/**
 * Logo opérateur du header DSFR, lu dans les propriétés du thème.
 * Un chemin relatif désigne une ressource du thème (par ex. `img/logo.svg` dans un thème enfant
 * qui hérite de DSFR) ; une URL absolue ou un chemin commençant par `/` est utilisé tel quel.
 */
export function getOperatorLogo(params: {
    src: string | undefined;
    alt: string | undefined;
    resourcesPath: string;
}): OperatorLogo | undefined {
    const { src, alt, resourcesPath } = params;

    if (!src) {
        return undefined;
    }

    const isAbsolute = /^([a-z][a-z0-9+.-]*:|\/)/i.test(src);

    return {
        orientation: "horizontal",
        imgUrl: isAbsolute ? src : `${resourcesPath}/${src}`,
        alt: alt ?? ""
    };
}
