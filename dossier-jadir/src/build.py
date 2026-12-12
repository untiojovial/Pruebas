# Genera dossier.html a partir de los textos descargados en ../fuentes.
# Uso: python3 -I src/build.py <raiz-del-dossier>
# Cada cita árabe se recorta del texto original (no se teclea a mano):
# se busca por marcadores de inicio y fin, comparando sin diacríticos ni espacios,
# y se devuelve el tramo ORIGINAL (con sus diacríticos y su puntuación).
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(sys.argv[1]).resolve()
F = ROOT / "fuentes"

DIAC = re.compile("[ً-ْٰـ‏‎ \\s]")


def clean_html(t):
    t = re.sub(r"<[^>]+>", " ", t)
    t = html.unescape(t)
    return re.sub(r"\s+", " ", t).strip()


def tafsir(tid, aya):
    d = json.load(open(F / "tafsir" / f"t{tid}_{aya}.json", encoding="utf-8"))
    return clean_html(d["tafsir"]["text"])


def hadith(name):
    d = json.load(open(F / "hadiz" / f"{name}.json", encoding="utf-8"))
    return re.sub(r"\s+", " ", d["hadiths"][0]["text"]).strip()


def verse(n):
    d = json.load(open(F / "coran" / f"v{n}.json", encoding="utf-8"))
    return d["verse"]["text_imlaei"]


def skeleton(s):
    """Texto sin diacríticos ni espacios + mapa de índices al original."""
    out, idx = [], []
    for i, ch in enumerate(s):
        if DIAC.match(ch):
            continue
        out.append(ch)
        idx.append(i)
    return "".join(out), idx


def cut(text, start, end, nth=1):
    sk, idx = skeleton(text)
    s_sk, _ = skeleton(start)
    e_sk, _ = skeleton(end)
    pos = -1
    for _ in range(nth):
        pos = sk.find(s_sk, pos + 1)
        if pos < 0:
            raise SystemExit(f"NO ENCONTRADO inicio: {start}")
    epos = sk.find(e_sk, pos)
    if epos < 0:
        raise SystemExit(f"NO ENCONTRADO fin: {end}")
    a = idx[pos]
    b = idx[epos + len(e_sk) - 1] + 1
    while b < len(text) and re.match("[\u064B-\u0652\u0670]", text[b]):
        b += 1  # conservar la vocal final del último carácter
    return text[a:b].strip()


SRC = {}


def src(key):
    if key not in SRC:
        kind, *rest = key.split(":")
        if kind == "t":
            SRC[key] = tafsir(int(rest[0]), int(rest[1]))
        elif kind == "h":
            SRC[key] = hadith(rest[0])
        elif kind == "v":
            SRC[key] = verse(int(rest[0]))
    return SRC[key]


# ---------------------------------------------------------------- referencias
TAFSIR = {
    15: ("al-Ṭabarī (m. 310/923)", "Ŷāmiʿ al-bayān ʿan taʾwīl āy al-Qurʾān", "ar-tafsir-al-tabari"),
    14: ("Ibn Kaṯīr (m. 774/1373)", "Tafsīr al-Qurʾān al-ʿaẓīm", "ar-tafsir-ibn-kathir"),
    90: ("al-Qurṭubī (m. 671/1273)", "al-Ŷāmiʿ li-aḥkām al-Qurʾān", "ar-tafseer-al-qurtubi"),
    94: ("al-Baghawī (m. 516/1122)", "Maʿālim al-tanzīl", "ar-tafsir-al-baghawi"),
    91: ("al-Saʿdī (m. 1376/1956)", "Taysīr al-Karīm al-Raḥmān fī tafsīr kalām al-Mannān", "ar-tafseer-al-saddi"),
}
HADITH = {
    "ara-bukhari_3401": ("al-Bujārī (m. 256/870)", "al-Ŷāmiʿ al-ṣaḥīḥ", "Kitāb aḥādīṯ al-anbiyāʾ, n.º 3401", "bukhari:3401"),
    "ara-bukhari_4725": ("al-Bujārī (m. 256/870)", "al-Ŷāmiʿ al-ṣaḥīḥ", "Kitāb al-tafsīr (sura al-Kahf), n.º 4725", "bukhari:4725"),
    "ara-bukhari_4726": ("al-Bujārī (m. 256/870)", "al-Ŷāmiʿ al-ṣaḥīḥ", "Kitāb al-tafsīr (sura al-Kahf), n.º 4726", "bukhari:4726"),
    "ara-abudawud_4705": ("Abū Dāwūd (m. 275/889)", "al-Sunan", "Kitāb al-sunna, n.º 4705", "abudawud:4705"),
    "ara-abudawud_4706": ("Abū Dāwūd (m. 275/889)", "al-Sunan", "Kitāb al-sunna, n.º 4706", "abudawud:4706"),
}


def ref_of(key):
    kind, *rest = key.split(":")
    if kind == "t":
        tid, aya = int(rest[0]), int(rest[1])
        a, o, slug = TAFSIR[tid]
        url = f"api.quran.com/api/v4/tafsirs/{tid}/by_ayah/18:{aya}"
        return f"{a}, <i>{o}</i>, comentario a Corán 18:{aya}.", url
    if kind == "h":
        a, o, loc, _ = HADITH[rest[0]]
        url = f"cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/{rest[0].split('_')[0]}/{rest[0].split('_')[1]}.json"
        return f"{a}, <i>{o}</i>, {loc}.", url
    if kind == "v":
        return f"Corán 18:{rest[0]} (texto ʿuṯmānī en grafía imlāʾī).", f"api.quran.com/api/v4/verses/by_key/18:{rest[0]}"


# ---------------------------------------------------------------- citas
# (id, clave de fuente, inicio, fin, traducción, nota opcional, nth)
Q = {}
ORDER = []


def q(qid, key, start, end, tr, note=None, nth=1, whole=False):
    text = src(key) if whole else cut(src(key), start, end, nth)
    Q[qid] = dict(key=key, ar=text, tr=tr, note=note)
    ORDER.append(qid)


