import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'constants',
  title: t('How close is almost π?', 'Tout près de π', '円周率にどこまで近づける？'),
  subtitle: t(
    'Unroll a rim, find a fraction, then test an exact identity with two tiny turns.',
    'Déroulez un cercle, cherchez une fraction, puis vérifiez une identité avec deux petits angles.',
    '円周を伸ばし、近い分数を探し、小さな二種類の回転で等式を確かめます。',
  ),
  lessons: [
    {
      id: 'rim',
      title: t('How long is one turn?', 'Combien mesure un tour ?', '一周の長さは？'),
      references: ['Pi', 'PiDigits', 'Tau'],
      expression: '{PiDigits[16],N[Tau/2,16]}',
      steps: [
        {
          heading: t('A measuring wheel', 'Une roue pour mesurer', '長さを測る車輪'),
          body: t(
            'Draw a wheel whose diameter is one unit. Mark where it touches the ground. A second mark on the rim lets us see when the wheel has made exactly one revolution.',
            'Dessinez une roue de diamètre un. Marquez le point de contact au sol et faites un repère sur la roue pour voir quand elle aura fait un tour.',
            '直径 1 の車輪を描きます。地面との接点を印し、車輪にも目印を付けて、ちょうど一周したことが分かるようにします。',
          ),
          formula: 'd=1',
        },
        {
          heading: t('Roll without slipping', 'Rouler sans glisser', '滑らずに転がす'),
          body: t(
            'Roll the wheel. The gold arc that has touched the ground is exactly as long as the line it leaves behind. At one turn the line measures the whole circumference. The circumference divided by the diameter is called π. Here the diameter is 1, so we can read π straight off the ground.',
            'Faites rouler la roue. L’arc doré passé au sol a exactement la longueur de la trace laissée. En un tour, cette trace mesure toute la circonférence. Le tour du cercle divisé par son diamètre s’appelle π. Ici le diamètre vaut 1, on peut donc lire π directement au sol.',
            '転がすと、地面に触れた金色の弧と地面に残った跡は同じ長さです。一周すれば、跡の長さは円周になります。円周を直径で割った値を π と呼びます。直径が 1 なので地面の目盛りがそのまま π を示します。',
          ),
          formula: 'C=\\pi d',
          animated: true,
        },
        {
          heading: t('Three and a bit', 'Trois et un peu plus', '三つと少し'),
          body: t(
            'Three copies of the diameter fit, with a short segment left. Zoom in on that last part. The digits continue, but a certified prefix tells us which tiny interval contains the end.',
            'Trois diamètres tiennent sur la ligne et il reste un petit segment. Agrandissons-le. Un début certifié du développement situe l’extrémité dans un intervalle précis.',
            '直径を三つ並べても少し余ります。余りを拡大すると、数字はまだ続きますが、確定した桁だけで先端が入る狭い区間が分かります。',
          ),
          formula: '3.14159<\\pi<3.14160',
        },
      ],
    },
    {
      id: 'fraction',
      title: t('Find a short fraction', 'Trouver une petite fraction', '手頃な分数を探す'),
      references: ['BestFraction', 'FractionError', 'ContinuedFraction'],
      expression: '{BestFraction["pi",7],BestFraction["pi",113],Part[FractionError["pi",113],2]<0}',
      steps: [
        {
          heading: t('Count smaller steps', 'Compter des pas plus petits', '小さな歩幅で数える'),
          body: t(
            'Can a short fraction capture that extra 0.14159… on our ruler? Divide each diameter into seven. After 21 small steps we are at three. The next step lands so close to the end that the gap is hard to see.',
            'Une fraction simple peut-elle reproduire le petit supplément de 0,14159… sur la règle ? Divisez chaque diamètre en sept. Après 21 pas, nous sommes à trois. Le pas suivant tombe si près du bout que l’écart est difficile à voir.',
            '物差しに残った 0.14159… の部分を簡単な分数で表せるでしょうか。直径を 7 等分すると、21 歩で 3 に到達します。次の 1 歩は円周の端にとても近く、差はほとんど見えません。',
          ),
          formula: '\\frac{22}{7}=3+\\frac17',
        },
        {
          heading: t('A race between rulers', 'Comparer les règles', 'ものさしを比べる'),
          body: t(
            'Give each candidate a spot on an error scale. One tick to the right means ten times smaller absolute error. Allowing 113 divisions uncovers a fraction over four thousand times closer than 22/7.',
            'Plaçons les candidats sur une échelle d’erreur. Chaque graduation vers la droite divise l’erreur par dix. Avec 113 divisions, on est plus de quatre mille fois plus près qu’avec 22/7.',
            '誤差の目盛りを右へ一つ進むと、絶対誤差は 10 分の 1 になります。113 等分を許すと、22/7 より 4000 倍以上も近い分数が現れます。',
          ),
          formula: '\\frac{355}{113}=3.14159292\\ldots',
        },
        {
          heading: t('Which side missed?', 'De quel côté ?', 'どちら側に外れた？'),
          body: t(
            'Take π minus the fraction. A negative answer means our ruler went too far. Even the upper bound for this difference lies below zero, so 355/113 is just too large.',
            'Soustrayons la fraction de π. Un résultat négatif indique un dépassement. Même la borne supérieure est négative, donc 355/113 est un peu trop grand.',
            'π から分数を引きます。負なら行き過ぎです。差の上限さえ 0 より小さいので、355/113 はわずかに大きすぎます。',
          ),
          formula: '-3\\cdot10^{-7}<\\pi-\\frac{355}{113}<-2\\cdot10^{-7}',
        },
      ],
    },
    {
      id: 'identity',
      title: t('Turn a guess into a proof', 'De la conjecture à la preuve', '予想から証明へ'),
      references: ['VerifyMachin', 'Identify', 'ArcTan'],
      expression: '{Identify[4*ArcTan[1/5]-ArcTan[1/239]],VerifyMachin[{5,239},{-1,4,-1}]}',
      steps: [
        {
          heading: t('A fingerprint is a clue', 'Une empreinte donne un indice', '値は手掛かり'),
          body: t(
            'Even a very close fraction misses π. An exact route uses the fact that 45° is one eighth of a turn, or π/4 radians. Identify looks for familiar expressions close to a value. Try building a 45° turn from small right triangles. A run of five and a rise of one make an angle a whose tangent is 1/5.',
            'Même une très bonne fraction manque π de peu. Pour un calcul exact, partons de 45°, un huitième de tour, soit π/4 radians. Identify cherche une expression connue proche d’une valeur. Construisons un angle de 45° avec de petits triangles rectangles. Avancer de cinq et monter de un donne un angle a de tangente 1/5.',
            '精度のよい分数でも π とは少しずれます。正確な式を得るため、1 周の 8 分の 1 にあたる 45° が π/4 ラジアンであることを使います。Identify は値に近い既知の式を探します。小さな直角三角形から 45° を作りましょう。右に 5、上に 1 進むと角 a の正接は 1/5 です。',
          ),
          formula: 'a=\\arctan(1/5)',
        },
        {
          heading: t('Make four turns', 'Tourner quatre fois', '四回まわす'),
          body: t(
            'Turn through a four times. The arrow goes just past the diagonal. At every turn multiply the complex direction by 5 + i. Its length changes too, but the ratio of its coordinates gives the exact slope.',
            'Tournez quatre fois de a. La flèche dépasse un peu la diagonale. À chaque tour, multipliez la direction complexe par 5 + i. Sa longueur change mais le rapport des coordonnées donne la pente exacte.',
            'a だけ四回まわすと矢印が少し対角線を越えます。一回ごとに複素数 5 + i を掛けます。長さも変わりますが、座標の比から傾きが正確に分かります。',
          ),
          note: t(
            'Read 5 + i as five steps right and one up. Multiplication adds angles, so its fourth power points at angle 4a. Read the result as 476 steps right and 480 up.',
            'Le nombre 5 + i indique cinq pas à droite et un en haut. Multiplier additionne les angles. La puissance quatrième pointe donc à l’angle 4a, avec 476 pas à droite et 480 vers le haut.',
            '5 + i は右に 5、上に 1 進む矢印です。掛け算で角度が加わるので、4 乗の方向は 4a です。計算結果は右に 476、上に 480 を表します。',
          ),
          formula: '(5+i)^4=476+480i',
          animated: true,
        },
        {
          heading: t('Correct the overshoot', 'Corriger le dépassement', '超えた角を引く'),
          body: t(
            'Relative to the diagonal the sideways step is proportional to 480 − 476 and the forward step to 480 + 476. Their ratio is 1/239. Subtract this small angle. The picture fixes the turn and exact arithmetic verifies the identity.',
            'Par rapport à la diagonale, l’écart latéral est proportionnel à 480 − 476 et l’avancée à 480 + 476. Le rapport vaut 1/239. Retirons ce petit angle. Le dessin situe le tour et le calcul exact vérifie l’identité.',
            '対角線を基準にすると横のずれは 480 − 476、前進は 480 + 476 に比例します。比は 1/239。この小さな角を引きます。図で角の範囲を見て、厳密な計算で等式を確かめます。',
          ),
          note: t(
            'Along the diagonal, a step right and a step up push equally forward. Across it they push in opposite directions. That is why we add for one component and subtract for the other.',
            'Le long de la diagonale, un pas à droite et un pas vers le haut font autant avancer. Perpendiculairement, ils agissent en sens contraires. D’où la somme dans un sens et la différence dans l’autre.',
            '右への 1 歩と上への 1 歩は、対角線に沿う方向には同じだけ進み、垂直な方向には逆向きに進みます。だから一方は和、もう一方は差になります。',
          ),
          formula: '4a-\\arctan(1/239)=\\frac{\\pi}{4}',
        },
      ],
    },
  ],
} satisfies Course
