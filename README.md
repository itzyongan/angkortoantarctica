# From Angkor to Antarctica

[![Campaign website](https://img.shields.io/badge/Campaign-angkortoantarctica.live-0b1f33?style=flat-square)](https://angkortoantarctica.live/)
[![Languages](https://img.shields.io/badge/Languages-English%20%7C%20Khmer-f2a900?style=flat-square)](#about-the-website)

We’re a group of young Cambodians planning Cambodia’s first Gen Z expedition to the geographic South Pole. Our goal is to ski the final **111 km** across Antarctica and bring what we learn back to students at **20 schools and universities** in Cambodia.

[Explore the mission](https://angkortoantarctica.live/#mission) · [Back the expedition](https://angkortoantarctica.live/#back) · [Follow the team on TikTok](https://www.tiktok.com/@angkortoantarctica)

## The expedition

The final degree of latitude between 89° south and the South Pole covers roughly 111 km. We plan to travel that distance on skis, documenting the journey so students in Cambodia can follow the team’s preparation, see Antarctica through Cambodian eyes and explore how a changing climate connects distant parts of the world.

## The fundraising campaign

Our first goal is **US$125,000 in seed funding**. Specialist packages for the final degree alone can cost US$81,000 to US$90,000 or more per person, before international flights, equipment, insurance and preparation. A five-person expedition could cost more than US$400,000.

The [campaign budget](https://angkortoantarctica.live/#budget) outlines one possible way to raise the initial funds. These figures are targets. They do not represent confirmed pledges.

| Funding source | Proposed contribution |
| --- | ---: |
| Corporate sponsors | US$40,000 |
| Public fundraising in Cambodia | US$25,000 |
| International donors | US$25,000 |
| Universities and foundations | US$20,000 |
| Media partners | US$15,000 |
| **Seed funding goal** | **US$125,000** |

### Our 90-day plan

| Days | Planned activities |
| --- | --- |
| 1–20 | Release a short film introducing the team and the challenge. |
| 21–40 | Host a fundraising event in Phnom Penh with universities, businesses and media partners. |
| 41–65 | Open international crowdfunding and reach out to the Cambodian diaspora, alumni and youth and climate organisations. |
| 66–90 | Share training footage, progress reports and educational videos, then hold a closing event. |

## Bringing the journey home

After the expedition, we plan to visit 20 Cambodian schools and universities. Students will hear directly from the team about preparing for the journey, working together on the ice and studying climate change through Antarctica.

Our [education and outreach plans](https://angkortoantarctica.live/#legacy) also include a short documentary, a climate education series for social media, a youth leadership programme and a photography exhibition in Phnom Penh.

## Get involved

- **Individuals** can [support the expedition on WhyDonate](https://whydonate.com/fundraising/angkortoantarctica) or share the campaign. Supporter rewards are digital.
- **Schools and universities** can contact us about student presentations and educational partnerships.
- **Businesses and media partners** can explore [sponsorship opportunities](https://angkortoantarctica.live/#legacy) for the expedition, film, exhibition and school programme.

For partnerships, sponsorships and media enquiries, email [angkortoantarctica@outlook.com](mailto:angkortoantarctica@outlook.com).

## About the website

This repository contains the [English and Khmer campaign website](https://angkortoantarctica.live/). English and Khmer text stays together in the HTML so editors can review both versions side by side.

```text
├── assets/
│   ├── css/style.css     # Layout, typography and responsive styles
│   └── js/
│       ├── app.js        # Language switching, navigation and support controls
│       ├── scene.js      # Scroll animation for the Antarctic landscape
│       └── visitors.js   # Visitor counter
├── logos/                # Favicons and social preview image
├── index.html            # Campaign content, illustrations and metadata
├── robots.txt
└── sitemap.xml
```

Keep the site verification file at the repository root.

### Run locally

With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/itzyongan/angkortoantarctica.git
cd angkortoantarctica
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). The site requires no build step.

### Contributing

For website changes, open a pull request with a short description of what changed. Check the English and Khmer versions on desktop and mobile, especially when editing campaign figures, dates or support links.