# --- Corán
q("C1", "v:74", None, None, whole=True, tr=
  "«Y siguieron su camino hasta que, al toparse con un muchacho (<i>ghulām</i>), [el siervo] lo mató. "
  "[Moisés] dijo: “¿Has matado un alma pura (<i>zakiyya</i>) sin [que ella hubiera matado a] otra alma? "
  "¡Has cometido algo abominable (<i>nukr</i>)!”»")
q("C2", "v:80", None, None, whole=True, tr=
  "«En cuanto al muchacho, sus padres eran creyentes, y temimos (<i>fa-jašīnā</i>) que les impusiera "
  "rebeldía (<i>ṭughyān</i>) e incredulidad (<i>kufr</i>).»")
q("C3", "v:81", None, None, whole=True, tr=
  "«Y quisimos (<i>fa-aradnā</i>) que su Señor les diera a cambio [un hijo] mejor que él en pureza "
  "(<i>zakāt</i>) y más cercano en ternura (<i>ruḥm</i>).»")
q("C4", "v:82", None, None, whole=True, tr=
  "«Y en cuanto al muro, era de dos muchachos huérfanos de la ciudad; debajo había un tesoro suyo, y su "
  "padre había sido un hombre recto. Tu Señor quiso (<i>fa-arāda rabbuka</i>) que alcanzaran la madurez y "
  "sacaran su tesoro, como misericordia de tu Señor. <b>Y no lo hice por mi propia iniciativa</b> "
  "(<i>wa-mā faʿaltuhu ʿan amrī</i>). Esa es la interpretación de aquello con lo que no pudiste tener "
  "paciencia.»")

# --- Pregunta 1: ¿niño o joven?
q("H1", "h:ara-bukhari_3401", "فلما خرجا من البحر", "شيئا نكرا", tr=
  "«Cuando salieron del mar, pasaron junto a un muchacho que jugaba con los niños (<i>al-ṣibyān</i>). "
  "Al-Jaḍir lo agarró por la cabeza y se la arrancó con la mano, así —y Sufyān hizo un gesto con las "
  "yemas de los dedos, como quien coge algo de una rama—. Moisés le dijo: “¿Has matado un alma pura sin "
  "[que ella hubiera matado a] otra alma? ¡Has cometido algo abominable!”»")
q("H2", "h:ara-bukhari_4725", "ثم خرجا من السفينة", "وهذا أشد من الأولى", tr=
  "«Luego salieron de la nave y, mientras caminaban por la orilla, al-Jaḍir vio a un muchacho que jugaba "
  "con los muchachos (<i>al-ghilmān</i>). Al-Jaḍir le cogió la cabeza con la mano, se la arrancó con la "
  "mano y lo mató. Moisés le dijo: “¿Has matado un alma pura (<i>zākiya</i>) sin [que ella hubiera matado "
  "a] otra alma? ¡Has cometido algo abominable!” Dijo: “¿No te dije que no podrías tener paciencia "
  "conmigo?” Dijo [el narrador]: Y esto fue más grave que lo primero.»")
q("H3", "h:ara-bukhari_4726", "لقيا غلاما فقتله", "كقولك غلاما زكيا", tr=
  "«“…se toparon con un muchacho y lo mató” —dijo Yaʿlà: dijo Saʿīd [ibn Ŷubayr]—: encontró a unos "
  "muchachos que jugaban, cogió a un muchacho incrédulo (<i>kāfir</i>), gracioso (<i>ẓarīf</i>), lo tumbó "
  "y luego lo degolló con el cuchillo. “Dijo: ¿Has matado un alma pura sin [que ella hubiera matado a] "
  "otra alma?”, [un alma] que no había cometido falta (<i>lam taʿmal bi-l-ḥinṯ</i>). E Ibn ʿAbbās lo "
  "leía <i>zakiyya</i>, <i>zākiya</i>: musulmana, como cuando dices “un muchacho <i>zakī</i>”.»",
  note="La palabra <i>kāfir</i> en «غلاما كافرا» es comentario de Saʿīd ibn Ŷubayr dentro del relato, no "
  "palabra del Profeta; véase la pregunta 2.")
q("B1", "t:94:74", "قال ابن عباس : كان غلاما لم يبلغ", "وتأذى منه أبواه", tr=
  "«Dijo Ibn ʿAbbās: era un muchacho que no había alcanzado la pubertad (<i>lam yablugh al-ḥinṯ</i>), y "
  "esa es la opinión de la mayoría (<i>qawl al-akṯarīn</i>). Dijo Ibn ʿAbbās: el profeta de Dios [Moisés] "
  "no habría dicho “¿Has matado un alma pura?” si no se hubiera tratado de un niño (<i>ṣabī</i>) que no "
  "había llegado a la pubertad. Al-Ḥasan [al-Baṣrī] dijo: era un hombre (<i>raŷul</i>). Šuʿayb al-Ŷabāʾī "
  "dijo: se llamaba Ḥaysūr. Al-Kalbī dijo: era un joven (<i>fatà</i>) que asaltaba [caminos], se llevaba "
  "los bienes [ajenos] y se refugiaba en sus padres. Al-Ḍaḥḥāk dijo: era un muchacho que obraba la "
  "corrupción (<i>fasād</i>), y sus padres sufrían por su causa.»")
q("Q1", "t:90:74", "اختلف العلماء في الغلام", "وتقابله الجارية في النساء", tr=
  "«Los sabios discreparon sobre el muchacho: ¿era púber (<i>bāligh</i>) o no? Al-Kalbī dijo: era púber; "
  "asaltaba el camino entre dos aldeas; su padre era de los notables de una de ellas y su madre de los "
  "notables de la otra; al-Jaḍir lo cogió, lo derribó y le separó la cabeza del cuerpo. Dijo al-Kalbī: el "
  "muchacho se llamaba Šamʿūn. Al-Ḍaḥḥāk dijo: Ḥaysūn. Wahb dijo: su padre se llamaba Salās y su madre "
  "Raḥmà. Al-Suhaylī refiere que su padre se llamaba Kāzīr y su madre Sahwà. <b>Y la mayoría "
  "(<i>al-ŷumhūr</i>) dijo: no era púber</b>; por eso dijo Moisés <i>zākiya</i>, [es decir,] que no había "
  "pecado; y es lo que exige la palabra <i>ghulām</i>, pues entre los varones <i>ghulām</i> se dice de "
  "quien no ha alcanzado la pubertad, y su correlato entre las mujeres es <i>ŷāriya</i>.»")
