const words={
 profile2:['Zweitwunsch','الرغبة الثانية','Другий вибір'],profile3:['Drittwunsch','الرغبة الثالثة','Третій вибір'],
 rankRule:['Wähle drei unterschiedliche Schwerpunkte. Dein Erstwunsch steht an erster Stelle.','اختر ثلاثة مسارات مختلفة ورتّبها حسب رغبتك، بدءاً بالرغبة الأولى.','Обери три різні профілі й розташуй їх за пріоритетом, починаючи з першого вибору.'],
 profileRuleRank:['Der Vorschlag vergibt möglichst viele Plätze innerhalb der drei Wünsche. Danach zählen möglichst viele Erstwünsche, dann Zweitwünsche. Reicht kein Wunschplatz, bleibt die Anmeldung offen.','يوزّع الاقتراح أكبر عدد ممكن ضمن الرغبات الثلاث، ثم يحقّق أكبر عدد من الرغبات الأولى تليها الثانية. يبقى الطلب مفتوحًا إذا لم يتوفر مكان في أي مسار مرغوب.','Пропозиція розподіляє якомога більше учнів за трьома побажаннями. Потім надає перевагу першому, далі другому вибору. Якщо місця немає за жодним із них, анкету залишають відкритою.'],
 
 application:['Ich habe mich erfolglos um einen Ausbildungsplatz beworben.','تقدّمتُ بطلب للحصول على مكان للتدريب المهني، لكنني لم أحصل على مكان.','Я подавав/подавала заявку на місце професійного навчання, але не отримав/отримала його.'],
 yes:['Angekreuzt','تم تحديده','Позначено'],no:['Nicht angekreuzt','غير محدد','Не позначено'],
 fhr:['Fachhochschulreife (späteres Ziel)','أهلية الالتحاق بجامعة العلوم التطبيقية (هدف لاحق)','Право вступу до університету прикладних наук (подальша мета)'],abi:['Allgemeine Hochschulreife / Abitur (späteres Ziel)','شهادة الأبيتور (هدف لاحق)','Загальне право вступу до університету / Abitur (подальша мета)'],
 
 schoolName:['Vogelsbergschule Lauterbach','مدرسة فوغلسبرغ في لاوترباخ','Школа Фогельсберг у Лаутербаху'],
 demo:['Testversion','نسخة تجريبية','Демоверсія'], form:['Anmeldung','التسجيل','Анкета'],management:['Abteilungsleitung','إدارة القسم','Керівництво відділення'],language:['Sprache','اللغة','Мова'],
 eyebrow:['BÜA · Berufsfachschule zum Übergang in Ausbildung','BÜA · المدرسة المهنية للانتقال إلى التدريب المهني','BÜA · професійна школа для переходу до професійного навчання'],
 title1:['Deine','اختر','Обери'],title2:['Profilgruppe.','مسارك المهني.','свій профіль.'],
 intro:['Welchen Schwerpunkt möchtest du an der VBS ausprobieren? Trag deinen Wunsch und ein paar Angaben zu dir ein.','أي مسار تودّ تجربته في المدرسة؟ اختر المسار الذي تفضّله وأدخل بعض المعلومات عنك.','Який напрям ти хочеш спробувати у VBS? Обери бажаний профіль і розкажи трохи про себе.'],
 person:['Über dich','معلومات عنك','Про тебе'],education:['Dein Schulweg','مسارك الدراسي','Твоя освіта'],choice:['Dein Profilwunsch','المسار الذي تفضّله','Твій бажаний профіль'],
 personDesc:['Wie heißt du und woher kommst du?','ما اسمك ومن أين أنت؟','Як тебе звати й звідки ти?'],
 educationDesc:['Welche Schule hast du besucht und welchen Abschluss möchtest du erreichen?','ما المدرسة التي كنت تدرس فيها وما الشهادة التي تسعى للحصول عليها؟','У якій школі ти навчався чи навчалася та яке свідоцтво хочеш отримати?'],
 choiceDesc:['Wähle den Bereich, den du in der BÜA kennenlernen möchtest.','اختر المجال الذي تودّ التعرّف عليه في BÜA.','Обери напрям, з яким хочеш познайомитися у BÜA.'],
 first:['Vorname','الاسم الأول','Ім’я'],last:['Nachname','اسم العائلة','Прізвище'],birthday:['Geburtsdatum','تاريخ الميلاد','Дата народження'],birthplace:['Geburtsort','مكان الميلاد','Місце народження'],town:['Wohnort','مكان السكن','Місце проживання'],nationality:['Staatsangehörigkeit','الجنسية','Громадянство'],religion:['Religionszugehörigkeit','الانتماء الديني','Віросповідання'],school:['Abgebende Schule','المدرسة السابقة','Попередня школа'],english:['Jahre mit Englischunterricht','عدد سنوات دراسة الإنجليزية','Кількість років вивчення англійської'],degree:['Erreichter Schulabschluss','الشهادة المدرسية التي حصلت عليها','Уже здобуте шкільне свідоцтво'],goal:['Angestrebter Schulabschluss','الشهادة المدرسية التي تسعى إليها','Шкільне свідоцтво, яке прагнеш здобути'],profile:['Erstwunsch','الرغبة الأولى','Перший вибір'],club:['Lieblingsfußballverein','نادي كرة القدم المفضّل','Улюблений футбольний клуб'],
 none:['Bisher ohne Schulabschluss','لا توجد شهادة مدرسية حتى الآن','Поки без шкільного свідоцтва'],hsa:['Hauptschulabschluss','شهادة التعليم الأساسي (Hauptschulabschluss)','Свідоцтво про базову шкільну освіту (Hauptschulabschluss)'],qhsa:['Qualifizierender Hauptschulabschluss','شهادة التعليم الأساسي المؤهِّلة (qualifizierender Hauptschulabschluss)','Кваліфіковане свідоцтво Hauptschulabschluss'],msa:['Mittlerer Abschluss (Realschulabschluss)','الشهادة المدرسية المتوسطة (Realschulabschluss)','Свідоцтво про середню освіту (Realschulabschluss)'],qmsa:['Qualifizierender Realschulabschluss','الشهادة المتوسطة المؤهِّلة (qualifizierender Realschulabschluss)','Кваліфіковане свідоцтво Realschulabschluss'],other:['Anderer Abschluss','شهادة أخرى','Інше свідоцтво'],undecided:['Noch offen','لم أقرّر بعد','Ще не визначено'],
 food:['Ernährung/Hauswirtschaft','التغذية والتدبير المنزلي','Харчування й домашнє господарство'],metal:['Metall','المعادن','Металообробка'],social:['Soziales','المجال الاجتماعي','Соціальна сфера'],wood:['Holz','الأخشاب','Деревообробка'],logistics:['Lager und Logistik','المستودعات والخدمات اللوجستية','Складська справа й логістика'],
 optional:['freiwillig','اختياري','необов’язково'],empty:['Bitte auswählen','اختر من القائمة','Обери зі списку'],chooseNo:['Keine Angabe','بدون إجابة','Можна не вказувати'],step:['Schritt','الخطوة','Крок'],of:['von','من','з'],next:['Weiter','التالي','Далі'],back:['Zurück','رجوع','Назад'],send:['Testanmeldung absenden','إرسال التسجيل التجريبي','Надіслати тестову анкету'],sendLive:['Anmeldung absenden','إرسال التسجيل','Надіслати анкету'],sending:['Wird gespeichert …','جارٍ الحفظ…','Зберігаємо…'],invalid:['Bitte prüfe dieses Feld.','يرجى التحقّق من هذا الحقل.','Перевір це поле.'],invalidTop:['Bitte prüfe die markierten Angaben.','يرجى مراجعة الحقول المحددة.','Перевір виділені поля.'],offline:['Die Verbindung ist unterbrochen. Deine Eingaben sind noch da. Bitte versuche es erneut.','انقطع الاتصال. ما زالت بياناتك هنا. يُرجى إعادة المحاولة.','З’єднання перервано. Введені дані збережено у формі. Спробуй ще раз.'],
 demoLocal:['Mit fiktiven Musterdaten testen. Deine Testanmeldung bleibt in diesem Browsertab.','جرّب النموذج ببيانات خيالية. سيبقى التسجيل التجريبي في علامة التبويب هذه.','Тестуй із вигаданими даними. Тестова анкета залишиться в цій вкладці.'],demoCloud:['Nur fiktive Daten eingeben. Testanmeldungen werden für die Abteilungsleitung zentral gesammelt.','استخدم بيانات خيالية فقط. تُحفظ التسجيلات التجريبية مركزيًا لإدارة القسم.','Вводь лише вигадані дані. Тестові анкети централізовано зберігаються для керівництва відділення.'],
 summary:['Deine Angaben','بياناتك','Твої дані'],overview:['Dein Weg zur Profilgruppe','خطوات اختيار المسار','Як обрати профіль'],yourprofile:['Dein Schwerpunkt','مسارك','Твій профіль'],grouping:['Die Abteilungsleitung plant die Gruppen nach Profilwunsch und freien Plätzen.','تُخطّط إدارة القسم للمجموعات حسب المسار المفضّل والأماكن المتاحة.','Керівництво формує групи з урахуванням побажань і вільних місць.'], success:['Dein Test ist angekommen.','تمّ استلام تسجيلك التجريبي.','Тестову анкету прийнято.'],successLive:['Deine Anmeldung ist angekommen.','تمّ استلام تسجيلك.','Твою анкету прийнято.'],successLocal:['Du kannst deine Testanmeldung in der Beispielverwaltung dieses Tabs ansehen.','يمكنك الاطّلاع على تسجيلك التجريبي في لوحة الإدارة التجريبية ضمن علامة التبويب هذه.','Свою тестову анкету можна переглянути в демопанелі цієї вкладки.'],successCloud:['Die Abteilungsleitung kann deine Angaben jetzt abrufen.','يمكن لإدارة القسم الآن الاطّلاع على بياناتك.','Тепер керівництво відділення може переглянути твої дані.'],restart:['Weiteres Beispiel testen','تجربة مثال آخر','Спробувати інший приклад'],restartLive:['Neue Anmeldung','تسجيل جديد','Нова анкета'],adminDemo:['Beispielverwaltung','لوحة إدارة تجريبية','Демопанель керівництва'],liveAdmin:['Geschützter Zugang','دخول محمي','Захищений вхід'],preview:['Gruppenplanung ausprobieren','تجربة تخطيط المجموعات','Спробувати розподіл на групи'],adminTitle:['Profilgruppen planen','تخطيط مجموعات المسارات','Планування профільних груп'],adminIntro:['Lege Gruppenzahl und Plätze pro Profil fest. Prüfe den Vorschlag und verschiebe einzelne Lernende bei Bedarf.','حدّد عدد المجموعات والأماكن لكل مسار. راجع الاقتراح وانقل المتعلّمين عند الحاجة.','Задай кількість груп і місць за профілем. Перевір пропозицію та за потреби перемісти окремих учнів.'],
 demoOnly:['Fiktive Beispiele in diesem Browsertab','أمثلة خيالية في علامة التبويب هذه','Вигадані приклади у цій вкладці'],records:['Anmeldungen','التسجيلات','Анкети'],assigned:['Eingeteilt','تم توزيعهم','Розподілено'],pending:['Offen','بانتظار التوزيع','Без групи'],capacities:['Gruppen und Kapazitäten','المجموعات وسعتها','Групи та кількість місць'],groups:['Gruppen','مجموعات','Кількість груп'],places:['Plätze je Gruppe','أماكن لكل مجموعة','Місць у групі'],generate:['Vorschlag erstellen','إنشاء اقتراح','Запропонувати розподіл'],save:['Einteilung speichern','حفظ التوزيع','Зберегти розподіл'],saved:['Einteilung gespeichert.','تم حفظ التوزيع.','Розподіл збережено.'],dirty:['Ungespeicherte Änderungen','تغييرات غير محفوظة','Незбережені зміни'],roster:['Klassenliste','قائمة المجموعات','Список груп'],details:['Angaben ansehen','عرض البيانات','Переглянути дані'],close:['Schließen','إغلاق','Закрити'],move:['Gruppe wechseln','تغيير المجموعة','Змінити групу'],full:['voll','مكتملة','заповнено'],search:['Name suchen','البحث بالاسم','Пошук за іменем'],noResults:['Keine passenden Anmeldungen.','لا توجد تسجيلات مطابقة.','Відповідних анкет немає.'],profileRule:['Der Vorschlag berücksichtigt Profilwunsch und Kapazität. Gleichartige Gruppen werden möglichst gleichmäßig gefüllt. Wer keinen passenden Platz hat, bleibt zur Prüfung offen.','يعتمد الاقتراح على المسار المفضّل والسعة. يوزَّع المتعلّمون بالتساوي قدر الإمكان بين مجموعات المسار نفسه. إذا لم يتوفر مكان مناسب يبقى الطلب للمراجعة.','Пропозиція враховує бажаний профіль і кількість місць. Групи одного профілю заповнюються якомога рівномірніше. Якщо місця немає, анкету залишають на розгляд.'],different:['Abweichender Profilwunsch','مسار مختلف عن الرغبة','Профіль відрізняється від бажаного'], regenerate:['Ein neuer Vorschlag ersetzt deine aktuelle Einteilung. Fortfahren?','سيحلّ اقتراح جديد محلّ التوزيع الحالي. هل تريد المتابعة؟','Нова пропозиція замінить поточний розподіл. Продовжити?'],groupError:['Mindestens eine Gruppe anlegen. Erlaubt sind 0–8 Gruppen und 1–40 Plätze je Gruppe.','أنشئ مجموعة واحدة على الأقل. يُسمح بـ 0–8 مجموعات لكل مسار و1–40 مكانًا لكل مجموعة.','Створи принаймні одну групу. Дозволено 0–8 груп за профілем і 1–40 місць у групі.'],savedDetails:['Gespeicherte Angaben','البيانات المحفوظة','Збережені дані'],key:['Zugangsschlüssel der Abteilungsleitung','مفتاح دخول إدارة القسم','Ключ доступу керівництва'],login:['Anmelden','تسجيل الدخول','Увійти'],logout:['Abmelden','تسجيل الخروج','Вийти'],locked:['Nur für die Abteilungsleitung. Der Zugangsschlüssel wird separat vergeben.','لإدارة القسم فقط. يُسلَّم مفتاح الدخول بشكل منفصل.','Тільки для керівництва відділення. Ключ доступу передають окремо.'],denied:['Zugang nicht möglich. Prüfe den Schlüssel und die Verbindung.','تعذّر الدخول. تحقّق من المفتاح والاتصال.','Вхід не вдався. Перевір ключ та з’єднання.'],localLocked:['Der zentrale Zugang ist in dieser lokalen Testversion noch nicht verbunden. Die Beispielverwaltung lässt sich direkt ausprobieren.','لوحة الإدارة المركزية غير متصلة بعد بهذه النسخة التجريبية المحلية. يمكنك تجربة لوحة الإدارة النموذجية مباشرةً.','Центральний доступ ще не підключено до цієї локальної демоверсії. Демопанель уже можна випробувати.'],conflict:['Die Anmeldungen oder der Plan wurden inzwischen geändert. Lade die Daten neu und prüfe deinen Vorschlag.','تغيّرت التسجيلات أو الخطة. أعد تحميل البيانات وراجع اقتراحك.','Анкети або план уже змінилися. Онови дані й перевір пропозицію.'],reload:['Daten neu laden','إعادة تحميل البيانات','Оновити дані'],skip:['Zum Inhalt','انتقل إلى المحتوى','Перейти до вмісту'],newRecord:['Weitere Anmeldung','تسجيل آخر','Ще одна анкета'],capacityChanged:['Erstelle einen neuen Vorschlag, um die geänderten Plätze zu übernehmen.','أنشئ اقتراحًا جديدًا لتطبيق تغييرات السعة.','Створи нову пропозицію, щоб застосувати зміну кількості місць.']
};
Object.assign(words, {
  "title1": [
    "Deine",
    "طلب",
    "Твоя"
  ],
  "title2": [
    "Anmeldung.",
    "الالتحاق.",
    "заява."
  ],
  "intro": [
    "Hier bereitest du deine Anmeldung für die BÜA vor. Halte deine Anschrift, deine Schuldaten und bei Bedarf die Angaben deiner Sorgeberechtigten bereit.",
    "هنا تُعِدّ طلب الالتحاق بمدرسة BÜA. جهّز عنوانك وبيانات مدرستك وبيانات أولياء أمرك عند الحاجة.",
    "Тут ти готуєш заяву на вступ до BÜA. Підготуй свою адресу, відомості про школу та, за потреби, дані законних представників."
  ],
  "overview": [
    "Deine Anmeldung in fünf Schritten",
    "طلبك في خمس خطوات",
    "Твоя заява за п’ять кроків"
  ],
  "form": [
    "Zur Anmeldung",
    "إلى الطلب",
    "До заяви"
  ],
  "first": [
    "Alle Vornamen",
    "جميع الأسماء الشخصية",
    "Усі імена"
  ],
  "person": [
    "Persönliche Daten",
    "البيانات الشخصية",
    "Особисті дані"
  ],
  "personDesc": [
    "Trage deine eigenen Daten so ein, wie sie in deinen Unterlagen stehen.",
    "أدخل بياناتك كما ترد في وثائقك.",
    "Вкажи свої дані так, як вони записані у твоїх документах."
  ],
  "birthName": [
    "Geburtsname, falls abweichend",
    "اسم العائلة عند الولادة إن كان مختلفًا",
    "Прізвище при народженні, якщо змінилося"
  ],
  "birthCountry": [
    "Geburtsland",
    "بلد الميلاد",
    "Країна народження"
  ],
  "gender": [
    "Geschlecht laut Personenstand",
    "الجنس وفق السجل المدني",
    "Стать за документами"
  ],
  "female": [
    "Weiblich",
    "أنثى",
    "Жіноча"
  ],
  "male": [
    "Männlich",
    "ذكر",
    "Чоловіча"
  ],
  "diverse": [
    "Divers",
    "متنوع",
    "Інша"
  ],
  "noEntry": [
    "Ohne Geschlechtseintrag",
    "دون قيد للجنس",
    "Запис про стать відсутній"
  ],
  "street": [
    "Straße und Hausnummer",
    "الشارع ورقم المنزل",
    "Вулиця та номер будинку"
  ],
  "zip": [
    "Postleitzahl",
    "الرمز البريدي",
    "Поштовий індекс"
  ],
  "town": [
    "Wohnort",
    "مكان الإقامة",
    "Населений пункт"
  ],
  "religion": [
    "Konfession für den Religionsunterricht, falls zutreffend",
    "الانتماء الديني لدروس الدين، إن انطبق",
    "Віросповідання для уроків релігії, якщо стосується"
  ],
  "email": [
    "E-Mail der lernenden Person",
    "البريد الإلكتروني للمتعلّم",
    "Електронна пошта вступника"
  ],
  "mobile": [
    "Mobilnummer",
    "رقم الهاتف المحمول",
    "Мобільний номер"
  ],
  "phone": [
    "Festnetznummer",
    "رقم الهاتف الأرضي",
    "Стаціонарний телефон"
  ],
  "contactOK": [
    "Ich bin volljährig oder sorgeberechtigt und willige ein, dass die VBS die hier angegebenen Kontaktdaten der lernenden Person für Rückfragen zur Aufnahme nutzt.",
    "أنا بالغ أو وليّ أمر وأوافق على استخدام المدرسة بيانات اتصال المتعلّم المدخلة هنا للاستفسار بشأن القبول.",
    "Я повнолітній вступник або законний представник і погоджуюся, щоб школа використовувала вказані контакти вступника для уточнень щодо заяви."
  ],
  "contactHelp": [
    "Du kannst ohne diese Angaben fortfahren. Bist du minderjährig, kann eine sorgeberechtigte Person hier mit dir einwilligen. Ein Widerruf ist jederzeit bei der Schule möglich.",
    "يمكنك المتابعة دون هذه البيانات. إذا كنت قاصرًا، يمكن لوليّ أمرك الموافقة معك هنا. يمكن سحب الموافقة لدى المدرسة في أي وقت.",
    "Ти можеш продовжити без цих даних. Якщо тобі немає 18 років, законний представник може разом із тобою надати згоду. Згоду можна відкликати у школі будь-коли."
  ],
  "family": [
    "Sorgeberechtigte und Kontakt",
    "أولياء الأمر وجهات الاتصال",
    "Представники та контактні особи"
  ],
  "familyMinor": [
    "Du bist unter 18. Gib alle Sorgeberechtigten an. Bei alleinigem Sorgerecht sieht der VBS-Bogen einen Nachweis vor.",
    "عمرك أقل من 18 سنة. أدخل بيانات جميع أولياء الأمر. تطلب المدرسة إثباتًا عند الانفراد بالولاية.",
    "Тобі менше 18 років. Вкажи всіх законних представників. За одноосібної опіки школа просить надати підтвердження."
  ],
  "familyAdult": [
    "Du bist volljährig. Wenn du möchtest, kannst du mit Einverständnis der betreffenden Person eine Ansprechperson angeben.",
    "أنت بالغ. يمكنك تسمية شخص للتواصل إذا وافق على ذلك.",
    "Тобі є 18 років. За бажанням можна вказати контактну особу за її згодою."
  ],
  "familyCount": [
    "Wie viele Personen gibst du an?",
    "كم شخصًا ستذكر؟",
    "Скільки осіб ти вказуєш?"
  ],
  "oneContact": [
    "Eine Person",
    "شخص واحد",
    "Одна особа"
  ],
  "twoContacts": [
    "Zwei Personen",
    "شخصان",
    "Дві особи"
  ],
  "noContact": [
    "Keine weitere Person",
    "لا أحد",
    "Жодної додаткової особи"
  ],
  "roleLabel": [
    "Beziehung zur lernenden Person",
    "صلة القرابة أو العلاقة بالمتعلّم",
    "Ким доводиться вступнику"
  ],
  "mother": [
    "Mutter",
    "الأم",
    "Мати"
  ],
  "father": [
    "Vater",
    "الأب",
    "Батько"
  ],
  "guardian": [
    "Vormund / andere sorgeberechtigte Person",
    "وصيّ أو وليّ أمر آخر",
    "Опікун або інший законний представник"
  ],
  "contactPerson": [
    "Ansprechperson",
    "شخص للتواصل",
    "Контактна особа"
  ],
  "addressLabel": [
    "Anschrift dieser Person",
    "عنوان هذا الشخص",
    "Адреса цієї особи"
  ],
  "sameAddress": [
    "Wie die Anschrift der lernenden Person",
    "نفس عنوان المتعلّم",
    "Збігається з адресою вступника"
  ],
  "differentAddress": [
    "Abweichende Anschrift",
    "عنوان آخر",
    "Інша адреса"
  ],
  "mailContact": [
    "E-Mail der Kontaktperson",
    "البريد الإلكتروني لجهة الاتصال",
    "Електронна пошта контактної особи"
  ],
  "guardianPhoneOK": [
    "Ich bin diese Kontaktperson und möchte der VBS meine Telefonnummer für Rückfragen zur Aufnahme geben. Die Einwilligung kann ich jederzeit bei der Schule widerrufen.",
    "أنا جهة الاتصال هذه وأوافق على إعطاء المدرسة رقم هاتفي للاستفسارات بشأن القبول. يمكنني سحب موافقتي لدى المدرسة في أي وقت.",
    "Я є цією контактною особою і погоджуюся надати школі свій телефон для уточнення питань вступу. Я можу відкликати згоду у школі будь-коли."
  ],
  "contactOne": [
    "Person 1",
    "الشخص الأول",
    "Перша особа"
  ],
  "contactTwo": [
    "Person 2",
    "الشخص الثاني",
    "Друга особа"
  ],
  "education": [
    "Bisheriger Schulbesuch",
    "المسار الدراسي السابق",
    "Попереднє навчання"
  ],
  "educationDesc": [
    "Nenne deine letzte Schule und unterscheide zwischen dem Abschluss, den du schon hast, und deinem nächsten Ziel.",
    "اذكر آخر مدرسة التحقت بها وميّز بين الشهادة التي حصلت عليها بالفعل وهدفك التالي.",
    "Вкажи останню школу та розрізняй уже здобутий атестат і свою наступну мету."
  ],
  "schoolTown": [
    "Ort der zuletzt besuchten Schule",
    "مكان آخر مدرسة التحقت بها",
    "Населений пункт останньої школи"
  ],
  "primaryEntry": [
    "Datum der Einschulung in die Grundschule",
    "تاريخ بدء المدرسة الابتدائية",
    "Дата початку навчання в початковій школі"
  ],
  "preclass": [
    "Hast du eine Vorklasse besucht?",
    "هل التحقت بصف تمهيدي؟",
    "Чи відвідував/відвідувала ти підготовчий клас?"
  ],
  "attended": [
    "Ja, eine Vorklasse besucht",
    "نعم، التحقت بصف تمهيدي",
    "Так, відвідував/відвідувала"
  ],
  "notAttended": [
    "Nein",
    "لا",
    "Ні"
  ],
  "preEntry": [
    "Datum der Einschulung in die Vorklasse",
    "تاريخ بدء الصف التمهيدي",
    "Дата початку навчання в підготовчому класі"
  ],
  "expected": [
    "Voraussichtlicher Abschluss am Ende dieses Schuljahres",
    "الشهادة المتوقعة في نهاية هذا العام الدراسي",
    "Очікуваний атестат наприкінці цього навчального року"
  ],
  "vocational": [
    "Berufsorientierter Abschluss",
    "شهادة مدرسية ذات توجّه مهني",
    "Свідоцтво професійного спрямування"
  ],
  "choice": [
    "Lernbereiche und Profilwünsche",
    "المجالات والمسارات المرغوبة",
    "Навчальні напрями та профілі"
  ],
  "choiceDesc": [
    "Ordne zuerst die Lernbereiche aus dem VBS-Aufnahmebogen. Wähle anschließend drei Profile für die schulinterne Gruppenplanung.",
    "رتّب أولًا المجالات الواردة في استمارة القبول، ثم اختر ثلاثة مسارات لتخطيط المجموعات داخل المدرسة.",
    "Спочатку впорядкуй напрями зі шкільної заяви, потім обери три профілі для розподілу на групи."
  ],
  "officialAreas": [
    "Lernbereiche für die Anmeldung",
    "مجالات طلب الالتحاق",
    "Напрями для вступної заяви"
  ],
  "internalProfiles": [
    "Profilwünsche für die Gruppeneinteilung",
    "رغبات المسار لتوزيع المجموعات",
    "Побажання щодо профільних груп"
  ],
  "area1": [
    "Lernbereich · erste Wahl",
    "المجال · الخيار الأول",
    "Напрям · перший вибір"
  ],
  "area2": [
    "Lernbereich · zweite Wahl",
    "المجال · الخيار الثاني",
    "Напрям · другий вибір"
  ],
  "area3": [
    "Lernbereich · dritte Wahl",
    "المجال · الخيار الثالث",
    "Напрям · третій вибір"
  ],
  "technicalArea": [
    "Metall / Elektro / Holz",
    "المعادن / الكهرباء / الخشب",
    "Метал / електротехніка / дерево"
  ],
  "socialArea": [
    "Sozialwesen / Ernährung",
    "العمل الاجتماعي / التغذية",
    "Соціальна сфера / харчування"
  ],
  "businessArea": [
    "Ernährung / Wirtschaft",
    "التغذية / الاقتصاد",
    "Харчування / економіка"
  ],
  "checkData": [
    "Prüfen und absenden",
    "المراجعة والإرسال",
    "Перевірка й надсилання"
  ],
  "checkDataDesc": [
    "Prüfe deine Angaben. Über „Ändern“ kommst du direkt zum passenden Schritt.",
    "راجع بياناتك. ينقلك زر التعديل إلى الخطوة المطلوبة.",
    "Перевір дані. Кнопка редагування відкриє відповідний крок."
  ],
  "editStep": [
    "Ändern",
    "تعديل",
    "Змінити"
  ],
  "paperHead": [
    "Unterschriften und Unterlagen",
    "التوقيعات والمستندات",
    "Підписи та документи"
  ],
  "paperText": [
    "Für die Bewerbung verlangt die VBS den unterschriebenen Bogen und die dort genannten Nachweise. Halte Bewerbungsschreiben, Lebenslauf und letztes Halbjahreszeugnis bereit. Weitere Nachweise stehen im Bogen.",
    "تطلب المدرسة استمارة موقّعة والمستندات المذكورة فيها. جهّز خطاب التقديم والسيرة الذاتية وآخر شهادة نصف سنوية. راجع الاستمارة لبقية المستندات.",
    "Школа просить підписану заяву й зазначені в ній документи. Підготуй мотиваційний лист, резюме й останній табель за півріччя. Решта документів указана в бланку."
  ],
  "schoolForm": [
    "BÜA-Bewerbungsbogen der VBS (PDF, Deutsch)",
    "استمارة التقديم الرسمية (PDF بالألمانية)",
    "Бланк заяви VBS (PDF німецькою)"
  ],
  "send": [
    "Testanmeldung absenden",
    "إرسال الطلب التجريبي",
    "Надіслати тестову заяву"
  ],
  "sendLive": [
    "Daten zur Aufnahme senden",
    "إرسال بيانات طلب الالتحاق",
    "Надіслати дані для вступу"
  ],
  "successLive": [
    "Deine Daten sind eingegangen.",
    "تم استلام بياناتك.",
    "Твої дані отримано."
  ],
  "overviewAdmin": [
    "Bearbeitungsstand",
    "حالة المعالجة",
    "Стан розгляду"
  ],
  "received": [
    "Eingegangen",
    "تم الاستلام",
    "Отримано"
  ],
  "checking": [
    "In Prüfung",
    "قيد المراجعة",
    "На розгляді"
  ],
  "missingDocs": [
    "Unterlagen fehlen",
    "مستندات ناقصة",
    "Бракує документів"
  ],
  "reviewed": [
    "Prüfung abgeschlossen",
    "اكتملت المراجعة",
    "Розгляд завершено"
  ],
  "changeState": [
    "Bearbeitungsstand speichern",
    "حفظ حالة المعالجة",
    "Зберегти стан розгляду"
  ],
  "stateSaved": [
    "Bearbeitungsstand gespeichert.",
    "تم حفظ حالة المعالجة.",
    "Стан розгляду збережено."
  ],
  "allStates": [
    "Alle Bearbeitungsstände",
    "كل الحالات",
    "Усі стани"
  ],
  "roster": [
    "Eingegangene Anmeldungen",
    "طلبات الالتحاق الواردة",
    "Отримані заяви"
  ],
  "adminTitle": [
    "Aufnahme und Profilgruppen",
    "القبول ومجموعات المسارات",
    "Вступ та профільні групи"
  ],
  "adminIntro": [
    "Öffne eine Anmeldung, prüfe die Angaben und halte den Bearbeitungsstand fest. Anschließend kannst du die Profilgruppen planen.",
    "افتح طلبًا وراجع البيانات وسجّل حالة المعالجة. يمكنك بعدها تخطيط المجموعات.",
    "Відкрий заяву, перевір дані та збережи стан розгляду. Далі можна планувати профільні групи."
  ],
  "preview": [
    "Beispielverwaltung öffnen",
    "فتح الإدارة التجريبية",
    "Відкрити демопанель"
  ],
  "demoLocal": [
    "Bitte nur erfundene Daten verwenden. Deine Testanmeldung bleibt in diesem Browsertab.",
    "يُرجى استخدام بيانات خيالية فقط. يبقى طلبك التجريبي في علامة التبويب هذه.",
    "Вводь лише вигадані дані. Тестова заява залишиться у цій вкладці браузера."
  ],
  "noStored": [
    "In dieser Anmeldung nicht erfasst",
    "لم يُسجَّل في هذا الطلب",
    "Не зазначено в цій заяві"
  ]
});
words.exportList=['Gefilterte Anmeldungen als CSV laden','تنزيل الطلبات المطابقة كملف CSV','Завантажити відібрані заяви у CSV'];
export const languages=['de','ar','uk'];
export function translate(lang,key){return words[key]?.[languages.indexOf(lang)]??key;}
