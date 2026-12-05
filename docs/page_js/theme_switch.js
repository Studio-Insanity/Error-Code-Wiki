
document$.subscribe(function () {
    // Detect the theme specified by the current page
    const themeElement = document.querySelector(
        "[data-page-theme]"
    );

    const theme = themeElement?.dataset.pageTheme || "default";

    // Find or create the stylesheet
    let themeLink = document.querySelector(
        "link[data-page-theme-stylesheet]"
    );

    if (!themeLink) {
        themeLink = document.createElement("link");
        themeLink.rel = "stylesheet";
        themeLink.dataset.pageThemeStylesheet = "true";
        document.head.appendChild(themeLink);
    }

    // Resolve the theme stylesheet
    const siteRoot = new URL("../../../../", document.baseURI);

    const themeURL = new URL(
        `stylesheets/page_themes/entity_themes/${theme}_theme.css`,
        siteRoot
    );

    if (themeURL) {
        document.body.classList.forEach(className => {
            if (className.endsWith("-theme")) {
                document.body.classList.remove(className);
            }
        });
        
        document.body.classList.add(theme + "-theme");
    }

    // Apply the theme
    themeLink.href = themeURL.href;

    console.log("Current page theme:", theme);
    console.log("Theme stylesheet:", themeURL.href);
});