q("K1", "t:14:74", None, None, whole=True, tr=
  "«Dice el Altísimo: “Siguieron su camino”, es decir, después de aquello, “hasta que, al toparse con un "
  "muchacho, lo mató”. Ya se dijo antes que jugaba con los muchachos en una de las aldeas, y que fue a "
  "por él de entre todos ellos; era el más hermoso, el más bello y el de rostro más luminoso, y lo mató. "
  "Se transmite que le cortó la cabeza; se dijo también: le aplastó [la cabeza] con una piedra; y en una "
  "versión: se la arrancó con la mano [como quien coge un fruto]. Y Dios sabe más. Cuando Moisés —sobre "
  "él la paz— vio esto, lo reprobó con más fuerza que lo primero y se apresuró a decir: “¿Has matado un "
  "alma pura?”, <b>es decir, pequeña, que no había cometido falta ni cargado aún con pecado alguno</b>, "
  "¿y la has matado?; “sin [que ella hubiera matado a] otra alma”, es decir, sin fundamento para matarla; "
  "“¡has cometido algo abominable!”, es decir, de abominación manifiesta.»")
q("S1", "t:91:74", None, None, whole=True, tr=
  "«“Siguieron su camino hasta que, al toparse con un muchacho”, <b>es decir, pequeño (<i>ṣaghīran</i>)</b>, "
  "“lo mató” al-Jaḍir; y la ira de Moisés se encendió y le invadió el celo religioso cuando mató a un "
  "muchacho pequeño que no había pecado. “Dijo: ¿Has matado un alma pura sin [que ella hubiera matado a] "
  "otra alma? ¡Has cometido algo abominable!”: ¿y qué abominación hay como matar a un pequeño que no tiene "
  "pecado y no ha matado a nadie? La primera vez fue olvido por parte de Moisés; esta no fue olvido, sino "
  "falta de paciencia.»")
q("Q2", "t:90:80", "جاء في صحيح الحديث", "وقد تقدم", tr=
  "«Consta en el hadiz auténtico que fue creado con naturaleza de incrédulo el día en que fue creado "
  "(<i>ṭubiʿa yawma ṭubiʿa kāfiran</i>), <b>y esto apoya que su sentido aparente es que no era púber</b>; "
  "aunque cabe que sea una noticia sobre él siendo púber. Y ya se ha tratado antes.»")
q("Q3", "t:90:74", "وقد احتج أهل القول الأول", "وهو شدة الشبق", tr=
  "«Los partidarios de la primera opinión [que era púber] alegaron que los árabes siguen llamando "
  "<i>ghulām</i> al joven; de ello es el verso de Laylà al-Ajyaliyya: “La curó del mal crónico que "
  "padecía / un <i>ghulām</i> que, cuando blande la lanza, la abreva [de sangre]”. Y Ṣafwān dijo a "
  "Ḥassān: “Recibe por mí el filo de la espada, pues yo / soy un <i>ghulām</i> que, cuando lo satirizan, "
  "no responde como poeta”. Y en la noticia (<i>jabar</i>) [se dice]: “Este muchacho corrompía en la "
  "tierra y juraba a sus padres que no lo había hecho; ellos juraban por su juramento y lo protegían de "
  "quien lo buscaba”. Dijeron: sus palabras “sin [que ella hubiera matado a] otra alma” implican que, si "
  "hubiera sido en represalia por un alma, no habría habido mal en ello; y esto indica que el muchacho "
  "era mayor, pues si no hubiera alcanzado la pubertad no habría sido obligatorio matarlo por un alma. "
  "<b>Solo fue lícito matarlo porque era púber y desobediente.</b> Ibn ʿAbbās dijo: era un joven "
  "(<i>šābb</i>) que asaltaba caminos. E Ibn Ŷubayr sostuvo que había alcanzado la edad de la "
  "responsabilidad (<i>sinn al-taklīf</i>), por la lectura de Ubayy y de Ibn ʿAbbās: “Y en cuanto al "
  "muchacho, era incrédulo y sus padres eran creyentes”; y la incredulidad y la fe son atributos de los "
  "responsables (<i>mukallafīn</i>), y no se predican de quien no lo es sino por dependencia de sus "
  "padres; y los padres del muchacho eran creyentes según el texto, de modo que el nombre de incrédulo "
  "solo puede aplicársele por la pubertad, y es forzoso remitirse a ella. Y <i>ghulām</i> viene de "
  "<i>ightilām</i>, que es la intensidad del deseo.»",
  note="Traducción de los dos versos aproximada. «La primera opinión» es la que al-Qurṭubī expuso primero "
  "(la de al-Kalbī: que era púber), no la de la mayoría.")

# --- Pregunta 2: ¿inocente?
q("T1", "t:15:74", "واختلفت القرّاء في قراءة ذلك", "المغفور لها ذنوبها", tr=
  "«Los lectores discreparon en la lectura de esto. La mayoría de los lectores del Ḥiŷāz y de Basora lo "
  "leyeron: “¿Has matado un alma <i>zākiya</i>?”, y dijeron que su sentido es: <b>la purificada que no "
  "tiene pecado y nunca ha pecado, por su corta edad</b> (<i>li-ṣighari-hā</i>). Y la mayoría de los "
  "lectores de Kufa lo leyeron “un alma <i>zakiyya</i>”, en el sentido de: la arrepentida a la que se le "
  "han perdonado sus pecados.»")
