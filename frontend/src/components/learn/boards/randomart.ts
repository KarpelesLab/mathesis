import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'randomart',
  title: t('A postcard made of chance', 'Une carte postale au hasard', '偶然から描く絵はがき'),
  subtitle: t(
    'Scatter ink, weave a star and save the numbers that made it.',
    'Dispersez l’encre, tissez une étoile et gardez les nombres qui l’ont créée.',
    'インクを散らし、星を編み、その絵を作った数を残します。',
  ),
  lessons: [
    {
      id: 'ink',
      title: t('Where will the ink land?', 'Où tombe l’encre ?', 'インクの落ちる位置'),
      references: ['RandomReal', 'RandomBytes'],
      expression: '{RandomReal[1,6],RandomBytes[3]}',
      steps: [
        {
          heading: t('Pick a position', 'Choisir une position', '位置を決める'),
          body: t(
            'Number the bottom edge of a blank card from zero to one. A draw of 0.25 places an ink drop a quarter of the way across. RandomReal gives each equal length the same chance.',
            'Graduons le bas de la carte de zéro à un. Un tirage de 0,25 place la goutte au premier quart. RandomReal donne la même chance aux segments de même longueur.',
            'はがきの下端に 0 から 1 までの目盛りを付けます。0.25 なら左から 4 分の 1。RandomReal では同じ長さの区間に落ちる確率が等しくなります。',
          ),
          animated: true,
        },
        {
          heading: t('Two numbers per drop', 'Deux nombres par goutte', '点一つに数二つ'),
          body: t(
            'Draw a second number independently for height. Pairs of numbers paint the whole card. Six numbers give three drops. Some land close together by chance.',
            'Tirons indépendamment la hauteur. Les paires de nombres couvrent la carte. Six nombres donnent trois gouttes. Certaines se rapprochent par hasard.',
            '高さも独立に決めると、二つの数でカードのどこにでも点を打てます。数六つで点三つ。偶然近くに落ちることもあります。',
          ),
          formula: '(0.25,0.60)',
          animated: true,
        },
        {
          heading: t('Three numbers per color', 'Trois nombres par couleur', '色一つに数三つ'),
          body: t(
            'A byte offers 256 brightness levels. Mix one byte each of red, green and blue. Three random bytes give a color code in six hexadecimal digits. The card shows one possible mix.',
            'Un octet donne 256 intensités. Prenons un octet pour le rouge, un pour le vert et un pour le bleu. Trois octets aléatoires donnent un code couleur à six chiffres hexadécimaux. Voici un mélange possible.',
            '1 バイトで明るさを 256 段階にできます。赤、緑、青に各 1 バイトを割り当てると、3 バイトで 16 進 6 桁の色コードになります。図は一例です。',
          ),
          note: t(
            'In base sixteen, a pair of digits runs from 00 through FF. The red byte 102 is 6 × 16 + 6, so the first pair is 66. Repeat for green and blue.',
            'En base seize, deux chiffres vont de 00 à FF. La composante rouge vaut 102, soit 6 × 16 + 6. La première paire est donc 66. Répétons pour le vert et le bleu.',
            '16 進数の 2 桁は 00 から FF まで。赤の 102 は 6 × 16 + 6 なので最初の 2 桁は 66 です。緑と青も同じように変換します。',
          ),
          formula: '(102,179,92)\\ \\to\\ \\mathtt{66B35C}',
        },
      ],
    },
    {
      id: 'star',
      title: t('Weave a star', 'Tisser une étoile', '星を編む'),
      references: ['RandomPrime', 'GCD', 'Mod'],
      expression: '{RandomPrime[{7,13}],GCD[12,4],GCD[11,4],Mod[11*4,11]}',
      steps: [
        {
          heading: t('Skip around the rim', 'Sauter sur le cercle', '円周を飛び進む'),
          body: t(
            'A pair of numbers placed each ink drop anywhere on the card. For a repeating design, give the drops fixed positions around a circle and use a number to choose which one comes next. On twelve pins, start at zero and jump four each time. The thread closes a triangle.',
            'Deux nombres plaçaient chaque goutte librement sur la carte. Pour un motif régulier, fixons des points sur un cercle et utilisons un nombre pour choisir le suivant. Sur douze points, partons de zéro et avançons de quatre à chaque fois. Le fil ferme un triangle.',
            '2 個の数でカードの好きな場所にインクを置きました。繰り返す模様には円周上に位置を固定し、次の点を数で選びます。12 個のピンで 0 から毎回 4 進むと、糸は三角形を作って戻ります。',
          ),
          formula: '0\\to4\\to8\\to0',
          animated: true,
        },
        {
          heading: t('Try eleven pins', 'Essayer onze épingles', '11 本に変える'),
          body: t(
            'Draw a prime pin count between seven and thirteen. Suppose it is eleven. Keep the jump at four. This time every pin joins the star before the thread returns.',
            'Tirons un nombre premier entre sept et treize. Supposons que ce soit onze. Gardons le pas de quatre. Cette fois le fil touche chaque épingle avant de revenir.',
            '7 から 13 の間で素数を一つ選び、11 が出たとします。歩幅は 4 のまま。今度は戻るまでに全部のピンを通ります。',
          ),
          note: t(
            'After 0, 4 and 8 the next number is 12. With eleven pins, pass zero and land on 1. The remainder after division by eleven tells us where the thread lands.',
            'Après 0, 4 et 8 vient 12. Avec onze points, on dépasse le zéro et on arrive à 1. Le reste de la division par onze donne le point d’arrivée.',
            '0、4、8 の次は 12 です。ピンが 11 個なら 0 を越えて 1 に着きます。11 で割った余りが糸の行き先です。',
          ),
          animated: true,
        },
        {
          heading: t('The real design rule', 'La règle du dessin', '模様を決める本当の条件'),
          body: t(
            'With twelve pins and jumps of four we visit only multiples of four. Divide both numbers by their greatest common divisor, 4, and we have three stops a single step apart. In general, divide the pin count by that shared factor to find the number visited. With twelve and five the factor is 1.',
            'Sur douze points, les sauts de quatre visitent seulement les multiples de quatre. Divisons les deux nombres par leur plus grand diviseur commun, 4. Il reste trois arrêts espacés d’un pas. En général, le nombre de points visités est le nombre total divisé par ce facteur commun. Avec douze et cinq il vaut 1.',
            '12 個のピンを 4 ずつ進むと 4 の倍数にしか行けません。両方を最大公約数の 4 で割ると、3 個の位置を 1 ずつ進むことになります。一般に、訪れる個数はピンの数を最大公約数で割った値です。12 と 5 の最大公約数は 1 です。',
          ),
          formula: '12/\\gcd(12,5)=12',
          animated: true,
        },
      ],
    },
    {
      id: 'palette',
      title: t('Keep the same colors', 'Garder les mêmes couleurs', '同じ色を再現する'),
      references: ['SeededBits', 'SeededInteger'],
      expression: '{SeededBits[42,8,12],SeededBits[43,8,12],SeededInteger[42,4,8]}',
      steps: [
        {
          heading: t('A recipe for ink', 'Une recette d’encre', '色のレシピ'),
          body: t(
            'Eleven pins and a jump of four reproduce the star’s shape. How do we reproduce its colours? Start a repeatable number generator with seed 42. Read twelve eight-bit numbers as four groups of red, green and blue. The first group, 102, 179 and 92, restores the green ink.',
            'Onze points et un saut de quatre redonnent la forme de l’étoile. Comment retrouver ses couleurs ? Démarrons un générateur reproductible avec la graine 42. Groupons douze nombres de huit bits en quatre triplets rouge, vert et bleu. Le premier, 102, 179 et 92, redonne l’encre verte.',
            '11 個のピンと 4 の歩幅で星の形が再現できます。色も再現するには、種 42 で疑似乱数生成器を動かし、8 ビットの数 12 個を赤緑青の 4 組に分けます。初めの 102、179、92 で緑のインクに戻ります。',
          ),
        },
        {
          heading: t('One digit changes', 'Un chiffre change', '数字を一つ変える'),
          body: t(
            'Keep the same star but start with 43. The very first color becomes violet. A nearby seed gives no promise of a nearby palette.',
            'Gardons l’étoile et partons de 43. La première couleur devient violette. Deux graines voisines ne garantissent pas deux palettes voisines.',
            '同じ星をシード 43 で描くと、最初の色は紫です。シードが近くても色が似るとは限りません。',
          ),
          animated: true,
        },
        {
          heading: t('Reprint the card', 'Réimprimer la carte', 'もう一度印刷する'),
          body: t(
            'Restore 42 and the original palette returns. Save the generator choice, seed, order of draws and geometry together. Even one extra draw at the start would regroup every color.',
            'Revenons à 42 pour retrouver la palette. Conservons ensemble générateur, graine, ordre des tirages et géométrie. Un tirage de plus au début décalerait toutes les couleurs.',
            '42 に戻すと元の配色になります。生成器、シード、引く順番、図形をまとめて残しましょう。最初に数を一つ余分に引くだけでも色の組み合わせがずれます。',
          ),
          note: t(
            'SeededInteger[42,4,8] makes eight choices among palette indices 0 to 3. Its list begins 3, 2, 1, so the first three choices would be the fourth, third and second colours.',
            'SeededInteger[42,4,8] fait huit choix parmi les indices 0 à 3 de la palette. La liste commence par 3, 2, 1. On prendrait donc les quatrième, troisième et deuxième couleurs.',
            'SeededInteger[42,4,8] はパレットの番号 0 から 3 を 8 回選びます。最初の 3、2、1 は順に 4 色目、3 色目、2 色目を指します。',
          ),
          animated: true,
        },
      ],
    },
  ],
} satisfies Course
