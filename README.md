# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> Miyar | معيار

<!-- film -->
![Ten seconds of Miyar: an invented customer portal gains payments and AI, the questions grow, and the cover page comes out with its coverage and approvals](docs/about/flow-en.gif)

The security questions to put to an application or a vendor before a bank approves it.

**[Open it](https://miyar.3li.info/)** | [How it works](https://miyar.3li.info/about/en/) | [بالعربية](#بالعربية)
<!-- /film -->

Security architecture checklists for one application or one vendor at a time. You go through the controls of the Cyber and Operational Resilience Framework (CORF) of the Central Bank of Kuwait that apply to it, note the evidence for each, and end with a cover page that shows the coverage, the approvals to ask the bank for and a place to sign. It works in Arabic and English, in the browser or on paper.

## Three checklists

All 875 controls of the three CORF baselines (cyber resilience, operational resilience, third-party risk) are in at least one of them, and most are in more than one.

| Checklist | Controls | What it is for |
| --- | --- | --- |
| On-premises application | 653 | An application hosted by the entity itself |
| Cloud application | 674 | The same controls, plus cloud security and the oversight of the provider |
| Vendor or third party | 533 | The third-party risk baseline, plus the supplier controls of the cyber baseline |

- **Level.** Each control says where its evidence comes from: the application, the hosting environment, or a programme of the whole entity. Entity controls show as inherited and stay out of the score unless you count them in.
- **Profiles.** 18 switches in each checklist, such as payments, personal data, AI or a vendor with subcontractors. A control tied to a profile appears only when that profile is on.
- **Status.** Compliant, non-compliant, not applicable with a written justification, or an exception requested. There is no partial credit, as in the assessment toolkit of the framework.
- **Approvals.** Ten points where the framework asks for an approval of the central bank or a formal request. They show on the cover page when your answers call for them.
- **Architecture extensions.** 17 checks this project adds on post quantum readiness, design documents and AI applications. They are not controls of the central bank and have a score of their own.

![The controls in English, each with its page in the official document and its status](media/controls-en.png)

## How to use it

1. Choose the checklist and fill in the cover page.
2. Switch on the profiles that fit.
3. Go through the controls, set the status of each and note the design evidence and the effectiveness evidence.
4. Read the score and the approvals, then save the assessment to a file, export it to CSV or Markdown, or print the cover page.

What you write stays in your browser. To work on paper or in a repository, use the same checklists as Markdown files:

| | Arabic | English |
| --- | --- | --- |
| On-premises application | [onprem.ar.md](checklists/kw/onprem.ar.md) | [onprem.en.md](checklists/kw/onprem.en.md) |
| Cloud application | [cloud.ar.md](checklists/kw/cloud.ar.md) | [cloud.en.md](checklists/kw/cloud.en.md) |
| Vendor or third party | [vendor.ar.md](checklists/kw/vendor.ar.md) | [vendor.en.md](checklists/kw/vendor.en.md) |

## Work on it

Node 22 or newer, and no packages to install.

```sh
npm run serve      # http://localhost:8899
npm run build      # after a change in data/, rebuilds the page data and the Markdown files
npm test
npm run preflight  # add --links to visit every external link as well
```

| File in `data/kw/` | What it holds |
| --- | --- |
| `structure.json` | The baselines, domains, areas and controls, with the page of each |
| `text.json` | The Arabic titles and the area summaries in both languages |
| `rules.json` | The checklists, level and profiles of each control |
| `checks.json` | The check written for each control, in both languages |
| `gates.json` | The approvals and what calls for them |
| `extensions.json` | The 17 added checks |

## Limits

- Kuwait is the only jurisdiction for now. The others in the menu are there for later and cannot be assessed.
- The checks are a working aid. The text that counts is the one the Central Bank of Kuwait published, and the number beside each control opens its page there.
- The body of that document holds 199 areas and 875 controls while the figures in its summary tables add up to 200 and 876. The checklists follow the body.
- The coverage figure is only as good as the evidence behind it. It is not an audit and not an opinion of the regulator.

## Sources

The numbers, titles and pages come from the CORF, version 1.0 of 3 December 2025. The structure and the Arabic titles are shared with [Sadu](https://github.com/SiteQ8/Sadu), the register for the whole framework, and [Miftah](https://github.com/SiteQ8/miftah) produces the cryptographic inventory that the first extension check asks for. More in [NOTICE.md](NOTICE.md).

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The review of one application, from the cover page to the sign-off, is in the chapter on security architecture of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), and eight checks for the move to post quantum cryptography are in a chapter of their own. When a review raises a question the checklists missed, it is added to them and becomes an exercise in the book.

Miyar is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من معيار: بوابة عملاء مختلقة تضاف إليها المدفوعات والذكاء الاصطناعي فتزيد الأسئلة، ثم تخرج صفحة الغلاف وفيها نسبة الالتزام والموافقات](docs/about/flow.gif)

الأسئلة الأمنية التي تسألها عن أي تطبيق أو مورد قبل أن يعتمده البنك.

**[افتحها](https://miyar.3li.info/)** | [شرحها](https://miyar.3li.info/about/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

تدخل مراجعة تطبيق واحد من صفحة الغلاف إلى الاعتماد في فصل المعمارية الأمنية من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/)، ومعها ثمانية بنود للانتقال إلى التشفير المقاوم للحوسبة الكمية في فصل التشفير، وكل سؤال تكشفه مراجعة ولم يكن في القوائم يزاد عليها ويصير تمرينا في الكتاب.

معيار من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

MIT. See [LICENSE](LICENSE).