q("T2", "t:15:74", "ذكر من قال: معناها المسلمة", "قودا بها", tr=
  "«Mención de quienes dijeron que su sentido es: la musulmana que no tiene pecado. […] Ibn Ŷurayŷ dijo: "
  "me informó Yaʿlà ibn Muslim que oyó a Saʿīd ibn Ŷubayr decir: al-Jaḍir encontró a unos muchachos que "
  "jugaban, cogió a un muchacho gracioso, lo tumbó y luego lo degolló con el cuchillo. Dijo: y me informó "
  "Wahb ibn Sulaymān, de Šuʿayb al-Ŷabaʾī, que dijo: el nombre del muchacho que mató al-Jaḍir era "
  "Ŷaysūr. “Dijo: ¿Has matado un alma <i>zākiya</i>?”; dijo [Saʿīd]: musulmana. Dijo: e Ibn ʿAbbās lo "
  "leía <i>zakiyya</i>, como cuando dices <i>zakiyyan</i>. Y uno de los sabios de la lengua de los árabes "
  "de Kufa decía: <i>zakiyya</i> y <i>zākiya</i> significan lo mismo, como <i>qāsiya</i> y "
  "<i>qasiyya</i>, y decía: <b>es la que no ha cometido delito alguno; y eso es lo correcto en mi "
  "opinión</b>, porque no he encontrado diferencia entre ambas en nada del habla de los árabes. Siendo "
  "así, el lector acierta con cualquiera de las dos lecturas, pues ambas están difundidas en las lecturas "
  "de las ciudades con un mismo sentido. Y sus palabras “sin [otra] alma” significan: sin [ser] represalia "
  "(<i>qiṣāṣ</i>) por un alma que ella hubiera matado, de modo que la muerte le fuera debida como talión "
  "por ella.»",
  note="El texto entre «ذكر من قال» y «Ibn Ŷurayŷ» incluye la cadena de transmisión, que se resume como "
  "[…] en la traducción; el árabe se da completo.")
q("B2", "t:94:74", "قال الكسائي والفراء", "وجب به عليها القتل", tr=
  "«Al-Kisāʾī y al-Farrāʾ dijeron: ambas significan lo mismo, como <i>al-qāsiya</i> y <i>al-qasiyya</i>. "
  "Y Abū ʿAmr ibn al-ʿAlāʾ dijo: <i>al-zākiya</i> es la que nunca ha pecado, y <i>al-zakiyya</i> la que "
  "pecó y luego se arrepintió. “Sin [otra] alma”: es decir, no había matado un alma por la que le fuera "
  "debida la muerte.»")
q("D1", "h:ara-abudawud_4705", None, None, whole=True, tr=
  "«Nos contó al-Qaʿnabī: nos contó al-Muʿtamir, de su padre, de Raqaba ibn Maṣqala, de Abū Isḥāq, de "
  "Saʿīd ibn Ŷubayr, de Ibn ʿAbbās, de Ubayy ibn Kaʿb, que dijo: dijo el Mensajero de Dios ﷺ: <b>“El "
  "muchacho al que mató al-Jaḍir fue creado con naturaleza de incrédulo (<i>ṭubiʿa kāfiran</i>), y si "
  "hubiera vivido habría impuesto a sus padres rebeldía e incredulidad.”</b>»")
q("D2", "h:ara-abudawud_4706", None, None, whole=True, tr=
  "«Nos contó Maḥmūd ibn Jālid: nos contó al-Firyābī, de Isrāʾīl: nos contó Abū Isḥāq, de Saʿīd ibn "
  "Ŷubayr, de Ibn ʿAbbās, que dijo: nos contó Ubayy ibn Kaʿb: oí al Mensajero de Dios ﷺ decir, sobre "
  "Sus palabras “Y en cuanto al muchacho, sus padres eran creyentes”: <b>“y había sido creado con naturaleza de incrédulo el día en "
  "que fue creado”</b> (<i>wa-kāna ṭubiʿa yawma ṭubiʿa kāfiran</i>).»")
q("B3", "t:94:74", "أخبرنا إسماعيل بن عبد القاهر", "لأرهق أبويه طغيانا وكفرا", tr=
  "«Nos informó Ismāʿīl ibn ʿAbd al-Qāhir: nos informó ʿAbd al-Ghāfir ibn Muḥammad: nos informó Muḥammad "
  "ibn ʿĪsà al-Ŷulūdī: nos hizo saber Ibrāhīm ibn Muḥammad ibn Sufyān: <b>nos contó Muslim ibn "
  "al-Ḥaŷŷāŷ</b>: nos hizo saber ʿAbd Allāh ibn Maslama ibn Qaʿnab: nos contó Muʿtamir ibn Sulaymān, de "
  "su padre, de Raqaba ibn Maṣqala, de Abū Isḥāq, de Saʿīd ibn Ŷubayr, de Ibn ʿAbbās, de Ubayy ibn Kaʿb, "
  "que dijo: dijo el Mensajero de Dios ﷺ: “El muchacho al que mató al-Jaḍir fue creado con naturaleza de "
  "incrédulo, y si hubiera vivido habría impuesto a sus padres rebeldía e incredulidad.”»",
  note="Es la cadena que pasa por Muslim ibn al-Ḥaŷŷāŷ, autor del <i>Ṣaḥīḥ</i>. El texto digital escribe "
  "«معتب», «معمر» y «رقية» donde se espera «قعنب», «معتمر» y «رقبة» (compárese con D1); el árabe se deja "
  "tal cual y la traducción da los nombres correctos.")
q("T3", "t:15:80", "يقول تعالى ذكره", "طبع يوم طبع كافرا", tr=
  "«Dice Él, ensalzada sea Su mención: y en cuanto al muchacho, era incrédulo, y sus padres eran "
  "creyentes, <b>y supimos (<i>fa-ʿalimnā</i>) que les impondría</b>, dice: que los cubriría de rebeldía "
  "—que es la soberbia frente a Dios— y de incredulidad en Él. Lo mismo que hemos dicho dijeron los "
  "intérpretes, y se menciona en algunas lecturas (<i>ḥurūf</i>): “Y en cuanto al muchacho, era "
  "incrédulo”. Mención de quienes dijeron eso: […] de Qatāda: “Y en cuanto al muchacho, era incrédulo”, "
  "en la lectura de Ubayy, “y sus padres eran creyentes; y quisimos que su Señor les diera a cambio [un "
  "hijo] mejor que él en pureza y más cercano en ternura”. […] de Qatāda: “Y en cuanto al muchacho, sus "
  "padres eran creyentes”: y era incrédulo, según alguna lectura. Y sus palabras “temimos”: en el códice "
  "de ʿAbd Allāh [ibn Masʿūd] está: “y tu Señor temió (<i>fa-jāfa rabbuka</i>) que les impusiera rebeldía "
  "e incredulidad”. […] de Ibn ʿAbbās, de Ubayy ibn Kaʿb, que el Mensajero de Dios ﷺ dijo: “El muchacho "
  "al que mató al-Jaḍir fue creado con naturaleza de incrédulo el día en que fue creado”.»",
  note="[…] = cadenas de transmisión omitidas en la traducción; el árabe se da completo.")
