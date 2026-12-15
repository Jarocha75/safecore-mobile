# Podklady pre Google Play a App Store

Jazyk: slovenčina. Texty sú hotové na skopírovanie do Play Console a App Store Connect.
Limity: Play názov 30, krátky popis 80, plný popis 4000 · App Store názov 30, podtitul 30, promo text 170, kľúčové slová 100 (oddelené čiarkou, bez medzier), popis 4000.

## Základ

| | |
|---|---|
| Názov | SafeCore |
| Bundle ID / balík | `sk.safecore.mobile` |
| Kategória | Vzdelávanie (Education) |
| Cena | Zadarmo (prístup len pre zákazníkov kurzov z safecore.sk) |
| Zásady ochrany osobných údajov | https://safecore.sk/ochrana-osobnych-udajov |
| Zmazanie účtu (Play požaduje URL) | https://safecore.sk/zmazanie-uctu |
| Podpora / kontakt | info@safecore.sk · +421 949 433 262 · https://safecore.sk |
| Vývojár / firma | SafeCore, s.r.o. |

## Google Play

**Krátky popis (max 80):**
Príprava na zbrojný preukaz a SBS: testy, zákony, pripomienka platnosti.

**Plný popis (max 4000):**
```
SafeCore je sprievodná aplikácia pre študentov kurzov SafeCore, ktorí sa pripravujú na zbrojný preukaz a na odbornú spôsobilosť pre súkromnú bezpečnostnú službu (SBS).

Prístup majú zákazníci so zakúpeným kurzom SafeCore. Prihlásite sa rovnakým e-mailom a heslom ako na webe safecore.sk. Aplikácia neumožňuje registráciu ani nákup.

ČO V APLIKÁCII NÁJDETE

• Testy na precvičovanie – otázky ku kurzom typu Z, S a P s kontrolou odpovedí a výsledkom na konci.
• Cvičný test pre typ S a P – s časovým limitom a bodovaním.
• Pokračuj v štúdiu – appka si pamätá rozpracovaný test, takže pokračujete tam, kde ste skončili.
• Offline režim – stiahnite si testy a pripravujte sa aj bez pripojenia.
• Zákony a legislatíva – vybrané predpisy v PDF priamo v aplikácii, s možnosťou stiahnuť ich na offline čítanie a vytlačiť.
• Dokumenty a tlačivá – tlačivá k zbrojnému preukazu a k SBS na stiahnutie a tlač.
• Rady a tipy – ako podať žiadosť o zbrojný preukaz a ako prebieha skúška.
• Platnosť preukazu – uložte si dátum platnosti zbrojného preukazu alebo preukazu SBS. Ak si zapnete upozornenie, pošleme vám SMS 3 mesiace a 7 dní pred koncom platnosti, pri povolených oznámeniach aj notifikáciu.
• Pripomienky štúdia – nastavte si dni a čas, kedy vám má appka pripomenúť precvičovanie.

OCHRANA ÚDAJOV

Meno a číslo z preukazu zostávajú len vo vašom telefóne v zabezpečenom úložisku. Dátum platnosti a telefónne číslo sa posielajú na server iba vtedy, ak si zapnete SMS upozornenie. Účet môžete zmazať priamo v aplikácii (Profil → Zmazať účet).

DÔLEŽITÉ UPOZORNENIE

SafeCore, s.r.o. je súkromná spoločnosť. Aplikácia nie je oficiálnou aplikáciou štátneho orgánu, žiadny štátny orgán nezastupuje a nie je s ním prepojená. Má vzdelávací účel a nenahrádza úradné ani právne informácie.

Oficiálne zdroje:
• Právne predpisy – Slov-Lex: https://www.slov-lex.sk
• Ministerstvo vnútra SR (zbrojné preukazy, súkromná bezpečnosť, tlačivá): https://www.minv.sk
```

**Údaje na Data safety (Play Console → Zásady aplikácie → Bezpečnosť údajov):**

Zodpovedá odpovediam zadaným v Play Console 29. 11. 2026. Nič sa neoznačuje ako „zdieľané“: Twilio (SMS) a Expo (push) spracúvajú údaje v mene SafeCore ako poskytovatelia služieb.

