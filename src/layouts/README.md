# Layout ownership

The public layout is composed in `src/app/App.tsx` with `SiteNav` and `Footer`. The member portal and master admin console own their workspace shells inside their respective feature routes because their navigation, authentication simulation and responsive behavior are intentionally distinct from the public site.