q("H4", "h:ara-bukhari_3401", "وقرأ ابن عباس أمامهم", "وكان أبواه مؤمنين", tr=
  "«E Ibn ʿAbbās leyó: “delante de ellos había un rey que se apoderaba por la fuerza de toda nave en buen "
  "estado”, y <b>“en cuanto al muchacho, era incrédulo, y sus padres eran creyentes”</b>.»")
q("H5", "h:ara-bukhari_4725", "قال سعيد بن جبير فكان ابن عباس يقرأ", "وكان أبواه مؤمنين", tr=
  "«Dijo Saʿīd ibn Ŷubayr: Ibn ʿAbbās leía: “y delante de ellos había un rey que se apoderaba por la "
  "fuerza de toda nave en buen estado”, y leía: <b>“y en cuanto al muchacho, era incrédulo, y sus padres "
  "eran creyentes”</b>.»")
q("Q4", "t:90:74", "وكان الخضر قتله لما علم من سره", "كافر لا يؤمن بالله أبدا", tr=
  "«<b>Al-Jaḍir lo mató por lo que sabía de su interior (<i>sirr</i>)</b>: que había sido creado con "
  "naturaleza de incrédulo, como consta en el hadiz auténtico, y que si hubiera llegado [a adulto] habría "
  "impuesto la incredulidad a sus padres. <b>Y matar a un niño (<i>al-ṣaghīr</i>) no es imposible si Dios "
  "lo permite</b>, pues Dios, Altísimo, hace lo que quiere y tiene poder sobre lo que desea. En el "
  "<i>Kitāb al-ʿArāʾis</i> [se cuenta] que cuando Moisés dijo a al-Jaḍir “¿Has matado un alma pura…?” —la "
  "aleya—, al-Jaḍir se enfadó, arrancó el omóplato izquierdo del niño, le quitó la carne y he aquí que en "
  "el hueso del omóplato estaba escrito: “Incrédulo; nunca creerá en Dios”.»",
  note="El relato del omóplato procede del <i>Kitāb al-ʿArāʾis</i> (las «historias de los profetas» de "
  "al-Ṯaʿlabī). Al-Qurṭubī lo recoge sin cadena y no lo respalda ninguno de los hadices de este dossier.")
q("Q5", "t:90:74", "في البخاري قال يعلى", "لم تعمل بالحنث", tr=
  "«En al-Bujārī: dijo Yaʿlà: dijo Saʿīd: “encontró a unos muchachos que jugaban, cogió a un muchacho "
  "incrédulo, lo tumbó y luego lo degolló con el cuchillo”. “Dijo: ¿Has matado un alma pura sin [que ella "
  "hubiera matado a] otra alma?”: que no había cometido falta.»")

# --- Pregunta 3: ¿por qué?
q("T4", "t:15:80", "والخشية والخوف توجههما العرب", "أكثر من أنه يكرهه لهما", tr=
  "«Los árabes dan a <i>jašya</i> y <i>jawf</i> [“temor”] el sentido de <i>ẓann</i> [“suponer”], y "
  "orientan estas palabras al sentido del <b>conocimiento de algo que se alcanza por una vía distinta de "
  "los sentidos y de la vista</b>. Ya lo hemos explicado con sus testimonios en otro lugar, lo que excusa "
  "repetirlo. Y uno de los gramáticos de Basora decía: el sentido de “temimos” aquí es “detestamos”, "
  "porque Dios no teme. Y [ese gramático] dijo, sobre la lectura “y tu Señor temió”: es como “temí que "
  "los dos hombres cayeran en la pobreza”, donde no se teme por ello más que en el sentido de que se "
  "detesta para ellos.»")
q("Q6", "t:90:80", "فخشينا أن يرهقهما قيل", "ويتدينا بدينه", tr=
  "«“Temimos que les impusiera”: se dijo que son palabras de al-Jaḍir —sobre él la paz—, que es lo que "
  "atestigua el contexto y la opinión de muchos comentaristas, es decir, “tuvimos miedo de que les "
  "impusiera rebeldía e incredulidad”; <b>y Dios le había permitido el juicio propio (<i>iŷtihād</i>) en "
  "matar almas de esta manera</b>. Y se dijo: son palabras de Dios, Altísimo, que al-Jaḍir expresó en Su "
  "nombre; al-Ṭabarī dijo: su sentido es “supimos”, y lo mismo dijo Ibn ʿAbbās, “supimos”; es como cuando "
  "se alude al conocimiento con el temor en Sus palabras “salvo que ambos teman no cumplir los límites de "
  "Dios” [2:229]. Y se refiere que Ubayy leyó “y tu Señor supo”. Y se dijo: <i>jašya</i> significa aquí "
  "aversión; se dice: “los separé por temor a que lucharan”, es decir, por aversión a ello. Ibn ʿAṭiyya "
  "dijo: lo más claro para mí al orientar esta interpretación, aunque la letra se le resista, es que es "
  "una metáfora, es decir: según la suposición de las criaturas y de los interpelados, que si conocieran "
  "su estado temerían que impusiera [rebeldía] a sus padres. E Ibn Masʿūd leyó “y tu Señor temió”, y "
  "esto es claro como metáfora; es como lo que aparece en el Corán respecto a Dios, Altísimo, con "
  "“quizá” y “puede que”: todo lo que hay en ello de esperanza, expectativa, miedo o temor lo es solo "
  "respecto de vosotros, los interpelados. “Les impusiera”: les cargara y les obligara; <b>el sentido es "
  "que el amor por él los arrastrara a seguirlo, de modo que se extraviaran y adoptaran su religión</b>.»")
