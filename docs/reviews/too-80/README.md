# TOO-80 portfolio verification

Tested the Next.js static export locally in Chrome with desktop and mobile viewport emulation. Mobile checks used emulation, not physical devices. Screenshots show the homepage and the invoicing article.

| Viewport | Document height | Screenshots |
| --- | ---: | --- |
| 1363 × 936 | 4,764px | [Hero](hero1363.jpg) · [Work](work1363.jpg) · [Article](article1363.jpg) · [Diagram](diagram1363.jpg) |
| 390 × 844 | 7,383px | [Hero](hero390.jpg) · [Work](work390.jpg) · [Article](article390.jpg) · [Diagram](diagram390.jpg) |
| 320 × 844 | 8,051px | [Hero](hero320.jpg) · [Work](work320.jpg) · [Article](article320.jpg) · [Diagram](diagram320.jpg) |

Desktop was 25,152px shorter than the 29,916px baseline and 4,236px below the 9,000px target. Document widths matched the viewports. The three four-step diagrams stack on narrow screens. No overflow was measured in the headings, article copy or diagram steps.

## Reproduction and results

- Run `npm run lint` and `npm run build`. Both passed. Serve `out` as static files with directory indexes and no client-side fallback. The Pages workflow now checks that each linked article has a nonempty index.html.
- Scroll through the hero and jump rapidly between the top and bottom. WebGL drew frames during scrolling. All six work examples remained visible and each played a single 200ms entrance when brought into view.
- Enable reduced motion before loading and while on the page. WebGL draw counts stabilised in both cases, with no work entrances. Forcing WebGL context creation to fail showed the [static planet](fallback.jpg).
- Use Tab and Enter to skip to main content. Check the focus outline and navigate the mobile menu. Visit each article from Work, use Back, Forward and Back again. Check the URL and rendered content together. All three restored the expected screens after switching to native document links. Direct loads, refreshes and both directions between articles and Work passed locally.
- The [previous deployment](https://github.com/amcreed1999/amcreed1999.github.io/actions/runs/50717655617) uploaded flat .html files. On the live site each trailing-slash article URL returned 404, while the corresponding .html URL returned 200. Recheck the canonical URLs after this branch deploys.

## Analytics and links

The test used the exported pages under the production hostname in an isolated browser with the public Google tag and intercepted requests. One automatic page-view configuration appeared per loaded document. Scrolling and navigating between section hashes left that count unchanged. No manual page views appeared. No collection requests were captured, so actual GA4 event counts and receipt remain unconfirmed. Verify in Realtime or DebugView after deployment, including browser history restores.

The live résumé returned 200 and matched the local PDF byte for byte. The email link targets amcreed99@gmail.com. GitHub returned 200. The DOI redirected to the expected Sensors article, where the publisher returned 403. LinkedIn returned 999. Neither Club Fundraiser hostname resolved during testing. The portfolio and résumé use the same project URL. Confirm the current address before changing it.
