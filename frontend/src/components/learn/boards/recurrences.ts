import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'recurrences',
  title: t('How many patterns fit?', 'Combien de motifs possibles ?', '模様は何通り？'),
  subtitle: t(
    'Arrange coloured tiles in a row, let some span two spaces and join the ends to make a ring.',
    'Alignez des carreaux colorés, introduisez des doubles et rejoignez les extrémités pour former un anneau.',
    '色タイルを並べ、二マスを覆うタイルを加え、両端をつないで輪にします。',
  ),
  lessons: [
    {
      id: 'orders',
      title: t('Count the orders', 'Compter les ordres', '並べ方を数える'),
      references: ['Factorial', 'Multinomial'],
      expression: '{Factorial[3],Factorial[4],Multinomial[2,1,1]}',
      steps: [
        {
          heading: t('Choose the first colour', 'Choisir la première couleur', '最初の色を選ぶ'),
          body: t(
            'Three tiles have three different colours. Pick one for the first space. Two choices remain for the next. The final tile has only one place to go. Each first colour leads to two arrangements.',
            'Trois carreaux ont trois couleurs différentes. Choisissons le premier. Il reste deux possibilités pour le second et une seule pour le dernier. Chaque première couleur donne deux arrangements.',
            '3 色のタイルが一枚ずつ。最初に一色選ぶと次は 2 通り、最後は 1 通りです。最初の色ごとに並べ方が二つあります。',
          ),
          formula: '3!=3\\cdot2\\cdot1=6',
        },
        {
          heading: t('Add a fourth tile', 'Ajouter un quatrième carreau', '4 枚目を加える'),
          body: t(
            'Slide a fourth colour into any gap, including the two ends. Each old arrangement produces four new ones. This repeated multiplication counts the orders of distinct objects and is called factorial.',
            'Insérons une quatrième couleur dans un intervalle ou à une extrémité. Chaque ancien ordre en donne quatre nouveaux. Ces multiplications successives comptent les ordres d’objets distincts. C’est la factorielle.',
            '4 色目はすき間と両端のどこにでも入ります。元の並べ方一つから四つでき、こうして異なる物の並べ方を数える積を階乗と呼びます。',
          ),
          formula: '4!=4\\cdot3!=24',
        },
        {
          heading: t('Make two tiles identical', 'Deux carreaux identiques', '同じ色を二枚にする'),
          body: t(
            'Paint the fourth tile the colour of the first. Each visible arrangement now came from two different orders. Divide by two. Multinomial takes the number of tiles of each colour and accounts for these hidden swaps.',
            'Donnons au quatrième carreau la couleur du premier. Deux ordres donnent maintenant le même motif visible. Divisons par deux. Multinomial prend les effectifs par couleur et tient compte de ces échanges invisibles.',
            '4 枚目を最初の色と同じに塗ります。同じ見た目の並びが二つずつあるので 2 で割ります。Multinomial は各色の枚数から見えない入れ替えを除きます。',
          ),
          formula: '\\frac{4!}{2!\\,1!\\,1!}=12',
        },
      ],
    },
    {
      id: 'strips',
      title: t('Cover a strip', 'Recouvrir une bande', '帯を覆う'),
      references: ['IntegerQ', 'OddQ', 'EvenQ', 'Fibonacci'],
      expression: '{OddQ[5],EvenQ[6],IntegerQ[5/2],Fibonacci[6],Fibonacci[7]}',
      steps: [
        {
          heading: t('Change the rule', 'Changer la règle', 'ルールを変える'),
          body: t(
            'So far we arranged a fixed collection of tiles. Now fix the strip length and choose as many single or double tiles as needed. Could doubles alone fill it? Six spaces take three doubles. Five would need two and a half. EvenQ and OddQ test these two cases, and IntegerQ checks whether the tile count is whole.',
            'Jusqu’ici on rangeait un stock fixé de pièces. Fixons plutôt la longueur de la bande et prenons autant de pièces simples ou doubles que nécessaire. Des doubles suffiraient-ils ? Six cases en demandent trois, cinq en demanderaient deux et demi. EvenQ et OddQ testent la parité et IntegerQ vérifie si le nombre de pièces est entier.',
            '今までは決まった枚数のタイルを並べました。今度は列の長さを決め、1 マスと 2 マスのタイルを必要なだけ使います。2 マスのタイルだけで埋まるでしょうか。6 マスなら 3 枚、5 マスだと 2 枚半が必要です。EvenQ と OddQ は偶奇を、IntegerQ は枚数が整数かを調べます。',
          ),
          formula: '6/2=3,\\qquad5/2\\notin\\mathbb Z',
        },
        {
          heading: t('Sort by the final tile', 'Classer selon le dernier carreau', '最後のタイルで分ける'),
          body: t(
            'For five spaces, a final single leaves four spaces and a final double leaves three. The cases never overlap. We can add the five ways to cover four to the three ways to cover three.',
            'Pour cinq cases, un simple à la fin en laisse quatre, un double en laisse trois. Ces cas sont disjoints. Aux cinq façons de couvrir quatre cases, ajoutons les trois façons d’en couvrir trois.',
            '5 マスの最後が 1 マスなら残りは 4、2 マスなら残りは 3。重ならない二つの場合です。4 マスを覆う 5 通りと 3 マスを覆う 3 通りを足せます。',
          ),
          formula: 'T_5=T_4+T_3=5+3=8',
        },
        {
          heading: t('Build the next row', 'Construire la ligne suivante', '次の段を作る'),
          body: t(
            'There is one way to leave an empty strip alone and one way to cover one space. Keep adding the previous two counts. This recurrence starts one step ahead of Fibonacci, which begins with zero and one. Six spaces give thirteen tilings.',
            'Il y a une façon de laisser la bande vide et une de couvrir une case. Additionnons toujours les deux derniers résultats. Cette récurrence a un pas d’avance sur Fibonacci, qui commence par zéro et un. Six cases donnent treize pavages.',
            '空の帯をそのままにする方法も 1 マスを覆う方法も 1 通り。直前の二つの値を足していきます。この漸化式は 0、1 で始まるフィボナッチ数より一つ先で、6 マスなら 13 通りです。',
          ),
          formula: 'T_n=F_{n+1},\\qquad T_6=8+5=13',
        },
      ],
    },
    {
      id: 'ring',
      title: t('Join the ends', 'Réunir les extrémités', '両端をつなぐ'),
      references: ['LucasL', 'Fibonacci', 'PreviousPrime', 'PerfectSquareQ', 'PerfectPowerQ'],
      expression:
        '{LucasL[6],Fibonacci[7]+Fibonacci[5],PreviousPrime[9],PerfectSquareQ[8],PerfectPowerQ[8],PerfectSquareQ[9]}',
      steps: [
        {
          heading: t('Mark the seam', 'Marquer la jonction', '継ぎ目に印を付ける'),
          body: t(
            'A strip of six spaces has thirteen tilings with singles and doubles. Bend it into a ring. Do new tilings appear? Number the spaces so we can tell rotations apart and mark the seam between 6 and 1. If no tile crosses it, cutting there gives exactly the old strip and all thirteen of its tilings.',
            'Une bande de six cases admet treize pavages avec des pièces simples et doubles. Courbons-la en anneau. De nouveaux pavages apparaissent-ils ? Numérotons les cases pour distinguer les rotations et marquons la jonction entre 6 et 1. Si aucune pièce ne la traverse, une coupe redonne la bande et ses treize pavages.',
            '6 マスの列では 1 マスと 2 マスのタイルで 13 通りに敷けました。輪にすると新しい敷き方が増えるでしょうか。回転を区別するため番号を振り、6 と 1 の間につなぎ目を付けます。そこをまたぐタイルがなければ、切り開くと元の列の 13 通りです。',
          ),
          formula: 'T_6=13',
        },
        {
          heading: t('Bridge the seam', 'Franchir la jonction', '継ぎ目をまたぐ'),
          body: t(
            'A crossing double covers spaces six and one. Four spaces remain in a strip, with five tilings. The total is eighteen. Ring counts for n at least three are the Lucas numbers. They add the two previous counts, with starting values two and one at indices zero and one.',
            'Un double à cheval couvre six et un. Les quatre cases restantes forment une bande, soit cinq pavages. Total, dix-huit. Pour n au moins trois, ces comptes sont les nombres de Lucas. Ils additionnent les deux précédents en partant de deux et un aux indices zéro et un.',
            'またぐ 2 マスタイルは 6 と 1 を覆い、残る 4 マスの帯は 5 通り。合計は 18 です。3 マス以上の輪の個数はリュカ数で、第 0 項を 2、第 1 項を 1 として直前の二項を足します。',
          ),
          formula: 'L_6=F_7+F_5=13+5=18',
        },
        {
          heading: t('Choose a display size', 'Choisir une taille d’exposition', '展示の大きさを選ぶ'),
          body: t(
            'The shape changes how many patterns fit. Reverse the question for a display. With the eight patterns for a five-space strip, we can stack eight blocks in a 2 × 2 × 2 cube. Add a title block and they fill a 3 × 3 square. The largest prime below nine is seven. With seven blocks the only full rectangle is a single row.',
            'La forme change le nombre de motifs. Inversons la question pour une exposition. Les huit motifs d’une bande de cinq cases tiennent sur huit blocs formant un cube de 2 × 2 × 2. Avec un bloc de titre on remplit un carré de 3 × 3. Le plus grand nombre premier inférieur à neuf est sept. Avec sept blocs, un rectangle plein n’a qu’une rangée.',
            '形を変えると並べ方の数が変わりました。展示では逆に、個数から形を考えます。5 マスの列の 8 パターンを積み木 8 個に印刷すれば 2 × 2 × 2 の立方体。タイトル用を一つ加えると 3 × 3 の正方形です。9 未満で最大の素数は 7。7 個で長方形を埋めるには 1 列に並べるしかありません。',
          ),
          note: t(
            'PerfectPowerQ accepts any whole-number power with exponent above one, including 2³. PerfectSquareQ checks squares specifically. PreviousPrime finds the largest prime strictly below the given number.',
            'PerfectPowerQ reconnaît les puissances entières d’exposant supérieur à un, dont 2³. PerfectSquareQ teste les carrés. PreviousPrime cherche le plus grand nombre premier strictement inférieur au nombre donné.',
            'PerfectPowerQ は 2³ のように整数を 2 以上の整数乗で表せるかを調べます。PerfectSquareQ は平方数の判定、PreviousPrime は指定した数より小さい最大の素数を探します。',
          ),
          formula: '7<8=2^3<9=3^2',
        },
      ],
    },
  ],
} satisfies Course