q("K2", "t:14:80", None, None, whole=True, tr=
  "«Ya se dijo que este muchacho se llamaba Ŷaysūr. Y en el hadiz de Ibn ʿAbbās, de Ubayy ibn Kaʿb, del "
  "Profeta ﷺ, que dijo: “El muchacho al que mató al-Jaḍir fue creado con naturaleza de incrédulo el día en "
  "que fue creado”. Lo transmite Ibn Ŷarīr [al-Ṭabarī] por vía de Ibn Isḥāq, de Saʿīd, de Ibn ʿAbbās. Y "
  "por eso dijo: “sus padres eran creyentes y temimos que les impusiera rebeldía e incredulidad”, <b>es "
  "decir: que el amor por él los llevara a seguirlo en la incredulidad</b>. Qatāda dijo: sus padres se "
  "alegraron por él cuando nació y se entristecieron por él cuando lo mataron; y si hubiera seguido "
  "[vivo], en él habría estado su perdición. <b>Que el hombre se conforme, pues, con el decreto de Dios, "
  "porque el decreto de Dios para el creyente en lo que detesta es mejor para él que Su decreto en lo que "
  "ama.</b> Y es auténtico en el hadiz: “Dios no decreta para el creyente decreto alguno sin que sea un "
  "bien para él”. Y dijo el Altísimo: “Puede que detestéis algo y sea un bien para vosotros” [al-Baqara "
  "2:216].»",
  note="Ibn Kaṯīr escribe «ابن إسحاق»; en la cadena que da al-Ṭabarī es Abū Isḥāq [al-Sabīʿī].")
q("H6", "h:ara-bukhari_4726", "كان أبواه مؤمنين، وكان كافرا", "إنها جارية", tr=
  "«“…sus padres eran creyentes”, y él era incrédulo; “y temimos que les impusiera rebeldía e "
  "incredulidad”: <b>que el amor por él los llevara a seguirlo en su religión</b>. “Y quisimos que su "
  "Señor les diera a cambio [un hijo] mejor que él en pureza” —por Sus palabras “¿Has matado un alma "
  "pura?”— “y más cercano en ternura”: ellos serían más tiernos con él que con el primero, el que mató "
  "al-Jaḍir. Y otro distinto de Saʿīd afirmó que se les dio a cambio una niña (<i>ŷāriya</i>); y en "
  "cuanto a Dāwūd ibn Abī ʿĀṣim, dijo, de más de uno: que fue una niña.»")
q("B4", "t:94:80", None, None, whole=True, tr=
  "«Sus palabras, poderoso y majestuoso es Él: “Y en cuanto al muchacho, sus padres eran creyentes, y "
  "temimos”, <b>es decir, supimos</b> [y en la lectura de Ibn ʿAbbās: “Y en cuanto al muchacho, era "
  "incrédulo, y sus padres eran creyentes, y temimos”, es decir, supimos] “que les impusiera”: que los "
  "cubriera —y al-Kalbī dijo: que les cargara— “rebeldía e incredulidad”. Saʿīd ibn Ŷubayr dijo: temimos "
  "que el amor por él los llevara a seguirlo en su religión.»")
q("S2", "t:91:80", None, None, whole=True, tr=
  "«“Y en cuanto al muchacho” al que maté, “sus padres eran creyentes, y temimos que les impusiera "
  "rebeldía e incredulidad”: <b>estaba decretado sobre aquel muchacho que, si llegaba a la pubertad, "
  "impondría a sus padres rebeldía e incredulidad</b>, es decir, los arrastraría a la rebeldía y a la "
  "incredulidad, ya fuera por el amor que le tenían, por la necesidad que tenían de él o porque él los "
  "empujaría a ello. Es decir: <b>lo maté porque se me hizo saber eso, para preservar la religión de sus "
  "padres creyentes</b>. ¿Y qué beneficio hay mayor que este beneficio excelso? Y aunque en ello haya un "
  "daño para ellos y un corte de su descendencia, Dios, Altísimo, les dará una descendencia mejor que "
  "él.»")
q("S3", "t:91:81", None, None, whole=True, tr=
  "«“Y quisimos que su Señor les diera a cambio [un hijo] mejor que él en pureza y más cercano en "
  "ternura”: es decir, un hijo recto, puro, que cuide los lazos de parentesco; <b>pues el muchacho al que "
  "mató, si hubiera llegado a la pubertad, habría sido con ellos desobediente del peor modo, arrastrándolos "
  "a la incredulidad y a la rebeldía</b>.»")
q("K3", "t:14:82", "فأراد ربك أن يبلغا أشدهما", "بل كان وليا . فالله أعلم", tr=
  "«“Tu Señor quiso que alcanzaran la madurez y sacaran su tesoro”: aquí atribuye la voluntad a Dios, "
  "Altísimo, porque que lleguen a la pubertad solo lo puede Dios; y dijo sobre el muchacho: “y "
  "<b>quisimos</b> que su Señor les diera a cambio [un hijo] mejor que él”, y dijo sobre la nave: “y "
  "<b>quise</b> dañarla”. Y Dios sabe más. Y sus palabras “como misericordia de tu Señor. Y no lo hice "
  "por mi propia iniciativa”: es decir, esto que hice en estos tres casos es solo misericordia de Dios con "
  "los que hemos mencionado —la gente de la nave, <b>los padres del muchacho</b> y los dos hijos del "
  "hombre recto—; <b>“y no lo hice por mi propia iniciativa, sino que se me ordenó y se me hizo saber”</b>. "
  "Y en ello hay una prueba para quien sostiene la profecía de al-Jaḍir, junto con lo que precede en Sus "
  "palabras: “Y encontraron a uno de Nuestros siervos al que habíamos dado misericordia de junto a "
  "Nosotros y le habíamos enseñado ciencia de Nuestra parte” [18:65]. Otros dijeron: era un mensajero "
  "(<i>rasūl</i>). Y se dijo: era un ángel; lo transmite al-Māwardī en su comentario. Y muchos sostuvieron "
  "que no era profeta, sino un santo (<i>walī</i>). Y Dios sabe más.»")
q("Q7", "t:90:82", "وما فعلته عن أمري يقتضي", "وقد تقدم الخلاف في ذلك", tr=
  "«“Y no lo hice por mi propia iniciativa” <b>implica que al-Jaḍir es profeta</b>; y ya se ha expuesto la "
  "discrepancia sobre ello.»")
q("Q8", "t:90:82", "وقال في الغلام : فأردنا", "والتبديل إلى الله", tr=
  "«Y dijo sobre el muchacho: “y quisimos”, <b>como si se atribuyera a sí mismo la muerte, y a Dios, "
  "Altísimo, la sustitución</b>.»")
