# Arabic translation rules: ASL Gulf website

**Audience:** consultants, contractors, developers, facility managers and end-users in the UAE (industrial, commercial, residential, hospitality), plus homeowners (villas and apartments).

**Language and tone:** Modern Standard Arabic, professional, clear and concise. Marketing-site tone, not legal tone.

## Hard rules
1. **Translate faithfully.** Never add facts, claims, numbers, guarantees, certifications, approvals, 24/7, prices or anything not in the English. Never drop information.
2. **Keep in English, exactly as written.** Never translate, never transliterate into Arabic letters, never write twice:
   - **Names:** "ASL Gulf" / "ASL GULF", "ForgeWeb", people's names as written in the KB.
   - **Partner brands:** ASL, Ateis, Eaton, AWEX, CEAG, Cooper Safety, Ambient, ABB, Schneider Electric, Interra, Comelit, Legrand, Fermax, Bosch, Axis, Hikvision, Pelco, Samsung, Honeywell, Sentrol, FAAC, CAME, Norden, Opterna, Belden, TOA, Audemo, Triax, Televes, WISI, Alcad, Zenitel; LinkedIn, Instagram.
   - **Products and platforms:** VIPEDIA, INTEGRA, iVENCS, VIPA, V2000, MPS, EMS and every model code (VIPEDIA-12, D500, LSZDC…).
   - **Standards:** EN 54-16, EN 54-4, BS 5839, BS EN 60598-2-22, ISO 9001, ISO 14001, CE, UKCA, RoHS, REACH.
   - **Acronyms used as-is:** ELV, CCTV, PA/VA, PAVA, BGM, KNX, DALI, UPS, GRMS, AV, IP, LPG, HVAC, EIO, SMATV, IPTV, TV, DSP.
     - Write the English term **once**, with **no "Arabic (English)" doubles**, unless the English has the parenthesis itself (e.g. "Extra Low Voltage (ELV)" → "الجهد المنخفض جدًا (ELV)").
     - When the English spells the idea out ("Extra Low Voltage", "Public Address"), translate it normally.
   - **Codes and units:** item numbers, W, kHz, mm, channel counts.
   - **Contact details:** emails, URLs and phone numbers.
   - **Forbidden transliterations:** إيه إس إل، جلف، واتساب، لينكد إن، إنستغرام، فورج ويب، إيتون، بوش، هانيويل، شنايدر، ليجراند، هيكفيجن، سامسونج (enforced by `i18n/check.mjs`).
3. **Always translate into Arabic:** headings, body text, buttons, labels, form fields and options, placeholders and validation messages; FAQ, footer, chat UI and built-in chat answers; alt, aria-label and title text; generic words (fire alarm, detectors, cabling, head office); city, area and building names with an established Arabic name: أبوظبي، الإمارات، الحصن، المركزية الغربية، برج بينونة 2.
4. **Digits:** Western digits (0-9), as used in the UAE: "منذ 2015"، "31 علامة تجارية".
5. **Markup:** keep any HTML tags in a string exactly (`<b>…</b>`, `<br>`), plus `\n` line breaks and `•` bullets. Translate the text inside `<b>`.
6. **Sentence fragments:** a heading split by an inline element gives two entries. Open the page source so the Arabic reads naturally in the same order; keep each fragment a separate entry and keep end punctuation. Use the Arabic comma "،" inside sentences.
7. **Short UI labels stay short:** buttons, chips, nav and tabs ("Request a quote" → "اطلب عرض سعر").
8. **Chat chips:** a chip's Arabic label must contain the Arabic keywords of the chat intent it opens (the `KB` regexes in `index.html`).
9. **Brand-only strings:** a string that is only a brand or model name stays unchanged.
10. **Dashes:** keep "—" dashes and "·" separators where they help.

## Glossary (use these exact terms)
| English | Arabic |
|---|---|
| fire protection & life safety | الحماية من الحريق وأنظمة السلامة |
| life safety | أنظمة السلامة |
| fire detection | كشف الحريق |
| fire alarm | إنذار الحريق |
| detectors | الكواشف |
| emergency & exit lighting | إنارة الطوارئ ولوحات المخارج |
| central battery system | نظام البطاريات المركزي |
| public address & voice evacuation | النداء العام والإخلاء الصوتي |
| voice alarm | الإنذار الصوتي |
| security systems | الأنظمة الأمنية |
| access control | التحكم في الدخول |
| intruder alarm / perimeter security | إنذار التسلل / حماية المحيط |
| Extra Low Voltage (ELV) | أنظمة الجهد المنخفض جدًا (ELV) |
| structured cabling | الكابلات المهيكلة |
| optical fibre | الألياف الضوئية |
| data centre | مركز البيانات |
| lighting control | التحكم في الإنارة |
| home automation | أتمتة المنازل |
| audiovisual (AV) systems | الأنظمة السمعية والبصرية |
| video conferencing | مؤتمرات الفيديو |
| home theatre | المسرح المنزلي |
| master clock | الساعة الرئيسية |
| guest room management | إدارة غرف الضيوف |
| partner brands | العلامات التجارية الشريكة |
| solutions | الحلول |
| industries | القطاعات |
| contractors and end-users | المقاولون والمستخدمون النهائيون |
| consultancy | الاستشارات |
| trading and distribution | التجارة والتوزيع |
| quote / quotation | عرض سعر |
| Request a quote | اطلب عرض سعر |
| Talk to a human | تحدث مع موظف |
| Call | اتصل |
| Email | البريد الإلكتروني |
| head office | المكتب الرئيسي |
| since 2015 | منذ 2015 |
| assistant (the chatbot) | المساعد |
| Life Safety & Security Systems | أنظمة السلامة والأمن |

## Output format
Write a JSON object `{ "<English exactly as given>": "<Arabic>" }` with every `en` value from the todo file as a key, character for character, no key left out. Save it as UTF-8, check that it parses with `node -e "JSON.parse(require('fs').readFileSync(FILE,'utf8'))"`, and confirm the key count matches the todo file.
