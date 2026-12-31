import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'binary',
  title: t('Why is a tenth hard to store?', 'Pourquoi un dixième résiste-t-il ?', 'なぜ 0.1 はぴったり入らない？'),
  subtitle: t(
    'Fold a ribbon in halves and watch a repeating pattern turn into a tiny floating-point error.',
    'Pliez un ruban en deux et voyez comment un motif périodique crée une infime erreur en virgule flottante.',
    'リボンを半分ずつ折り、繰り返す模様が浮動小数点の小さな誤差を生む様子を見ます。',
  ),
  lessons: [
    {
      id: 'halves',
      title: t('How far can folding take us?', 'Jusqu’où plier le ruban ?', '半分の、そのまた半分'),
      references: ['DyadicParts', 'FromDyadicParts', 'FromDigits'],
      expression: '{DyadicParts[3/8],FromDyadicParts[{3,3}],FromDigits["0.011",2]}',
      steps: [
        {
          heading: t('Find the middle', 'Trouver le milieu', '真ん中を探す'),
          body: t(
            'Bring the two ends of a ribbon together. Open it out. The crease gives an exact half, even without a ruler. Let the entire ribbon have length one.',
            'Joignez les deux bouts d’un ruban et dépliez-le. Même sans règle, le pli indique exactement la moitié. Prenons la longueur du ruban pour unité.',
            'リボンの両端を合わせ、開いてみます。定規がなくても、折り目はちょうど真ん中。リボン全体の長さを 1 とします。',
          ),
          formula: '\\tfrac12=2^{-1}',
          animated: true,
        },
        {
          heading: t('Double the number of pieces', 'Doubler le nombre de parts', '区切りを 2 倍にする'),
          body: t(
            'Fold each half again to get quarters. Repeat for eighths. After k rounds every piece has length one over two to the power k. A whole number of these pieces gives a dyadic fraction.',
            'Pliez chaque moitié en deux, puis chaque quart en deux. Au bout de k tours, chaque morceau mesure un sur deux à la puissance k. Un nombre entier de ces morceaux donne une fraction dyadique.',
            '半分をさらに折れば 4 等分、もう一度で 8 等分。k 回折ると一切れの長さは 2 の k 乗分の 1 です。その整数倍で表せる数を二進有理数と呼びます。',
          ),
          formula: 'x=\\frac{n}{2^k}',
        },
        {
          heading: t('Read the folds as digits', 'Lire les plis comme des chiffres', '折り目を数字で読む'),
          body: t(
            'For three eighths take no half, one quarter and one eighth. Record these choices as 0, 1, 1 after the binary point. Each place to the right is worth half as much as the one before.',
            'Pour trois huitièmes, prenez zéro moitié, un quart et un huitième. Écrivez ces choix 0, 1, 1 après la virgule binaire. Chaque position vaut la moitié de la précédente.',
            '8 分の 3 を作るには、半分は取らず、4 分の 1 と 8 分の 1 を一つずつ取ります。この選択を小数点の右に 0、1、1 と並べます。右に一つ進むたびに桁の重みは半分です。',
          ),
          formula: '(0.011)_2=\\frac14+\\frac18=\\frac38',
        },
      ],
    },
    {
      id: 'tenths',
      title: t('A crease that never appears', 'Le pli qu’on n’atteint jamais', '折り目に重ならない点'),
      references: ['TerminatingDecimalQ', 'FromDigits'],
      expression: '{TerminatingDecimalQ[1/10],1/10-FromDigits["0.00011",2],1/10-FromDigits["0.000110011",2]}',
      steps: [
        {
          heading: t('Mark a tenth in gold', 'Marquer un dixième en doré', '10 分の 1 に金の印を付ける'),
          body: t(
            'Three eighths landed on a crease after three folds. Mark one tenth instead, between the left end and the first eighth. To hit it, our pieces would have to fall into ten equal groups. But the piece count only doubles. It never acquires the factor five needed for a multiple of ten.',
            'La marque des trois huitièmes tombait sur un pli après trois pliages. Marquez plutôt un dixième, entre le bord gauche et le premier huitième. Pour l’atteindre, il faudrait répartir les morceaux en dix groupes égaux. Or leur nombre ne fait que doubler. Il n’acquiert jamais le facteur cinq nécessaire pour être multiple de dix.',
            '3 回折ると 3/8 は折り目に来ました。今度は左端と最初の 1/8 の間に 1/10 を印します。ここに折り目を作るには、細片を 10 組に等分できる必要があります。でも枚数は倍々にしか増えず、10 の倍数に必要な因数 5 が現れません。',
          ),
          formula: '\\frac{1}{10}=\\frac{n}{2^k}\\ \\Longrightarrow\\ 2^k=10n',
        },
        {
          heading: t('Zoom into the chosen half', 'Agrandir la moitié choisie', '印がある側を拡大する'),
          body: t(
            'Read 0 if the mark is in the left half and 1 if it is in the right. Stretch the chosen half back to full width. A mark at one tenth moves to two tenths, then four, then eight. Starting at eight tenths, the right half stretches it to six tenths.',
            'Lisez 0 à gauche, 1 à droite. Étirez la moitié contenant le repère sur toute la largeur. D’un dixième on passe à deux, puis quatre, puis huit. À huit dixièmes, étirer la moitié droite place le repère à six dixièmes.',
            '印が左半分なら 0、右半分なら 1 と書き、その半分を全幅に拡大します。位置は 0.1 から 0.2、0.4、0.8 へ。0.8 で右半分を拡大すると、位置は 0.6 です。',
          ),
          formula: '2\\cdot0.8-1=0.6',
        },
        {
          heading: t('Back to a familiar place', 'Retour en terrain connu', '同じ場所に戻る'),
          body: t(
            'Six tenths is on the right. Stretch again and the mark returns to two tenths. The same position forces the same future choices. After the first zero, the block 0011 repeats forever.',
            'Six dixièmes est à droite. Après agrandissement, le repère revient à deux dixièmes. Même position, mêmes choix à venir. Après le premier zéro, le bloc 0011 se répète indéfiniment.',
            '0.6 も右側です。もう一度拡大すると 0.2 に戻ります。同じ位置からは同じ選択が続くので、最初の 0 の後、0011 がいつまでも繰り返されます。',
          ),
          formula: '\\frac1{10}=(0.0\\overline{0011})_2',
        },
      ],
    },
    {
      id: 'floats',
      title: t('Choosing a nearby value', 'Choisir une valeur voisine', '近くの値を選ぶ'),
      references: ['BinaryRound', 'MachineNumber', 'DyadicParts'],
      expression: '{BinaryRound[1/10,4,"Floor"],BinaryRound[1/10,4],MachineNumber[1/10,32]-1/10}',
      steps: [
        {
          heading: t('Keep four significant bits', 'Garder quatre bits significatifs', '有効 4 ビットを残す'),
          body: t(
            'The digits of one tenth never end. How much do we lose if we keep only four bits, counting from the first 1? Slide the binary point just past that 1 and record the slide with a power of two. In this floating-point model, the three remaining bits give eight choices between 1/16 and 1/8.',
            'Les chiffres d’un dixième ne s’arrêtent jamais. Que perd-on en gardant quatre bits à partir du premier 1 ? Glissons la virgule juste après ce 1 et notons le déplacement par une puissance de deux. Dans ce modèle à virgule flottante, les trois bits restants offrent huit possibilités entre 1/16 et 1/8.',
            '1/10 の桁は無限に続きます。最初の 1 から 4 ビットだけ残すと、どれくらいずれるでしょう。小数点をその 1 の直後に動かし、動かした分を 2 の累乗で記録します。この浮動小数点の模型では、残り 3 ビットで 1/16 から 1/8 未満の 8 通りを選べます。',
          ),
          formula: '(0.000110011\\ldots)_2=(1.10011\\ldots)_2\\,2^{-4}',
        },
        {
          heading: t('Pick the shorter jump', 'Choisir le saut le plus court', '近いほうに丸める'),
          body: t(
            'Divide the gap from 1/16 to 1/8 into eight steps. Each is 1/128. Measured from zero, a tenth sits 12.8 steps along. It is 0.8 steps from 12 and only 0.2 from 13. Rounding to the nearer mark gives 13/128.',
            'Partageons en huit l’écart de 1/16 à 1/8. Un pas vaut 1/128. Depuis zéro, un dixième se situe à 12,8 pas. Il est à 0,8 pas de 12 et à seulement 0,2 de 13. La graduation la plus proche donne 13/128.',
            '1/16 から 1/8 までの幅を 8 等分すると、1 目盛りは 1/128 です。0 から数えて 1/10 は 12.8 目盛り。12 までの差は 0.8、13 まではわずか 0.2。近い方に丸めると 13/128 です。',
          ),
          formula: '\\frac{13}{128}-\\frac1{10}=\\frac1{640}',
        },
        {
          heading: t(
            'Shrink the step, keep the pattern',
            'Réduire le pas, garder le motif',
            '刻みは小さく、模様は同じ',
          ),
          body: t(
            'A normal 32-bit float has 24 significant bits, twenty more than our model. That adds five repeats of the four-bit pattern. The target is again four fifths across the gap, but the gap is now over a million times smaller. The notebook gives the remaining error as an exact fraction.',
            'Un flottant normalisé sur 32 bits a 24 bits significatifs, vingt de plus que notre modèle. On ajoute cinq motifs de quatre bits. La cible est encore aux quatre cinquièmes de l’écart, mais l’écart est plus d’un million de fois plus petit. Le carnet donne l’erreur exacte.',
            '32 ビットの正規化浮動小数点数は有効 24 ビットです。先ほどより 20 ビット多く、4 桁の模様を 5 回分足せます。目標はまた間隔の 5 分の 4 の位置ですが、間隔は 100 万分の 1 以下です。ノートで誤差の正確な分数が分かります。',
          ),
          note: t(
            'Each extra bit halves the spacing. Twenty halvings divide it by 2²⁰ = 1,048,576.',
            'Chaque bit de plus divise l’espacement par deux. Vingt fois de suite, cela revient à diviser par 2²⁰ = 1 048 576.',
            '1 ビット増えるたびに目盛りの間隔は半分。20 回なら 2²⁰ = 1,048,576 分の 1 です。',
          ),
          formula: '\\frac{13\\,421\\,773}{2^{27}}-\\frac1{10}=\\frac1{671\\,088\\,640}',
        },
      ],
    },
  ],
} satisfies Course