q("T5", "t:15:81", "وقيل: إن الله عزّ وجلّ أبدل", "حبلى يومئذ بغلام مسلم", tr=
  "«Y se dijo que Dios, poderoso y majestuoso, dio a los padres del muchacho que mató el compañero de "
  "Moisés, a cambio de él, una niña (<i>ŷāriya</i>). Mención de quienes dijeron eso: […] ʿAmr ibn Qays, "
  "sobre Sus palabras “y quisimos que su Señor les diera a cambio [un hijo] mejor que él en pureza y más "
  "cercano en ternura”, dijo: me ha llegado que fue una niña. […] oyó a Yaʿqūb ibn ʿĀṣim decir: se les "
  "dio, en lugar del muchacho, una niña. Dijo Ibn Ŷurayŷ: y me informó ʿAbd Allāh ibn ʿUṯmān ibn Juṯaym "
  "que oyó a Saʿīd ibn Ŷubayr decir: se les dio, en lugar del muchacho, una niña. Y otros dijeron: su "
  "Señor les dio a cambio un muchacho musulmán. Mención de quienes dijeron eso: […] de Ibn Ŷurayŷ: “y "
  "quisimos que su Señor les diera a cambio [un hijo] mejor que él en pureza y más cercano en ternura”; "
  "dijo: <b>su madre estaba entonces encinta de un muchacho musulmán</b>.»",
  note="[…] = cadenas de transmisión omitidas en la traducción; el árabe se da completo.")
q("T6", "t:15:81", "عن قتادة، أنه ذكر الغلام", "قال: الإسلام", tr=
  "«De Qatāda: que mencionó al muchacho al que mató al-Jaḍir y dijo: <b>sus padres se alegraron por él "
  "cuando nació y se entristecieron por él cuando lo mataron; y si hubiera seguido [vivo], en él habría "
  "estado su perdición. Que el hombre se conforme, pues, con el decreto de Dios, porque el decreto de "
  "Dios para el creyente en lo que detesta es mejor para él que Su decreto en lo que ama.</b> Y Sus "
  "palabras “mejor que él en pureza”: dice: mejor que el muchacho al que mató en rectitud y en religión "
  "(<i>ṣalāḥan wa-dīnan</i>). Como nos contó […] de Ibn Ŷurayŷ, sobre Sus palabras “y quisimos que su "
  "Señor les diera a cambio [un hijo] mejor que él en pureza”: dijo: el islam.»")
q("K4", "t:14:81", None, None, whole=True, tr=
  "«Y Sus palabras [Altísimo]: “Y quisimos que su Señor les diera a cambio [un hijo] mejor que él en "
  "pureza y más cercano en ternura”: es decir, un hijo más puro que este, y con el que ellos fueran más "
  "tiernos que con él; lo dijo Ibn Ŷurayŷ. Y Qatāda dijo: más piadoso con sus padres. Y ya se dijo que se "
  "les dio a cambio una niña. Y se dijo que, cuando al-Jaḍir lo mató, su madre estaba encinta de un "
  "muchacho musulmán; lo dijo Ibn Ŷurayŷ.»")
q("B5", "t:94:81", "قال قتادة : أي أوصل للرحم", "فيما يحب", tr=
  "«Qatāda dijo: es decir, que cuidara más los lazos de parentesco y fuera más piadoso con sus padres. "
  "Al-Kalbī dijo: Dios les dio a cambio una niña con la que se casó uno de los profetas, y le dio a luz un "
  "profeta por cuyas manos Dios guió a una de las naciones. Y de Ŷaʿfar ibn Muḥammad, de su padre, que "
  "dijo: Dios les dio a cambio una niña que dio a luz a setenta profetas. Ibn Ŷurayŷ dijo: les dio a "
  "cambio un muchacho. Muṭarrif dijo: sus padres se alegraron por él cuando nació y se entristecieron "
  "por él cuando lo mataron; y si hubiera seguido [vivo], en él habría estado su perdición. Que el hombre "
  "se conforme, pues, con el decreto de Dios, Altísimo, porque el decreto de Dios para el creyente en lo "
  "que detesta es mejor para él que Su decreto en lo que ama.»")
q("Q9", "t:90:81", "وعن ابن جبير وابن جريج", "فيما يحب", tr=
  "«De Ibn Ŷubayr y de Ibn Ŷurayŷ, que se les dio a cambio una niña; al-Kalbī dijo: y se casó con ella "
  "uno de los profetas y le dio a luz un profeta, y Dios, Altísimo, guió por sus manos a una de las "
  "naciones. Qatāda: dio a luz a doce profetas. Y de Ibn Ŷurayŷ también, que la madre del muchacho, el "
  "día en que lo mataron, estaba encinta de un muchacho musulmán, y el muerto era incrédulo. Y de Ibn "
  "ʿAbbās: dio a luz una niña que dio a luz a un profeta; y en una versión: Dios les dio a cambio una "
  "niña que dio a luz a setenta profetas; lo dijo Ŷaʿfar ibn Muḥammad, de su padre. <b>Nuestros sabios "
  "dijeron: esto es improbable</b>, pues la abundancia de profetas solo se conoce entre los hijos de "
  "Israel, y esta mujer no era de ellos. <b>Y de esta aleya se extrae el aligeramiento de las desgracias "
  "por la pérdida de los hijos</b>, aunque sean pedazos de las entrañas; y a quien se somete al decreto, "
  "su final se le descubre como la mano blanca. Qatāda dijo: sus padres se alegraron por él cuando nació "
  "y se entristecieron por él cuando lo mataron; y si hubiera seguido [vivo], en él habría estado su "
  "perdición. Así pues, es obligatorio para todo hombre conformarse con el decreto de Dios, Altísimo, "
  "porque el decreto de Dios para el creyente en lo que detesta es mejor para él que Su decreto para él "
  "en lo que ama.»")
