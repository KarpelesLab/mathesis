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
            'Pin twelve dots around a circle. Start at zero and jump ahead four dots each time. A triangle closes before the thread reaches the other pins.',
            'Plaçons douze épingles sur un cercle. Partons de zéro et avançons de quatre à chaque saut. Le triangle se referme avant d’avoir atteint les autres épingles.',
            '円にピンを 12 本立てます。0 から毎回 4 本先に糸を渡すと、ほかのピンに届く前に三角形が閉じます。',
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
          animated: true,
        },
        {
          heading: t('The real design rule', 'La règle du dessin', '模様を決める本当の条件'),
          body: t(
            'The number of pins visited is the pin count divided by its greatest common divisor with the jump. A prime count makes this easy. Twelve also works beautifully with jump five.',
            'Le nombre d’épingles visitées est leur total divisé par son PGCD avec le pas. Un total premier simplifie le choix. Douze marche aussi très bien avec un pas de cinq.',
            '通るピンの本数は、全本数を歩幅との最大公約数で割った値です。素数なら選びやすく、12 本でも歩幅 5 なら全部を通れます。',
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
            'To print another copy, start a repeatable number generator with seed 42. Read twelve eight-bit numbers in groups of three. The first group reproduces our green ink.',
            'Pour une autre copie, initialisons un générateur reproductible avec la graine 42. Lisons douze nombres de huit bits par groupes de trois. Le premier reproduit notre vert.',
            'もう 1 枚印刷するため、再現可能な乱数生成器をシード 42 で始めます。8 ビットの数を 12 個、3 個ずつまとめると最初の組であの緑を再現できます。',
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
          animated: true,
        },
      ],
    },
  ],
} satisfies Course