| Typ údajov | Zhromažďuje sa | Zdieľa sa | Účel | Povinné |
|---|---|---|---|---|
| Meno (uvedené z opatrnosti, appka ho sama neodosiela) | Áno | Nie | Funkcie aplikácie, správa účtu | Áno |
| E-mailová adresa | Áno | Nie | Funkcie aplikácie, správa účtu | Áno |
| Identifikátory používateľa | Áno | Nie | Funkcie aplikácie, správa účtu | Áno |
| Telefónne číslo (SMS upozornenie) | Áno | Nie | Funkcie aplikácie | Nie |
| Ďalšie osobné informácie (typ a platnosť preukazu pri SMS) | Áno | Nie | Funkcie aplikácie | Nie |
| Aktivita v aplikácii – iné akcie (výsledky testov) | Áno | Nie | Funkcie aplikácie | Áno |
| Zariadenie alebo iné identifikátory (push) | Áno | Nie | Funkcie aplikácie | Áno |

- Údaje sa nespracúvajú iba dočasne a pri prenose sú šifrované (HTTPS).
- Účet sa v appke vytvoriť nedá; vzniká mimo nej (odber služby, zamestnávateľ).
- O zmazanie údajov sa dá požiadať (v appke aj cez https://safecore.sk/zmazanie-uctu).
- Appka neobsahuje reklamu, analytiku ani nástroj na hlásenie chýb; reklamný identifikátor nepoužíva.
- Cieľová skupina: 18+.

## App Store (iOS)

**Podtitul (max 30):**
Zbrojný preukaz a SBS

**Promo text (max 170):**
Testy, cvičná skúška, zákony a tlačivá na zbrojný preukaz a SBS. Pripomíname vám platnosť preukazu, aby ste obnovu nezmeškali.

**Kľúčové slová (max 100):**
```
zbrojný preukaz,SBS,skúška,testy,legislatíva,bezpečnostná služba,zbraň,príprava,kurz,tlačivá
```

**Popis:** rovnaký ako plný popis pre Google Play.

**Poznámky pre review a prístupové pokyny (App Store aj Google Play):** anglické texty sú v [listing.en.md](listing.en.md#review-access). Prihlasovacie údaje demo účtov sa zadávajú len priamo v konzolách obchodov, nie do repozitára.

**Zásady súkromia (App Privacy – „nutrition label“):**
- Údaje spojené s používateľom: Kontaktné údaje (e-mail, meno, telefón – len pri SMS upozornení), Identifikátory (push token zariadenia), Používateľský obsah/postup (výsledky testov).
- Účel: Funkcie aplikácie. Nie na sledovanie (tracking: Nie), nie na reklamu.
- Šifrovanie: iba štandardné HTTPS → `ITSAppUsesNonExemptEncryption = false` (už nastavené).

**Vekové hodnotenie (dotazník):** obsah sa týka legálneho vlastníctva zbraní (vzdelávanie, bez zobrazenia násilia). Pri otázke na zbrane/násilie odpovedať podľa dotazníka (väčšinou „žiadne“ alebo „zriedkavé/mierne – iba textový/vzdelávací odkaz“). Výsledok skontrolovať, výsledok zo 7. 12. 2026: 16+ (zbrane „Frequent“, alkohol a drogy „Infrequent“).

## Screenshoty a grafika

Odporúčané zábery (tmavý režim, s demo účtom):
1. Domov (sekcie, „Pokračuj v štúdiu“)
2. Zoznam kurzov / testov
3. Otázka v teste s označenou správnou odpoveďou
4. Cvičná skúška (hero karta, časovač)
5. Zákony a legislatíva (PDF čítačka)
6. Platnosť preukazu (detail so stavom)
7. Rady a tipy

Rozmery: iPhone 6,9″ (1320×2868) a 6,5″ (1284×2778) pre App Store; Play: min. 2 snímky telefónu, 16:9 alebo 9:16, 320–3840 px. Feature graphic Play: 1024×500.

Hotové súbory:
- Play ikona 512×512 a feature graphic: `store/graphics/play/`
- Play screenshoty (1434×2868, iOS zábery doplnené po stranách na pomer 2:1): `store/screenshots/play/`. Sú z iOS simulátora; po otestovaní Androidu zvážiť nafotenie z Androidu.
- App Store screenshoty (1320×2868): `store/screenshots/ios/`
- Zmenšené kópie 1206×2622 (JPG), nahraté do App Store Connect: `store/screenshots/ios-6.3/`

## Čo ešte chýba pred odoslaním

Stav k 15. 12. 2026.

- [x] Demo účty pre reviewerov (hlavný a záložný) vytvorené.
- [x] Demo účty overené v simulátore: oba vidia kurzy Z, S a P; test, cvičný test a offline stiahnutie fungujú (mazanie účtu na nich neskúšať).
- [x] PDF predpisov na webe sú aktuálne (30. 11. 2026): Ústava SR (od 1. 11. 2025), zákon 190/2003 (od 1. 11. 2026) a 473/2005 (od 12. 6. 2026) vymenené a nasadené; vyhlášky 634/2005 (od 1. 1. 2024) a 555/2003 (od 1. 1. 2004) overené na Slov-Lexe.
- [x] Vplyv zmien zákonov: rady v appke upravovať netreba; v otázkach S a P sa starý pojem „odpis … registra“ v databáze nenachádza.
- [ ] Lektor: posúdiť, či do otázok alebo výkladu kurzu Z doplniť novú výnimku o zníženej sluchovej ostrosti pri skupinách E a F (190/2003, § 17 a § 22).
- [x] Formulár preukazu: údaje sa dajú uložiť len v telefóne; telefón a súhlas sa vyžadujú len pri zapnutí SMS (overené v simulátore). Upravený text súhlasu zahrnúť do právnej kontroly.
- [x] Prihlasovacie údaje zadané v Play Console.
- [x] Prihlasovacie údaje zadané v App Store Connect.
- [x] Apple Developer účet overený.
- [x] Play Console účet organizácie vytvorený, poplatok zaplatený, status obchodníka deklarovaný.
- [x] Play Console: overenia účtu vybavené (totožnosť a ostatné úlohy na domovskej stránke).
- [x] Play Console: appka SafeCore vytvorená, kategória (Vzdelávanie) a kontakty vyplnené.
- [x] Play Console → Obsah aplikácie: všetkých 11 deklarácií vyplnených (hodnotenie obsahu PEGI 3).
- [x] Screenshoty pre iOS: zábery 1–7 (1320×2868) v `store/screenshots/ios/`.
- [x] Google Play: screenshoty (max 2:1), ikona 512×512 a feature graphic 1024×500 pripravené.
- [x] Google Play: záznam v obchode vložený, odoslaný na kontrolu 12. 12. 2026 a publikovaný (Aktivita podaní: Publikované).
- [x] Play screenshoty telefónu nahradené zábermi z Androidu (`store/screenshots/play-android/`, 780×1560).
- [ ] Overiť, že v Play Console nezostali tabletové iPhone zábery (`store/screenshots/play-tablet/`); voliteľne doplniť tabletové zábery z Androidu.
- [x] App Store Connect: názov appky „SafeCore“, `ascAppId` v `eas.json`.
- [x] iOS: produkčný build 1.0.0 (2) nahratý a overený cez TestFlight.
- [x] App Store Connect: údaje vyplnené (vek 16+, App Privacy, zadarmo, bez pevninskej Číny, DSA, DAC7).
- [x] iOS 1.0 odoslaná na review 7. 12. 2026 (vydanie manuálne).
- [x] iOS: schválené Apple a vydané 12. 12. 2026.
- [x] Android: build 1.0.0 (3) (blokované povolenia) otestovaný (PDF, notifikácie, offline) a publikovaný v Google Play.
- [ ] Overiť zobrazenie appky vo verejnom Play obchode a prihlásenie reálnym účtom z obchodu (iOS aj Android).
- [ ] Otestovať zrušenie pripomienky nedokončeného testu po jeho dokončení a automatickú pripomienku platnosti zo servera.
- [ ] Právnik/zodpovedná osoba prejde text na webe (ochrana osobných údajov, Twilio DPF; či text a súhlas so SMS pokrývajú aj push).
- [x] Popis pre Google Play doplnený o upozornenie, že appka nezastupuje štátny orgán, a odkazy na Slov-Lex a MV SR.
- [ ] Overiť pôvod tlačív a rád (či zodpovedajú uvedeným oficiálnym zdrojom).
- [x] Skontrolovať, že popis nepridáva odkaz na nákup (pravidlá obchodov).