q("Q10", "t:90:82", "الثالثة : قال شيخنا الإمام أبو العباس", "نفث في روعي", tr=
  "«Tercera [cuestión]: dijo nuestro maestro, el imām Abū l-ʿAbbās: un grupo de herejes (<i>zanādiqa</i>) "
  "bāṭiníes ha seguido un camino del que se sigue [la anulación de] estos juicios de la Ley. Dijeron: "
  "estos juicios generales de la Ley solo se aplican a los profetas y al común; en cuanto a los santos y "
  "a la gente de élite, no necesitan esos textos, sino que de ellos solo se quiere lo que cae en sus "
  "corazones, y se les juzga por lo que predomina en sus pensamientos. Dijeron: y eso, por la limpieza de "
  "sus corazones de impurezas y su vaciamiento de defectos, de modo que se les manifiestan las ciencias "
  "divinas y las realidades del Señor, conocen los secretos de los seres y los juicios de los casos "
  "particulares, y con ello prescinden de los juicios universales de las leyes, <b>como le ocurrió a "
  "al-Jaḍir, que prescindió, por las ciencias que se le manifestaron, de las comprensiones que tenía "
  "Moisés</b>. Y viene en lo que transmiten: “Consulta a tu corazón, aunque te den fetua los que dan "
  "fetuas”. Dijo nuestro maestro —Dios esté complacido de él—: <b>esta doctrina es herejía e "
  "incredulidad</b>; se mata a quien la sostiene y no se le pide arrepentimiento, porque es negar lo que "
  "se sabe de las leyes; pues Dios, Altísimo, ha establecido Su costumbre y ejecutado Su sabiduría de que "
  "Sus juicios solo se conocen por medio de Sus mensajeros, los embajadores entre Él y Su creación, que "
  "transmiten de Él Su mensaje y Su palabra y explican Sus leyes y Sus juicios; los eligió para ello y los "
  "distinguió con ello, como dijo el Altísimo: “Dios escoge mensajeros de entre los ángeles y de entre los "
  "hombres; Dios todo lo oye, todo lo ve” [22:75], y dijo: “Dios sabe mejor dónde pone Su mensaje” "
  "[6:124], y dijo: “Los hombres eran una sola comunidad, y Dios envió a los profetas como anunciadores y "
  "advertidores” [2:213], entre otras aleyas. <b>Y, en suma, se ha obtenido el conocimiento cierto, la "
  "certeza necesaria y el consenso de antiguos y modernos de que no hay camino para conocer los juicios "
  "de Dios, Altísimo —que se remiten a Su mandato y Su prohibición—, ni se conoce nada de ellos, sino por "
  "la vía de los mensajeros.</b> Quien diga que hay otro camino, distinto de los mensajeros, por el que se "
  "conocen Su mandato y Su prohibición, de modo que se prescinda de ellos, es incrédulo: se le mata y no "
  "se le pide arrepentimiento, ni hace falta con él pregunta ni respuesta. Y es, además, afirmar profetas "
  "después de nuestro Profeta —sobre él la bendición y la paz—, a quien Dios hizo sello de Sus profetas y "
  "mensajeros, de modo que no hay profeta ni mensajero después de él. Y la explicación de ello es que "
  "quien dice que toma de su corazón, que lo que cae en él es juicio de Dios, Altísimo, que obra según "
  "ello y que con ello no necesita Libro ni Sunna, se ha atribuido lo propio de la profecía, pues esto es "
  "como lo que dijo [el Profeta] —sobre él la bendición y la paz—: “El Espíritu Santo sopló en mi "
  "interior”…»",
  note="«Abū l-ʿAbbās» es Aḥmad ibn ʿUmar al-Qurṭubī (m. 656/1258), maestro del autor. La cita sigue en el "
  "original; se corta donde empieza el hadiz.")


# ---------------------------------------------------------------- HTML
def esc(s):
    return html.escape(s, quote=False)


def card(qid):
    d = Q[qid]
    ref, url = ref_of(d["key"])
    note = f'<p class="note">{d["note"]}</p>' if d["note"] else ""
    return f'''
<div class="q" id="{qid}">
  <div class="qhead"><span class="qid">{qid}</span><span class="qref">{ref}</span></div>
  <p class="ar" lang="ar" dir="rtl">{esc(d["ar"])}</p>
  <p class="tr">{d["tr"]}</p>
  {note}
  <p class="url">Texto: {url}</p>
</div>'''


def cards(*ids):
    return "\n".join(card(i) for i in ids)


def annex_block(key, title):
    ref, url = ref_of(key)
    return f'''
<div class="ax">
  <h4>{title}</h4>
  <p class="axref">{ref} · {url}</p>
  <p class="ar ar-annex" lang="ar" dir="rtl">{esc(src(key))}</p>
</div>'''


annex_t = []
for tid in (15, 14, 90, 94, 91):
    for aya in (74, 80, 81, 82):
        if not (F / "tafsir" / f"t{tid}_{aya}.json").exists():
            continue
        annex_t.append(annex_block(f"t:{tid}:{aya}", f"{TAFSIR[tid][0].split(' (')[0]} · 18:{aya}"))
annex_h = [annex_block(f"h:{k}", f"{v[0].split(' (')[0]} · {v[2]}") for k, v in HADITH.items()]

tpl = (ROOT / "src" / "plantilla.html").read_text(encoding="utf-8")
out = tpl.replace("{{NFICHAS}}", str(len(ORDER)))
for qid in ORDER:
    out = out.replace("{{" + qid + "}}", card(qid))
out = out.replace("{{ANEXO_TAFSIR}}", "\n".join(annex_t))
out = out.replace("{{ANEXO_HADIZ}}", "\n".join(annex_h))
left = re.findall(r"\{\{[^}]+\}\}", out)
if left:
    raise SystemExit(f"Marcadores sin rellenar: {left}")
missing = [qid for qid in ORDER if f'id="{qid}"' not in out]
if missing:
    raise SystemExit(f"Citas no colocadas en la plantilla: {missing}")
(ROOT / "src" / "dossier.html").write_text(out, encoding="utf-8")

# Volcado de control: cada cita árabe recortada, para revisarla frente a la traducción
with open(ROOT / "src" / "control-citas.txt", "w", encoding="utf-8") as fh:
    for qid in ORDER:
        fh.write(f"== {qid} [{Q[qid]['key']}] ({len(Q[qid]['ar'])} car.)\n{Q[qid]['ar']}\n\n")
print(f"OK: {len(ORDER)} citas; dossier.html escrito")
