# CoppahandGold Impact page

## Build
- Rename the navigation item to IMPACT and point it to `/impact`; render the existing page there and redirect `/foundation` to `/impact`.
- Keep the page's COPPAHANDGOLD FOUNDATION eyebrow, dark charcoal editorial styling, shared navigation/footer, and current logo typography unchanged.
- Remove the classroom image and create the requested text-only hero, approach section, and three-column work section using the supplied copy verbatim.
- Rework the bottom section into two aligned columns: refined body-sized ecosystem copy on the left and a single clickable institutional contact line on the right. Remove the email signup and its page-specific submission logic.

## Verify
- Check `/impact` and the `/foundation` redirect, exact copy, mailto link, removed image/form, navigation fit, and page alignment at desktop and mobile widths.
- Check preview build output and update the project roadmap.

## Technical details
- Reuse the existing Foundation page component and React Router setup; add a redirect alias rather than creating a second page or backend flow.
