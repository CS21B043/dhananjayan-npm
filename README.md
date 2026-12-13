# dhananjayan

Dhananjayan Sudhakar, in your terminal.

```console
$ npx dhananjayan

  Dhananjayan Sudhakar
  Senior SDE @ Zscaler
  Software engineer at Zscaler working on browser, endpoint and
  AI security: the Zero Trust Browser and Endpoint AI Security.

  2026–now  Zscaler · Senior SDE
  2025–2026 SquareX · Software Engineer
  2024      CEWiT · C++ Developer Intern
  2021–2025 IIT Tirupati · B.Tech

  web   dhananjayan.com
  mail  dev@dhananjayan.com
  in    linkedin.com/in/dhananjayan-sudhakar
  gh    github.com/CS21B043
```

More:

```console
npx dhananjayan work                      # the full story: roles, dates, highlights
npx dhananjayan projects                  # things I've built
npx dhananjayan writing                   # notes and essays
npx dhananjayan read ai-zero-to-hero-day-1
npx dhananjayan work --json               # any command, as JSON
```

Or in code (ESM, TypeScript types included, no dependencies):

```js
import { profile, experience, projects, writing } from 'dhananjayan';

experience.current(); // { organization: 'Zscaler', role: 'Senior SDE', ... }
projects.featured();
writing.read('ai-zero-to-hero-day-1').body;
```

The same content powers [dhananjayan.com](https://dhananjayan.com) and the
[`dhananjayan` Python package](https://pypi.org/project/dhananjayan/) (`pip install dhananjayan`).
