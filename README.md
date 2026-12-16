# Utkarsh Sinh

[Visit the portfolio](https://utkarshsinh.netlify.app/) · [Download my résumé](https://utkarshsinh.netlify.app/assets/Utkarsh-Sinh-Resume.pdf)

![Utkarsh Sinh, Senior Software Engineer at Capital One](assets/img/portfolio.jpg)

My engineering work, selected projects, education, and professional service. The portfolio is a static site built with HTML, CSS, and JavaScript. Netlify publishes the root of `main` with no build step.

## Local preview

Run `python3 -m http.server 8000` from the repository root, then visit [localhost:8000](http://localhost:8000). Serving over HTTP lets the browser load the shared SVG icons.

## Maintenance

- Update the portfolio copy, structured data, and links in `index.html`.
- Replace `assets/Utkarsh-Sinh-Resume.pdf` when publishing a new résumé.
- The day and night palettes are in `css/styles.css`. The theme control stores the visitor’s preference in their browser.
- `js/clusters.js` runs a small DBSCAN demonstration on synthetic points. The original [Python project](https://github.com/utkarshsinh/DBSCAN) is separate.

## Contact form

The form retains the Netlify Forms name `portfolio`. Name, email, and message are required. Phone is optional. Netlify handles submissions and checks the hidden `bot-field` honeypot. The GitHub Pages mirror posts to the Netlify site with a standard form submission. The local preview server only serves static files.

## Assets

The illustrations are original to this portfolio. App screenshots come from [SpinTyre](https://github.com/utkarshsinh/SpinTyreWeb). Employer marks belong to [Capital One](https://www.capitalone.com/), [DVI Grid Solutions](https://www.dvigridsolutions.com/), and [CGI](https://www.cgi.com/). The GitHub and LinkedIn icons come from [Simple Icons](https://simpleicons.org/).

DM Sans and Newsreader are self-hosted under the SIL Open Font License. See the license files in [assets/fonts](assets/fonts/).
