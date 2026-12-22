<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Miyar">
  </picture>
</p>
<!-- /logo -->

# Miyar | معيار

Security architecture checklists for one application or one vendor at a time. You go through the controls of the Cyber and Operational Resilience Framework (CORF) of the Central Bank of Kuwait that apply to it, note the evidence for each, and end with a cover page that shows the coverage, the approvals to ask the bank for and a place to sign. It works in Arabic and English, in the browser or on paper.

قوائم تحقق للمعمارية الأمنية، كل قائمة لتطبيق واحد أو مورد واحد، يمر فيها المهندس على ما ينطبق من ضوابط إطار المرونة السيبرانية والتشغيلية لبنك الكويت المركزي، ويسجل دليل كل ضابط، ثم تخرج له صفحة غلاف فيها التغطية والموافقات المطلوبة ومكان للاعتماد.

Open it at **https://miyar.3li.info**

![The cover page in Arabic for a cloud application, with the coverage and the approvals it needs](media/cover-ar.png)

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
- The body of that document holds 199 areas and 875 controls while its summary tables say 200 and 876. The checklists follow the body.
- The coverage figure is only as good as the evidence behind it. It is not an audit and not an opinion of the regulator.

## Sources

The numbers, titles and pages come from the CORF, version 1.0 of 3 December 2025. The structure and the Arabic titles are shared with [Sadu](https://github.com/SiteQ8/Sadu), the register for the whole framework, and [Miftah](https://github.com/SiteQ8/miftah) produces the cryptographic inventory that the first extension check asks for. More in [NOTICE.md](NOTICE.md).

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Miyar is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). A review sometimes raises a question the checklists missed. It is added to them, and becomes an example or an exercise in the architecture chapter. It adds:

- The difference between evidence of design and evidence that it works, with room for both beside every control (chapter 5, Principles of Security Engineering and Risk)
- A full security review of one application, from the cover page to the sign-off (chapter 11, Security Architecture in Practice)
- What to ask a vendor before the contract, during it and when it ends (chapter 11, Security Architecture in Practice)
- Eight checks for the move to post quantum cryptography, from the inventory to the signatures that must last for years (chapter 13, Post Quantum Migration)

The [About page](https://miyar.3li.info/about/en/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

معيار قوائم تحقق بالعربية والإنجليزية، يقيم بها مهندس المعمارية الأمنية تطبيقا واحدا أو موردا واحدا وفق ضوابط بنك الكويت المركزي، ثم يخرج بصفحة غلاف تعرض على من يعتمدها.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

قد تكشف مراجعة تطبيق سؤالا غاب عن القوائم، فيضاف إليها ويصير مثالا أو تمرينا في فصل المعمارية الأمنية.

- الفرق بين دليل التصميم ودليل الفاعلية، ولكل منهما مكانه بجانب كل ضابط (الفصل 3، إدارة المخاطر)
- أسئلة المورد قبل التعاقد وأثناءه وعند نهايته (الفصل 3، إدارة المخاطر)
- ثمانية بنود للانتقال إلى التشفير المقاوم للحوسبة الكمية، أولها جرد التشفير القائم وآخرها التوقيعات التي تبقى سنوات (الفصل 5، التشفير)
- مراجعة أمنية كاملة لتطبيق واحد، من صفحة الغلاف إلى الاعتماد (الفصل 13، المعمارية الأمنية)

في [صفحة عن الأداة](https://miyar.3li.info/about/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT. See [LICENSE](LICENSE).
